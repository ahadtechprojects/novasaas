import { ArrowRight } from "lucide-react";

export default function CTAButton({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-2xl bg-black text-white px-5 py-3 text-sm font-semibold shadow-lg shadow-black/10 hover:shadow-black/20 active:scale-[.99] dark:bg-white dark:text-black"
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </button>
  );
}
