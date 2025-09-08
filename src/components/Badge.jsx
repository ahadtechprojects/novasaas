export default function Badge({ children }) {
  return (
    <span className="inline-block rounded-full bg-zinc-100 text-zinc-700 px-3 py-1 text-xs font-medium dark:bg-zinc-800 dark:text-zinc-300">
      {children}
    </span>
  );
}
