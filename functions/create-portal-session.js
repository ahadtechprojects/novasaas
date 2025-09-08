// /functions/create-portal-session.js
// Creates a Stripe Customer Portal session so customers manage subscription.
// This function looks up the stripe_customer_id in your 'billing_subscriptions' table in Supabase.
// It requires SUPABASE_SERVICE_ROLE to run securely server-side.

const Stripe = require("stripe");
const { createClient } = require("@supabase/supabase-js");

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2023-08-16" });

// Supabase admin client (service role) — SERVER ONLY
const supabaseAdmin = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE);

module.exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { userId, returnUrl } = JSON.parse(event.body || "{}");
    if (!userId) {
      return { statusCode: 400, body: JSON.stringify({ error: "Missing userId" }) };
    }

    // Look up stripe_customer_id for this user
    const { data, error } = await supabaseAdmin
      .from("billing_subscriptions")
      .select("stripe_customer_id")
      .eq("user_id", userId)
      .limit(1)
      .single();

    if (error || !data?.stripe_customer_id) {
      console.error("Could not find stripe_customer_id for user:", error);
      return { statusCode: 404, body: JSON.stringify({ error: "No customer found" }) };
    }

    const portalSession = await stripe.billingPortal.sessions.create({
      customer: data.stripe_customer_id,
      return_url: returnUrl || (process.env.VITE_APP_URL || "http://localhost:5173") + "/settings",
    });

    return { statusCode: 200, body: JSON.stringify({ url: portalSession.url }) };
  } catch (err) {
    console.error("create-portal-session error:", err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message || "Internal Server Error" }) };
  }
};
