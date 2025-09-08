import CTAButton from "../components/CTAButton";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for testing your ideas.",
    features: ["Basic analytics", "Community support"]
  },
  {
    name: "Pro",
    price: "$29/mo",
    description: "For growing SaaS products.",
    features: ["Advanced analytics", "Email support", "Teams & Roles"]
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Best for large companies.",
    features: ["Dedicated support", "SSO & Security", "Unlimited seats"]
  }
];

export default function Pricing({ onGo }) {
  return (
    <section id="pricing" className="py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">Simple pricing</h2>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Start for free, upgrade when you’re ready.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-black p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold">{plan.name}</h3>
              <p className="mt-2 text-3xl font-bold">{plan.price}</p>
              <p className="mt-2 text-sm text-zinc-500">{plan.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                {plan.features.map((f, i) => (
                  <li key={i}>✓ {f}</li>
                ))}
              </ul>
              <div className="mt-6">
                <CTAButton onClick={() => onGo("dashboard")}>
                  Choose {plan.name}
                </CTAButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
