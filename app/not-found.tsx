import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found | TidyFlow",
  description: "This page does not exist. Browse TidyFlow features, pricing, docs, or contact us for a demo.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
  // Explicitly clear any inherited canonical — 404s must not point at the homepage.
  alternates: { canonical: null },
};

const SECTIONS = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/cleaning-company-software", label: "Cleaning company software" },
  { href: "/documentation", label: "Documentation" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact / demo" },
] as const;

/**
 * Custom 404 — Next.js serves this with a real HTTP 404 (not a soft 200).
 * Junk / never-existing URLs should stay here; do not redirect them to home.
 */
export default function NotFound() {
  return (
    <main className="relative min-h-[70vh] flex items-center justify-center px-4 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.08),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(15,23,42,1),_#020617)]"
      />
      <div className="w-full max-w-xl text-center">
        <p className="font-mono text-sm tracking-[0.2em] text-brand-amber uppercase mb-4">404</p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-50 tracking-tight">
          Page not found
        </h1>
        <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
          That URL is not a page on TidyFlow. Use one of the links below, or start a trial from Contact.
        </p>

        <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-left">
          {SECTIONS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-slate-200 hover:text-brand-amber transition-colors font-medium underline-offset-4 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-brand-amber px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-amber-300 transition-colors"
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:border-brand-amber hover:text-brand-amber transition-colors"
          >
            Book a demo
          </Link>
        </div>
      </div>
    </main>
  );
}
