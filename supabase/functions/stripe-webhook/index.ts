// Stripe webhook: the only place where Pro is granted or removed.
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

// Grant Pro for a completed checkout: by account id, else by email, else keep it pending.
async function grantFromCheckout(session: any) {
  const paid = session.payment_status === "paid" || session.payment_status === "no_payment_required";
  if (!paid) return "checkout not paid yet";

  const customer = typeof session.customer === "string" ? session.customer : session.customer?.id ?? null;
  const email = (session.customer_details?.email ?? session.customer_email ?? "").toLowerCase() || null;
  const fields = { is_pro: true, pro_activated_at: new Date().toISOString(), stripe_customer_id: customer };

  const userId = session.client_reference_id;
  if (userId && UUID.test(userId)) {
    const { data, error } = await supabase.from("profiles").update(fields).eq("id", userId).select("id");
    if (error) throw error;
    if (data?.length) return `pro granted to account ${userId}`;
  }
  if (email) {
    const { data, error } = await supabase.from("profiles").update(fields).eq("email", email).select("id");
    if (error) throw error;
    if (data?.length) return `pro granted by email`;
    const { error: grantError } = await supabase
      .from("pro_grants").upsert({ email, stripe_customer_id: customer });
    if (grantError) throw grantError;
    return "no account yet: pro stored for when this email signs up";
  }
  return "checkout has no account id or email";
}

async function syncSubscription(sub: any, deleted: boolean) {
  const customer = typeof sub.customer === "string" ? sub.customer : sub.customer?.id;
  if (!customer) return "subscription without customer";
  const isPro = !deleted && PRO_STATUSES.has(sub.status);
  const { data, error } = await supabase
    .from("profiles").update({ is_pro: isPro }).eq("stripe_customer_id", customer).select("id");
  if (error) throw error;
  if (!isPro) await supabase.from("pro_grants").delete().eq("stripe_customer_id", customer);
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
