// Stripe webhook: the only place where Pro is granted or removed.
// Plans: monthly and annual subscriptions, and a one-time 7-day pass.
//
// Deploy:  supabase functions deploy stripe-webhook --no-verify-jwt
// Secret:  supabase secrets set STRIPE_WEBHOOK_SECRET=whsec_...
// Stripe events to send: checkout.session.completed,
//   checkout.session.async_payment_succeeded,
//   customer.subscription.updated, customer.subscription.deleted
//
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase automatically.
import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const WEBHOOK_SECRET = Deno.env.get("STRIPE_WEBHOOK_SECRET") ?? "";
const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false } },
);

// Subscription states that keep Pro. past_due keeps it while Stripe retries the card.
const PRO_STATUSES = new Set(["active", "trialing", "past_due"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TOLERANCE_SECONDS = 300;

// The Stripe account also sells other businesses' products, and Stripe sends every
// event of the account here. Only FileXone purchases may grant or remove Pro.
const FILEXONE_PAYMENT_LINKS = new Set([
  "plink_1TJxa8QkxbovLos9L3HpNYw9", // monthly $7, 3-day trial
  "plink_1UqJXAQkxbovLos93K9wj9BJ", // yearly $49
  "plink_1UqJXAQkxbovLos9UmWStM6B", // 7-day pass $5
]);
const FILEXONE_PRODUCTS = new Set(["prod_UIYf9Th9v07W4J"]); // FileXone Pro (monthly and yearly prices)

function isFilexoneCheckout(session: any) {
  return session.metadata?.app === "filexone" || FILEXONE_PAYMENT_LINKS.has(session.payment_link);
}

function isFilexoneSubscription(sub: any) {
  if (sub.metadata?.app === "filexone") return true;
  return (sub.items?.data ?? []).some((item: any) => {
    const product = item.price?.product;
    return FILEXONE_PRODUCTS.has(typeof product === "string" ? product : product?.id);
  });
}

const enc = new TextEncoder();

function hex(buf: ArrayBuffer) {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Checks the Stripe-Signature header (https://docs.stripe.com/webhooks#verify-manually).
async function verifySignature(payload: string, header: string | null) {
  if (!header || !WEBHOOK_SECRET) return false;
  const parts = header.split(",").map((p) => p.split("="));
  const timestamp = parts.find(([k]) => k === "t")?.[1];
  const signatures = parts.filter(([k]) => k === "v1").map(([, v]) => v);
  if (!timestamp || !signatures.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > TOLERANCE_SECONDS) return false;

  const key = await crypto.subtle.importKey(
    "raw", enc.encode(WEBHOOK_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign"],
  );
  const expected = hex(await crypto.subtle.sign("HMAC", key, enc.encode(`${timestamp}.${payload}`)));
  return signatures.some((s) => safeEqual(s, expected));
}

const PASS_DAYS = 7;
const DAY_MS = 24 * 60 * 60 * 1000;

// A one-time payment (mode "payment") is the 7-day pass; a subscription checkout
// gives Pro with no end date, kept in sync by the subscription events below.
// A pass adds 7 days to any time left on an earlier pass, and does nothing to an
// account that already has a subscription.
function passEnd(currentUntil: string | null) {
  const from = Math.max(Date.now(), currentUntil ? Date.parse(currentUntil) : 0);
  return new Date(from + PASS_DAYS * DAY_MS).toISOString();
}

// Grants Pro to the accounts matching column = value. Returns how many matched.
async function grantToProfiles(column: string, value: string, isPass: boolean, customer: string | null) {
  const { data: rows, error } = await supabase
    .from("profiles").select("id, is_pro, pro_until").eq(column, value);
  if (error) throw error;
  for (const row of rows ?? []) {
    const subscribed = row.is_pro && !row.pro_until;
    const fields: Record<string, unknown> = { is_pro: true, pro_activated_at: new Date().toISOString() };
    if (!isPass) fields.pro_until = null;
    else if (!subscribed) fields.pro_until = passEnd(row.pro_until);
    if (customer) fields.stripe_customer_id = customer;
    const { error: updateError } = await supabase.from("profiles").update(fields).eq("id", row.id);
    if (updateError) throw updateError;
  }
  return rows?.length ?? 0;
}

// Grant Pro for a completed checkout: by account id, else by email, else keep it pending.
async function grantFromCheckout(session: any) {
  if (!isFilexoneCheckout(session)) return "not a FileXone purchase";
  const paid = session.payment_status === "paid" || session.payment_status === "no_payment_required";
  if (!paid) return "checkout not paid yet";

  const isPass = session.mode === "payment";
  const kind = isPass ? "7-day pass" : "subscription";
  const customer = typeof session.customer === "string" ? session.customer : session.customer?.id ?? null;
  const email = (session.customer_details?.email ?? session.customer_email ?? "").toLowerCase() || null;

  const userId = session.client_reference_id;
  if (userId && UUID.test(userId) && await grantToProfiles("id", userId, isPass, customer)) {
    return `${kind}: pro granted to account ${userId}`;
  }
  if (email) {
    if (await grantToProfiles("email", email, isPass, customer)) return `${kind}: pro granted by email`;

    const { data: existing, error: readError } = await supabase
      .from("pro_grants").select("stripe_customer_id, pro_until").eq("email", email).maybeSingle();
    if (readError) throw readError;
    const pendingSubscription = existing && !existing.pro_until;
    const { error: grantError } = await supabase.from("pro_grants").upsert({
      email,
      stripe_customer_id: customer ?? existing?.stripe_customer_id ?? null,
      pro_until: isPass && !pendingSubscription ? passEnd(existing?.pro_until ?? null) : null,
    });
    if (grantError) throw grantError;
    return `${kind}: no account yet, pro stored for when this email signs up`;
  }
  return "checkout has no account id or email";
}

async function syncSubscription(sub: any, deleted: boolean) {
  if (!isFilexoneSubscription(sub)) return "not a FileXone subscription";
  const customer = typeof sub.customer === "string" ? sub.customer : sub.customer?.id;
  if (!customer) return "subscription without customer";
  const isPro = !deleted && PRO_STATUSES.has(sub.status);

  let query = supabase.from("profiles")
    .update(isPro ? { is_pro: true, pro_until: null } : { is_pro: false })
    .eq("stripe_customer_id", customer);
  // Ending a subscription leaves alone an account with a 7-day pass still running.
  if (!isPro) query = query.or(`pro_until.is.null,pro_until.lt.${new Date().toISOString()}`);
  const { data, error } = await query.select("id");
  if (error) throw error;

  if (!isPro) {
    await supabase.from("pro_grants").delete().eq("stripe_customer_id", customer).is("pro_until", null);
  }
  return `subscription ${sub.status}: is_pro=${isPro} for ${data?.length ?? 0} account(s)`;
}

Deno.serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const payload = await req.text();
  if (!(await verifySignature(payload, req.headers.get("stripe-signature")))) {
    return new Response("Invalid signature", { status: 400 });
  }

  const event = JSON.parse(payload);
  try {
    let result = "ignored";
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
        result = await grantFromCheckout(event.data.object);
        break;
      case "customer.subscription.updated":
        result = await syncSubscription(event.data.object, false);
        break;
      case "customer.subscription.deleted":
        result = await syncSubscription(event.data.object, true);
        break;
    }
    console.log(event.type, event.id, result);
    return Response.json({ received: true, result });
  } catch (err) {
    console.error(event.type, event.id, err);
    // 500 makes Stripe retry the event later.
    return Response.json({ error: "processing failed" }, { status: 500 });
  }
});
