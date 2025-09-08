const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Founder, Acme Inc.",
    quote:
      "Nova SaaS saved us months of development. We launched in weeks instead of quarters."
  },
  {
    name: "David Kim",
    role: "CTO, BetaTech",
    quote:
      "The Stripe + Supabase integration was seamless. We were charging customers on day one."
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">Loved by founders</h2>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Don’t just take our word for it.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white dark:bg-black p-6 shadow-sm border border-zinc-200 dark:border-zinc-800"
            >
              <p className="italic text-zinc-600 dark:text-zinc-400">
                “{t.quote}”
              </p>
              <div className="mt-4 font-semibold">{t.name}</div>
              <div className="text-sm text-zinc-500">{t.role}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
