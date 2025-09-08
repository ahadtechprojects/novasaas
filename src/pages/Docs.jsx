import React from "react";
import { Link } from "react-router-dom";

export default function Docs() {
  return (
    <section className="p-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">Documentation</h2>
      <p className="text-zinc-600 dark:text-zinc-300 mb-6">
        Welcome to the NovaSaaS docs. This is where your MDX pages will live.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <Link to="/docs/getting-started" className="text-indigo-600 hover:underline">
            Getting Started
          </Link>
        </li>
        <li>
          <Link to="/docs/pricing" className="text-indigo-600 hover:underline">
            Pricing
          </Link>
        </li>
      </ul>
    </section>
  );
}
