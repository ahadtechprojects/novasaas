export default function Pill({ children }) {
  return (
    <span className="inline-block rounded-lg bg-zinc-200 px-4 py-1 text-xs font-semibold text-zinc-700 dark:bg-zinc-700 dark:text-zinc-200">
      {children}
    </span>
  );
}
