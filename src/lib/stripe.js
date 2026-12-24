import { supabase } from '@/lib/supabaseClient';

// Stripe Payment Link. Pro is granted by the stripe-webhook Supabase function
// once Stripe confirms the payment, never by the browser.
const PAYMENT_LINK_URL = 'https://buy.stripe.com/3cI6oJ6U18KHfpZ0rVfw400';

export async function redirectToStripeCheckout() {
  const url = new URL(PAYMENT_LINK_URL);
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
