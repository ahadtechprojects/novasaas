import DashboardPreview from "../components/DashBoardPreview";

export default function Dashboard() {
  return (
    <section className="py-20 max-w-6xl mx-auto px-6">
      <h2 className="text-3xl font-bold">Your Dashboard</h2>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Here’s a quick snapshot of your product performance.
      </p>
      <DashboardPreview />
    </section>
  );
}
