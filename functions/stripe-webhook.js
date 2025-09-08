// /functions/stripe-webhook.js
// Stripe webhook handler — verifies signature and updates Supabase billing_subscriptions
// Use the raw request body string for signature verification.

const Stripe = require("stripe");
const { createClient } = require("@supabase/supabase-js");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2023-08-16" });

// Supabase admin client for server-side writes
const supabaseAdmin = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE);

module.exports.handler = async function (event) {
  // Stripe requires the raw body for verification. Netlify passes event.body as a string.
  const sig = event.headers["stripe-signature"] || event.headers["Stripe-Signature"] || event.headers["stripe_signature"];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!sig || !webhookSecret) {
    console.error("Missing stripe signature header or STRIPE_WEBHOOK_SECRET env var");
    return { statusCode: 400, body: "Missing signature or webhook secret" };
  }

  let stripeEvent;

  try {
    // event.body is a string. Convert to Buffer for constructEvent.
    const buf = Buffer.from(event.body, "utf8");
    stripeEvent = stripe.webhooks.constructEvent(buf, sig, webhookSecret);
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return { statusCode: 400, body: `Webhook Error: ${err.message}` };
  }

  try {
    const type = stripeEvent.type;
    const payload = stripeEvent.data.object;

    console.log("Received Stripe event:", type);

    if (type === "checkout.session.completed") {
      // A checkout session completed — user subscribed
      const session = payload;
      const metadata = session.metadata || {};
      const supabaseUserId = metadata.supabase_user_id || null;
      const stripeCustomerId = session.customer || session.customer_id || null;
      const subscriptionId = session.subscription || null;

      // If we don't have subscription id on session, may need to fetch checkout session or handle subscription.created
      // Upsert basic subscription record (you may want to keep versions of history)
      if (supabaseUserId) {
        await supabaseAdmin.from("billing_subscriptions").upsert({
          user_id: supabaseUserId,
          stripe_customer_id: stripeCustomerId,
          stripe_subscription_id: subscriptionId,
          stripe_price_id: null,
          status: "active",
          current_period_end: subscriptionId ? null : null,
        }, { onConflict: ["user_id"] });
      } else {
        console.warn("checkout.session.completed without supabase_user_id metadata");
      }
    } else if (type === "invoice.payment_succeeded") {
      // Payment for invoice succeeded — find subscription & update status/period end
      const invoice = payload;
      const subscriptionId = invoice.subscription;
      const customerId = invoice.customer;
      const periodEnd = invoice.lines?.data?.[0]?.period?.end || invoice.current_period_end || null;

      // Get subscription object to know price and status
      let subscription = null;
      if (subscriptionId) {
        subscription = await stripe.subscriptions.retrieve(subscriptionId);
      }

      // Map subscription -> Supabase row by stripe_subscription_id or stripe_customer_id
      // Try update by subscription id first
      if (subscriptionId) {
        // find by stripe_subscription_id
        const { data: bySub } = await supabaseAdmin
          .from("billing_subscriptions")
          .select("user_id")
          .eq("stripe_subscription_id", subscriptionId)
          .limit(1)
          .single();

        if (bySub?.user_id) {
          const priceId = subscription?.items?.data?.[0]?.price?.id || null;
          const status = subscription?.status || "active";
          const currentPeriodEnd = subscription?.current_period_end ? new Date(subscription.current_period_end * 1000).toISOString() : null;

          await supabaseAdmin.from("billing_subscriptions").upsert({
            user_id: bySub.user_id,
            stripe_customer_id: customerId,
            stripe_subscription_id: subscriptionId,
            stripe_price_id: priceId,
            status,
            current_period_end: currentPeriodEnd,
          }, { onConflict: ["user_id"] });
        }
      } else if (customerId) {
        // fallback: try find by customer id
        const { data: byCust } = await supabaseAdmin
          .from("billing_subscriptions")
          .select("user_id")
          .eq("stripe_customer_id", customerId)
          .limit(1)
          .single();

        if (byCust?.user_id) {
          const subId = subscriptionId || null;
          const priceId = subscription?.items?.data?.[0]?.price?.id || null;
          const status = subscription?.status || "active";
          const currentPeriodEnd = subscription?.current_period_end ? new Date(subscription.current_period_end * 1000).toISOString() : null;

          await supabaseAdmin.from("billing_subscriptions").upsert({
            user_id: byCust.user_id,
            stripe_customer_id: customerId,
            stripe_subscription_id: subId,
            stripe_price_id: priceId,
            status,
            current_period_end: currentPeriodEnd,
          }, { onConflict: ["user_id"] });
        }
      }
    } else if (type === "customer.subscription.updated" || type === "customer.subscription.created") {
      const subscription = payload;
      const subscriptionId = subscription.id;
      const customerId = subscription.customer;
      const priceId = subscription.items?.data?.[0]?.price?.id || null;
      const status = subscription.status;
      const currentPeriodEnd = subscription.current_period_end ? new Date(subscription.current_period_end * 1000).toISOString() : null;

      // Look up by customerId or metadata
      const { data: byCust } = await supabaseAdmin
        .from("billing_subscriptions")
        .select("user_id")
        .eq("stripe_customer_id", customerId)
        .limit(1)
        .single();

      if (byCust?.user_id) {
        await supabaseAdmin.from("billing_subscriptions").upsert({
          user_id: byCust.user_id,
          stripe_customer_id: customerId,
          stripe_subscription_id: subscriptionId,
          stripe_price_id: priceId,
          status,
          current_period_end: currentPeriodEnd,
        }, { onConflict: ["user_id"] });
      }
    } else if (type === "customer.subscription.deleted") {
      const subscription = payload;
      const subscriptionId = subscription.id;
      const customerId = subscription.customer;

      // Mark subscription as canceled
      const { data: bySub } = await supabaseAdmin
        .from("billing_subscriptions")
        .select("user_id")
        .eq("stripe_subscription_id", subscriptionId)
        .limit(1)
        .single();

      if (bySub?.user_id) {
        await supabaseAdmin.from("billing_subscriptions").upsert({
          user_id: bySub.user_id,
          stripe_customer_id: customerId,
          stripe_subscription_id: subscriptionId,
          status: "canceled",
        }, { onConflict: ["user_id"] });
      }
    } else {
      // Unhandled events: you can log or ignore
      console.log("Unhandled stripe event:", type);
    }

    return { statusCode: 200, body: JSON.stringify({ received: true }) };
  } catch (err) {
    console.error("Error handling webhook:", err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message || "Internal Server Error" }) };
  }
};
