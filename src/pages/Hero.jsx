import CTAButton from "../components/CTAButton";

export default function Hero({ onGo }) {
  return (
    <section className="py-20 text-center">
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
        Build your SaaS <span className="text-blue-600">faster</span>
      </h1>
      <p className="mt-6 max-w-xl mx-auto text-lg text-zinc-600 dark:text-zinc-400">
        Nova SaaS helps you launch products with authentication, payments, teams,
        and analytics — all wired up, so you can focus on your business.
      </p>
      <div className="mt-8 flex justify-center">
        <CTAButton onClick={() => onGo("pricing")}>Get Started</CTAButton>
      </div>
    </section>
  );
}
