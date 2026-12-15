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
  const className = "h-4 w-4 text-brand-amber";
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
 * Clean trust list under bottom CTAs — soft stack, no card borders.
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
      className={`cta-trust-panel relative ${className}`}
      role="list"
      aria-label="Why teams start with TidyFlow"
    >
      <ul className="flex flex-col gap-5 sm:gap-6">
        {items.map((item) => (
          <li key={item.title} role="listitem" className="flex items-start gap-3.5">
            <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-amber/10 text-brand-amber">
              <TrustIcon name={item.icon} />
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="text-sm font-medium leading-snug text-slate-100">{item.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{item.subtitle}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
