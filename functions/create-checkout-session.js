// /functions/create-checkout-session.js
// Netlify-style serverless function (module.exports.handler)
const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2023-08-16" });

// NOTE: We intentionally avoid making Supabase admin lookups here.
// The frontend should pass userId and userEmail (you have session on client).
// Alternatively you can lookup the user on server with SUPABASE_SERVICE_ROLE if you prefer.

module.exports.handler = async function (event, context) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { userId, userEmail, priceId, successUrl, cancelUrl } = body;

    if (!userId || !priceId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing required fields: userId and priceId" }),
      };
    }

    // Create a Checkout Session for subscription
    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      // Use the user's email if available so Stripe creates a Customer with email
      customer_email: userEmail || undefined,
      success_url: successUrl || `${process.env.VITE_APP_URL || "http://localhost:5173"}/dashboard?status=success`,
      cancel_url: cancelUrl || `${process.env.VITE_APP_URL || "http://localhost:5173"}/dashboard?status=cancel`,
      metadata: {
        supabase_user_id: userId,
      },
    });

    return {
      statusCode: 200,
      body: JSON.stringify({ id: session.id, url: session.url }),
    };
  } catch (err) {
    console.error("create-checkout-session error:", err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message || "Internal Server Error" }),
    };
  }
};
