import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t dark:border-zinc-800 bg-white dark:bg-zinc-900 py-6 mt-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          © {new Date().getFullYear()} NovaSaaS. All rights reserved.
        </p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link to="/docs" className="hover:text-indigo-600">
            Docs
          </Link>
          <Link to="/settings" className="hover:text-indigo-600">
            Settings
          </Link>
        </div>
      </div>
    </footer>
  );
}
