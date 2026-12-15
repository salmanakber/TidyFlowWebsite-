"use client";

import React from "react";
import { CreditCard, ShieldCheck, Smartphone, Star } from "lucide-react";

type TrustItem = {
  title: string;
  subtitle: string;
  icon: "stars" | "card" | "device" | "shield";
};

const DEFAULT_ITEMS: TrustItem[] = [
  {
    icon: "stars",
    title: "Rated on Capterra & G2",
    subtitle: "Trusted by cleaning operators worldwide",
  },
  {
    icon: "card",
    title: "No credit card required",
    subtitle: "Start a 14-day free trial instantly",
  },
  {
    icon: "device",
    title: "Web + iOS & Android",
    subtitle: "Offline-ready field app for night crews",
  },
  {
    icon: "shield",
    title: "Cancel anytime",
    subtitle: "Self-serve plans with zero lock-in",
  },
];

function TrustIcon({ name }: { name: TrustItem["icon"] }) {
  const className = "h-[18px] w-[18px] text-brand-amber";
  switch (name) {
    case "card":
      return <CreditCard className={className} aria-hidden strokeWidth={1.75} />;
    case "device":
      return <Smartphone className={className} aria-hidden strokeWidth={1.75} />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden strokeWidth={1.75} />;
    default:
      return <Star className={className} fill="currentColor" aria-hidden />;
  }
}

/**
 * Tall panel under bottom CTAs — stacked rows that fill the blank beside Related,
 * not a flat horizontal strip.
 */
export default function CtaTrustStrip({
  items = DEFAULT_ITEMS,
  className = "",
}: {
  items?: TrustItem[];
  className?: string;
}) {
  return (
    <div
      className={`cta-trust-panel relative flex h-full min-h-[18rem] flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950 ${className}`}
      role="list"
      aria-label="Why teams start with TidyFlow"
    >
      {/* Atmosphere */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,163,15,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.1),transparent_50%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-brand-amber/50 to-transparent"
      />

      <div className="relative border-b border-slate-800/80 px-5 py-3.5 sm:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brand-amber/90">
          Why operators start here
        </p>
      </div>

      <ul className="relative flex flex-1 flex-col divide-y divide-slate-800/70">
        {items.map((item, i) => (
          <li
            key={item.title}
            role="listitem"
            className="group flex flex-1 items-center gap-4 px-5 py-3.5 transition-colors hover:bg-white/[0.03] sm:gap-5 sm:px-6 sm:py-4"
          >
            <span className="relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-amber/25 bg-brand-amber/10 shadow-[0_0_28px_-10px_rgba(245,163,15,0.7)]">
              <TrustIcon name={item.icon} />
              <span
                aria-hidden
                className="absolute -left-[1.35rem] top-1/2 hidden h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-brand-amber sm:block"
                style={{ opacity: 0.35 + i * 0.15 }}
              />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold leading-snug text-white">{item.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{item.subtitle}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
