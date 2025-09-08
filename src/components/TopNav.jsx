import { useState } from "react";

export default function TopNav({ onGo, onOpenAuth }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur dark:bg-black/80">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div
          onClick={() => onGo("home")}
          className="font-bold text-lg cursor-pointer"
        >
          Nova SaaS
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => onGo("features")} className="hover:underline">
            Features
          </button>
          <button onClick={() => onGo("pricing")} className="hover:underline">
            Pricing
          </button>
          <button onClick={() => onGo("dashboard")} className="hover:underline">
            Dashboard
          </button>
          <button
            onClick={onOpenAuth}
            className="rounded-lg bg-black text-white px-4 py-2 text-sm font-semibold hover:bg-zinc-800 dark:bg-white dark:text-black"
          >
            Sign In
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-black px-6 py-4 space-y-3">
          <button onClick={() => onGo("features")}>Features</button>
          <button onClick={() => onGo("pricing")}>Pricing</button>
          <button onClick={() => onGo("dashboard")}>Dashboard</button>
          <button
            onClick={onOpenAuth}
            className="w-full rounded-lg bg-black text-white px-4 py-2 text-sm font-semibold hover:bg-zinc-800 dark:bg-white dark:text-black"
          >
            Sign In
          </button>
        </div>
      )}
    </nav>
  );
}
