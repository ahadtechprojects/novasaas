import StatCard from "./Statcard";

export default function DashboardPreview() {
  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-6">
      <StatCard label="Active Users" value="1,245" />
      <StatCard label="Revenue" value="$9,876" />
      <StatCard label="Conversions" value="24%" />
      <StatCard label="Support Tickets" value="19" />
    </div>
  );
}
