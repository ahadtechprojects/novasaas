import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <nav className="w-full bg-white dark:bg-zinc-900 border-b dark:border-zinc-800">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          NovaSaaS
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/docs" className="hover:text-indigo-600">
            Docs
          </Link>
          <Link to="/dashboard" className="hover:text-indigo-600">
            Dashboard
          </Link>
          <Link to="/settings" className="hover:text-indigo-600">
            Settings
          </Link>
          <ThemeToggle />
          {user ? (
            <button
              onClick={signOut}
              className="px-4 py-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-4 space-y-3">
          <Link to="/docs" className="block">
            Docs
          </Link>
          <Link to="/dashboard" className="block">
            Dashboard
          </Link>
          <Link to="/settings" className="block">
            Settings
          </Link>
          <ThemeToggle />
          {user ? (
            <button
              onClick={signOut}
              className="w-full px-4 py-2 bg-zinc-200 dark:bg-zinc-800 rounded-lg"
            >
              Logout
            </button>
          ) : (
            <Link
              to="/auth"
              className="block w-full px-4 py-2 bg-indigo-600 text-white rounded-lg text-center"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
