import { useState } from "react";
import { supabase } from "../utils/supabaseClient";

export default function Settings() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Start Stripe Checkout (via Firebase Function or API route)
  const startCheckout = async (priceId) => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        "https://us-central1-your-firebase-project.cloudfunctions.net/createCheckoutSession",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ priceId }),
        }
      );

      if (!res.ok) throw new Error("Checkout request failed");

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Open Stripe Customer Portal
  const openCustomerPortal = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        "https://us-central1-your-firebase-project.cloudfunctions.net/createPortalSession",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!res.ok) throw new Error("Portal request failed");

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error("No portal URL returned");
      }
    } catch (err) {
      console.error(err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto card">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>

      {error && (
        <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <button
          onClick={() => startCheckout("price_12345")}
          disabled={loading}
          className="btn btn-primary w-full"
        >
          {loading ? "Loading..." : "Upgrade Plan"}
        </button>

        <button
          onClick={openCustomerPortal}
          disabled={loading}
          className="btn btn-secondary w-full"
        >
          {loading ? "Loading..." : "Manage Billing"}
        </button>
      </div>
    </div>
  );
}
