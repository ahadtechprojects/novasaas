import { useMemo, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import {
  Menu,
  X,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Wallet,
  BarChart3,
  Settings,
  Home,
  CreditCard,
  LogIn,
  Crown,
  Check,
  Star,
  Users,
  Sun,
  Moon,
  BookOpen,
} from "lucide-react";

// Single-file preview of a beautiful SaaS landing + mini dashboard
// Tech: React + Tailwind + Framer Motion + Recharts (no router needed for preview)
// This is a single-file component to preview in ChatGPT. In your codebase, split into components and add real auth/billing.

// ---- Mock helpers ----
const useMockMetrics = () => {
  const [data, setData] = useState([]);
  useEffect(() => {
    const now = new Date();
    const days = [...Array(12)].map((_, i) => {
      const d = new Date(now);
      d.setDate(d.getDate() - (11 - i) * 3);
      return {
        name: d.toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
        mrr: Math.round(800 + Math.random() * 600),
        users: Math.round(100 + Math.random() * 300),
      };
    });
    setData(days);
  }, []);
  return data;
};

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium">
    <Sparkles className="size-3" />
    {children}
  </span>
);

const Pill = ({ children }) => (
  <span className="rounded-full bg-zinc-100 dark:bg-zinc-800 px-3 py-1 text-xs">
    {children}
  </span>
);

const CTAButton = ({ children, onClick }) => (
  <button
    onClick={onClick}
    className="group inline-flex items-center gap-2 rounded-2xl bg-black text-white px-5 py-3 text-sm font-semibold shadow-lg shadow-black/10 hover:shadow-black/20 active:scale-[.99] dark:bg-white dark:text-black"
  >
    {children}{" "}
    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
  </button>
);

const Section = ({ id, children, className = "" }) => (
  <section
    id={id}
    className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}
  >
    {children}
  </section>
);

// ---- Theme utils ----
const THEME_KEY = "novasaas_theme";
const getInitialTheme = () => {
  if (typeof window === "undefined") return "light";
  const saved = window.localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  // Respect OS preference as fallback
  const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)")?.matches;
  return prefersDark ? "dark" : "light";
};

// ---- NavBar ----
function TopNav({ onGo, onOpenAuth, theme, setTheme }) {
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
  };

  return (
    <div className="sticky top-0 z-40 w-full border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/50 dark:bg-black/40">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white shadow">
            <Crown className="size-5" />
          </div>
          <span className="text-lg font-bold tracking-tight">NovaSaaS</span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-6">
          <button
            className="text-sm hover:opacity-80"
            onClick={() => onGo("home")}
          >
            Home
          </button>
          <button
            className="text-sm hover:opacity-80"
            onClick={() => onGo("features")}
          >
            Features
          </button>
          <button
            className="text-sm hover:opacity-80"
            onClick={() => onGo("pricing")}
          >
            Pricing
          </button>
          <button
            className="text-sm hover:opacity-80"
            onClick={() => onGo("articles")}
          >
            Articles
          </button>
          <button
            className="text-sm hover:opacity-80"
            onClick={() => onGo("dashboard")}
          >
            Dashboard
          </button>
        </div>

        {/* Right Actions (Log in + Theme toggle) */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAuth}
            className="rounded-xl border px-4 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-900"
          >
            Log in
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            title={theme === "dark" ? "Switch to light" : "Switch to dark"}
          >
            {theme === "dark" ? (
              <Sun className="size-5" />
            ) : (
              <Moon className="size-5" />
            )}
          </button>

          {/* Start free (desktop only) */}
          <div className="hidden md:block">
            <CTAButton onClick={() => onGo("dashboard")}>Start free</CTAButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden ml-2"
            onClick={() => setOpen(!open)}
            aria-label="Open menu"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Collapsible Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden px-4 pb-4 flex flex-col gap-3"
          >
            <button
              className="text-sm hover:opacity-80 text-left"
              onClick={() => {
                onGo("home");
                setOpen(false);
              }}
            >
              Home
            </button>
            <button
              className="text-sm hover:opacity-80 text-left"
              onClick={() => {
                onGo("features");
                setOpen(false);
              }}
            >
              Features
            </button>
            <button
              className="text-sm hover:opacity-80 text-left"
              onClick={() => {
                onGo("pricing");
                setOpen(false);
              }}
            >
              Pricing
            </button>
            <button
              className="text-sm hover:opacity-80 text-left"
              onClick={() => {
                onGo("articles");
                setOpen(false);
              }}
            >
              Articles
            </button>
            <button
              className="text-sm hover:opacity-80 text-left"
              onClick={() => {
                onGo("dashboard");
                setOpen(false);
              }}
            >
              Dashboard
            </button>

            {/* Start free inside mobile menu */}
            <CTAButton
              onClick={() => {
                onGo("dashboard");
                setOpen(false);
              }}
            >
              Start free
            </CTAButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ---- Landing sections ----
function Hero({ onGo }) {
  return (
    <Section id="home" className="py-16 sm:py-24">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <Badge>New: AI Workflows</Badge>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Build, launch & grow your{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              SaaS
            </span>{" "}
            faster.
          </h1>
          <p className="mt-4 text-zinc-600 dark:text-zinc-300">
            NovaSaaS is a beautiful starter with authentication,
            billing-ready pricing, and an elegant dashboard so you can focus
            on your unique features.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <CTAButton onClick={() => onGo("dashboard")}>
              Launch dashboard
            </CTAButton>
            <button
              className="rounded-2xl border px-5 py-3 text-sm font-semibold hover:bg-zinc-50 dark:hover:bg-zinc-900"
              onClick={() => onGo("pricing")}
            >
              See pricing
            </button>
          </div>
          <div className="mt-5 flex items-center gap-3 text-xs text-zinc-500">
            <ShieldCheck className="size-4" /> SOC2-friendly • GDPR-ready •
            14-day free trial
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="absolute -inset-6 -z-10 rounded-3xl bg-gradient-to-tr from-indigo-200 via-purple-200 to-pink-200 blur-xl dark:from-indigo-900/30 dark:via-purple-900/30 dark:to-pink-900/30" />
          <div className="rounded-3xl border bg-white p-4 shadow-xl dark:bg-black">
            <DashboardPreview />
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

function Features() {
  const features = [
    {
      icon: <Zap className="size-5" />,
      title: "Blazing setup",
      desc: "Vite + React + Tailwind + Framer + Recharts, ready in minutes.",
    },
    {
      icon: <ShieldCheck className="size-5" />,
      title: "Secure by default",
      desc: "Auth hooks, protected UI states, and sensible defaults.",
    },
    {
      icon: <BarChart3 className="size-5" />,
      title: "Analytics-ready",
      desc: "Charts, metrics and growth tracking blocks included.",
    },
    {
      icon: <Settings className="size-5" />,
      title: "Configurable",
      desc: "Clean structure you can extend without gymnastics.",
    },
  ];
  return (
    <Section id="features" className="py-16 sm:py-24">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Everything you need to start
        </h2>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">
          Drop-in sections and delightful interactions.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl border p-5 shadow-sm"
          >
            <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900">
              {f.icon}
            </div>
            <h3 className="font-semibold">{f.title}</h3>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
              {f.desc}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-xs text-zinc-500">
        <Pill>Email magic links</Pill>
        <Pill>Teams & roles</Pill>
        <Pill>Dark mode</Pill>
        <Pill>Responsive</Pill>
        <Pill>Accessible</Pill>
      </div>
    </Section>
  );
}

function Pricing({ onGo }) {
  const [yearly, setYearly] = useState(true);
  const tiers = [
    {
      name: "Starter",
      price: yearly ? 0 : 0,
      tag: "Free",
      features: ["Up to 3 projects", "Basic analytics", "Email support"],
      cta: "Start",
    },
    {
      name: "Pro",
      price: yearly ? 19 : 24,
      tag: "Popular",
      features: ["Unlimited projects", "Advanced analytics", "Priority support"],
      cta: "Go Pro",
      highlight: true,
    },
    {
      name: "Business",
      price: yearly ? 49 : 59,
      tag: "Scale",
      features: ["SAML SSO", "Audit logs", "Dedicated manager"],
      cta: "Contact sales",
    },
  ];
  return (
    <Section id="pricing" className="py-16 sm:py-24">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Simple, transparent pricing
        </h2>
        <div className="mt-4 inline-flex items-center gap-2 rounded-full border px-2 py-1 text-xs">
          <button
            className={`rounded-full px-3 py-1 ${!yearly ? "bg-zinc-900 text-white" : ""}`}
            onClick={() => setYearly(false)}
          >
            Monthly
          </button>
          <button
            className={`rounded-full px-3 py-1 ${yearly ? "bg-zinc-900 text-white" : ""}`}
            onClick={() => setYearly(true)}
          >
            Yearly <span className="ml-1">(save 20%)</span>
          </button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {tiers.map((t, i) => (
          <div
            key={t.name}
            className={`relative rounded-3xl border p-6 shadow-sm ${
              t.highlight ? "ring-2 ring-purple-500" : ""
            }`}
          >
            {t.tag && (
              <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-indigo-600 to-pink-600 px-3 py-1 text-xs font-medium text-white shadow">
                {t.tag}
              </span>
            )}
            <h3 className="text-lg font-semibold">{t.name}</h3>
            <div className="mt-2 flex items-end gap-1">
              <span className="text-4xl font-extrabold">{t.price}</span>
              <span className="mb-1 text-sm text-zinc-600 dark:text-zinc-300">
                {t.price === 0 ? "Free forever" : "/mo"}
              </span>
            </div>
            <ul className="mt-4 space-y-2 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="size-4" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => onGo("dashboard")}
              className={`mt-6 w-full rounded-2xl px-4 py-2 text-sm font-semibold ${
                t.highlight
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "border hover:bg-zinc-50 dark:hover:bg-zinc-900"
              }`}
            >
              {t.cta}
            </button>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-xs text-zinc-500">
        Cancel anytime. No hidden fees. Prices in USD.
      </p>
    </Section>
  );
}

function Testimonials() {
  return (
    <Section id="love" className="py-16">
      <div className="mb-8 text-center">
        <h3 className="text-2xl font-bold tracking-tight">Loved by fast-moving teams</h3>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">Here’s what early users say.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="rounded-3xl border p-6 shadow-sm">
            <div className="mb-3 flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-900">
                <Users className="size-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">Acme Corp</p>
                <p className="text-xs text-zinc-500">Product Lead</p>
              </div>
            </div>
            <p className="text-sm text-zinc-700 dark:text-zinc-300">
              “We shipped our MVP in a week. The components are gorgeous and the DX
              is top-tier.”
            </p>
            <div className="mt-3 flex gap-0.5 text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ---- Articles + Reader Modal ----

const SAMPLE_ARTICLES = [
  {
    id: "a1",
    title: "Designing delightful onboarding flows",
    author: "Ava Martin",
    date: "2025-05-05",
    excerpt:
      "A short first step makes a huge difference. This article outlines practical ideas to make onboarding fast and human-friendly.",
    content:
      `Onboarding matters. In this article we dive into microcopy, progressive disclosure, and first-run experiences that help users achieve value quickly.
      
      1) Start with one clear task. Avoid full-feature tours.
      2) Use contextual prompts inside the UI rather than modal walls.
      3) Make the second step automatic (prefill, sample data).
      
      Examples, code snippets, and UX patterns follow. Implementing these changes in your first 7 days will reduce churn and increase activation.`,
  },
  {
    id: "a2",
    title: "SaaS pricing strategies that scale",
    author: "Noah Patel",
    date: "2025-04-12",
    excerpt:
      "Pricing is more than numbers. We show how to align value, packaging and trials to convert better.",
    content:
      `Pricing is behavioral. You need to design packaging around jobs-to-be-done, and validate with experiments.

      - Offer a clear free tier for discovery.
      - Keep two paid tiers and an enterprise option.
      - Use time-limited trials and usage-based tiers when appropriate.

      The rest of the article walks through experiments and how to interpret signals from MRR cohorts.`,
  },
  {
    id: "a3",
    title: "Ship faster with composable components",
    author: "Liam Chen",
    date: "2025-03-29",
    excerpt:
      "Component-driven development speeds up iteration. Here’s a practical playbook for reuse and scale.",
    content:
      `Component-driven development encourages predictable interfaces, documentation, and testing.

      - Build a small core library (buttons, forms, modals).
      - Use storybook / docsite for living documentation.
      - Iterate with design tokens for consistent theming.

      This article includes patterns for organizing a repo and moving fast without accruing technical debt.`,
  },
  // add more articles for an extended grid
  {
    id: "a4",
    title: "Monitoring fundamentals for growing apps",
    author: "Zoe Park",
    date: "2025-02-14",
    excerpt: "Sane observability helps reduce downtime and accelerate debugging.",
    content: `Monitoring is a discipline: logs, metrics, traces. Start with 3 key metrics for your product and instrument them early.`,
  },
  {
    id: "a5",
    title: "Dark mode done right",
    author: "Maya Gomez",
    date: "2025-01-22",
    excerpt:
      "Dark themes are stylistic and functional. Learn how to design contrast, elevation and color harmonies.",
    content: `Dark mode is more than inverted colors. This article walks through color semantics, accessibility and contrast testing.`,
  },
];

function ArticleCard({ article, onOpen }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="rounded-2xl border p-5 shadow-sm"
      layout
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h4 className="text-lg font-semibold">{article.title}</h4>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {article.excerpt}
          </p>
          <div className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
            <span>{article.author}</span> • <span>{article.date}</span>
          </div>
        </div>
        <div className="flex items-center">
          <button
            onClick={() => onOpen(article)}
            className="rounded-full bg-zinc-100 p-2 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800"
            aria-label={`Read ${article.title}`}
            title="Read article"
          >
            <BookOpen className="size-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function ArticleModal({ article, open, onClose }) {
  return (
    <AnimatePresence>
      {open && article && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-3xl overflow-auto rounded-3xl border bg-white p-6 shadow-xl dark:bg-black"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            role="dialog"
            aria-modal="true"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-2xl font-bold">{article.title}</h3>
                <div className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  {article.author} • {article.date}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="rounded-lg p-2 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="size-5" />
                </button>
              </div>
            </div>

            <div className="mt-6 space-y-4 prose max-w-none dark:prose-invert">
              {article.content.split("\n\n").map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={onClose}
                className="rounded-2xl border px-4 py-2 text-sm hover:bg-zinc-50 dark:hover:bg-zinc-900"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ArticlesSection() {
  const [openArticle, setOpenArticle] = useState(null);
  const [open, setOpen] = useState(false);

  const onOpen = (article) => {
    setOpenArticle(article);
    setOpen(true);
    // prevent background scroll
    document.body.style.overflow = "hidden";
  };

  const onClose = () => {
    setOpen(false);
    setTimeout(() => setOpenArticle(null), 200);
    document.body.style.overflow = "";
  };

  return (
    <Section id="articles" className="py-16 sm:py-24">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Articles & Guides</h2>
          <p className="mt-2 text-zinc-600 dark:text-zinc-300">Deep dives and practical posts from the NovaSaaS team.</p>
        </div>
        <div>
          <button className="rounded-full border px-3 py-2 text-sm" onClick={() => window.location.hash = "articles"}>
            View all
          </button>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_ARTICLES.map((a) => (
          <ArticleCard key={a.id} article={a} onOpen={onOpen} />
        ))}
      </div>

      <ArticleModal article={openArticle} open={open} onClose={onClose} />
    </Section>
  );
}

// ---- Resources section (extra) ----
function Resources() {
  const items = [
    {
      title: "Integrations",
      desc: "Connect with Stripe, Vercel, and more using our built-in adapters.",
    },
    {
      title: "Roadmap",
      desc: "See what’s coming next — new components, improved analytics, and more templates.",
    },
    {
      title: "Community",
      desc: "Join a Slack full of founders shipping fast and sharing feedback.",
    },
  ];
  return (
    <Section id="resources" className="py-16 sm:py-24">
      <div className="mb-6 text-center">
        <h3 className="text-2xl font-bold tracking-tight">Resources</h3>
        <p className="mt-2 text-zinc-600 dark:text-zinc-300">Helpful links and community resources to get you started.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-3">
        {items.map((it, i) => (
          <div key={i} className="rounded-2xl border p-6 shadow-sm">
            <h4 className="font-semibold">{it.title}</h4>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-300">{it.desc}</p>
            <div className="mt-4">
              <button className="rounded-full border px-3 py-2 text-sm">Open</button>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ---- Footer ----
function Footer() {
  return (
    <footer className="border-t bg-white dark:bg-zinc-900">
  <Section className="flex flex-col sm:flex-row items-center justify-between gap-6 py-8">
    {/* Branding & Copyright */}
    <div className="flex items-center gap-3 text-sm text-zinc-600 dark:text-zinc-400">
      <div className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 text-white shadow-md">
        <Crown className="size-4" />
      </div>
      <span className="font-medium">
        © {new Date().getFullYear()} NovaSaaS. All rights reserved.
      </span>
    </div>

    {/* Links */}
    <div className="flex flex-wrap items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
      <a
        className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
        href="#"
      >
        Privacy
      </a>
      <a
        className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
        href="#"
      >
        Terms
      </a>
      <a
        className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
        href="#"
      >
        Docs
      </a>
      <a
        className="transition-colors hover:text-indigo-600 dark:hover:text-indigo-400"
        href="#"
      >
        Support
      </a>
    </div>
  </Section>
</footer>

  );
}

// ---- Dashboard components (unchanged) ----
function StatCard({ icon, label, value, delta }) {
  return (
    <div className="rounded-2xl border p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <span className="inline-flex size-8 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-900">
            {icon}
          </span>
          {label}
        </div>
        <span className={`text-xs ${delta >= 0 ? "text-emerald-600" : "text-rose-600"}`}>
          {delta >= 0 ? "+" : ""}
          {delta}%
        </span>
      </div>
      <div className="mt-2 text-2xl font-bold">{value}</div>
    </div>
  );
}

function DashboardPreview() {
  const data = useMockMetrics();
  return (
    <div className="w-full max-w-xl">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={<Wallet className="size-4" />} label="MRR" value="$18,240" delta={6.2} />
        <StatCard icon={<Users className="size-4" />} label="Active users" value="2,341" delta={3.8} />
        <StatCard icon={<BarChart3 className="size-4" />} label="Churn" value="1.5%" delta={-0.3} />
      </div>
      <div className="mt-4 rounded-2xl border p-4">
        <p className="mb-3 text-sm font-semibold">Revenue trend</p>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="mrr" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function DashboardFull() {
  const data = useMockMetrics();
  return (
    <div className="mx-auto grid max-w-6xl grid-rows-[auto,1fr] px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between py-6">
        <div className="flex items-center gap-2"><Home className="size-5" /><span className="text-sm text-zinc-600 dark:text-zinc-300">/ Dashboard</span></div>
        <div className="flex items-center gap-2">
          <button className="rounded-xl border px-3 py-2 text-sm">Export CSV</button>
          <button className="rounded-xl bg-black px-3 py-2 text-sm font-semibold text-white dark:bg-white dark:text-black">New report</button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard icon={<Wallet className="size-4" />} label="MRR" value="$18,240" delta={6.2} />
        <StatCard icon={<Users className="size-4" />} label="Active users" value="2,341" delta={3.8} />
        <StatCard icon={<BarChart3 className="size-4" />} label="Churn" value="1.5%" delta={-0.3} />
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border p-4 md:col-span-2">
          <p className="mb-3 text-sm font-semibold">Revenue trend</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="mrr" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border p-4">
          <p className="mb-3 text-sm font-semibold">New signups</p>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="users" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      <div className="mt-4 overflow-hidden rounded-2xl border">
        <table className="min-w-full text-sm">
          <thead className="bg-zinc-50 text-left dark:bg-zinc-900">
            <tr>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Plan</th>
              <th className="px-4 py-3 font-medium">MRR</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {["Acme", "Globex", "Initech", "Umbrella", "Soylent"].map((c, i) => (
              <tr key={c} className="border-t">
                <td className="px-4 py-3">{c}</td>
                <td className="px-4 py-3">{i % 2 ? "Pro" : "Starter"}</td>
                <td className="px-4 py-3">${i % 2 ? 1900 : 0}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-1 text-xs ${i % 2 ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"}`}>
                    {i % 2 ? "Active" : "Trial"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---- Auth sheet (mock) ----
function AuthModal({ open, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
      <div className="w-full max-w-sm rounded-3xl border bg-white p-6 shadow-xl dark:bg-black">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="text-lg font-semibold">Welcome back</h4>
          <button onClick={onClose} className="rounded-lg p-1 hover:bg-zinc-100 dark:hover:bg-zinc-900"><X className="size-5" /></button>
        </div>
        <label className="mb-3 block text-sm">Email</label>
        <input className="mb-4 w-full rounded-xl border px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-transparent" placeholder="you@company.com" />
        <button className="w-full rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-black">Continue</button>
        <p className="mt-3 text-center text-xs text-zinc-500">We’ll send a magic link to your email.</p>
      </div>
    </div>
  );
}

// ---- Main App ----
export default function App() {
  const [page, setPage] = useState("home");
  const [authOpen, setAuthOpen] = useState(false);

  // theme state (persisted)
  const [theme, setTheme] = useState(getInitialTheme());

  useEffect(() => {
    // set initial page from hash
    if (typeof window !== "undefined") {
      const hash = window.location.hash.replace("#", "");
      if (hash) setPage(hash);
    }
  }, []);

  useEffect(() => {
    // apply theme to document root
    if (typeof document !== "undefined") {
      if (theme === "dark") document.documentElement.classList.add("dark");
      else document.documentElement.classList.remove("dark");
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {}
  }, [theme]);

  const go = (key) => {
    setPage(key);
    if (typeof window !== "undefined") window.location.hash = key;
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased dark:bg-black dark:text-zinc-50">
      <TopNav onGo={go} onOpenAuth={() => setAuthOpen(true)} theme={theme} setTheme={setTheme} />

      {page === "home" && (
        <>
          <Hero onGo={go} />
          <Features />
          <Pricing onGo={go} />
          <ArticlesSection />
          <Resources />
          <Testimonials />
        </>
      )}

      {page === "features" && (
        <>
          <Hero onGo={go} />
          <Features />
          <ArticlesSection />
        </>
      )}

      {page === "pricing" && (
        <>
          <Pricing onGo={go} />
          <ArticlesSection />
        </>
      )}

      {page === "articles" && (
        <>
          <Section className="py-8">
            <ArticlesSection />
          </Section>
        </>
      )}

      {page === "dashboard" && (
        <section className="py-8">
          <DashboardFull />
        </section>
      )}

      <Footer />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </div>
  );
}
