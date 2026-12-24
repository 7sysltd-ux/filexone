import { supabase } from '@/lib/supabaseClient';

// Stripe Payment Links, one per plan. Pro is granted by the stripe-webhook
// Supabase function once Stripe confirms the payment, never by the browser.
//   monthly: subscription, 3-day trial
//   annual:  subscription, billed yearly
//   pass:    one-time payment, 7 days of Pro, no renewal
// A plan whose link is empty is hidden from the site.
export const PAYMENT_LINKS = {
  monthly: 'https://buy.stripe.com/3cI6oJ6U18KHfpZ0rVfw400',
  annual: 'https://buy.stripe.com/dRmbJ36U12mj4LlcaDfw403',
  pass: 'https://buy.stripe.com/00w7sNcele517Xxa2vfw404',
};

export const PLAN_PRICES = {
  monthly: { amount: 7 },
  annual: { amount: 49, perMonth: 4.08 },
  pass: { amount: 5, days: 7 },
};

// Percentage saved by paying yearly instead of monthly (42).
export const ANNUAL_SAVING = Math.round(
  (1 - PLAN_PRICES.annual.amount / (PLAN_PRICES.monthly.amount * 12)) * 100,
);

export function planAvailable(plan) {
  return Boolean(PAYMENT_LINKS[plan]);
}

export function normalizePlan(plan) {
  return planAvailable(plan) ? plan : 'monthly';
}

// The plan to suggest first: annual when it is on sale.
export const DEFAULT_PLAN = planAvailable('annual') ? 'annual' : 'monthly';

export async function redirectToStripeCheckout(plan = 'monthly') {
  const url = new URL(PAYMENT_LINKS[normalizePlan(plan)]);
  try {
    const { data: { session } } = await supabase.auth.getSession();
    const user = session?.user;
    if (user) {
      // Lets the webhook link the payment to this account.
      url.searchParams.set('client_reference_id', user.id);
      if (user.email) url.searchParams.set('prefilled_email', user.email);
    }
  } catch (e) {
    // Not signed in: the webhook falls back to the email used at checkout.
  }
  window.location.href = url.toString(); // same tab — user can use back button to return
}

// Where to send a visitor who must sign in before paying for a plan.
export function checkoutReturnUrl(plan) {
  return `${window.location.origin}/checkout?type=direct&plan=${normalizePlan(plan)}`;
}

// Pro is active when the profile says so and, for a 7-day pass, it has not expired.
export function hasActivePro(profile) {
  if (!profile?.is_pro) return false;
  if (!profile.pro_until) return true;
  return new Date(profile.pro_until).getTime() > Date.now();
}
