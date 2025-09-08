import { BarChart3, Users, Shield } from "lucide-react";

const features = [
  {
    icon: <BarChart3 className="w-6 h-6 text-blue-600" />,
    title: "Analytics",
    description: "Track users and events with PostHog or Segment out of the box."
  },
  {
    icon: <Users className="w-6 h-6 text-blue-600" />,
    title: "Teams & Roles",
    description: "Invite teammates, assign roles, and manage permissions."
  },
  {
    icon: <Shield className="w-6 h-6 text-blue-600" />,
    title: "Secure",
    description: "Authentication via Supabase/Firebase with magic links & OAuth."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold">Features built-in</h2>
        <p className="mt-4 text-zinc-600 dark:text-zinc-400">
          Everything you need to launch your SaaS with confidence.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white dark:bg-black p-6 shadow-sm border border-zinc-200 dark:border-zinc-800"
            >
              <div className="flex justify-center">{f.icon}</div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-zinc-500">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
