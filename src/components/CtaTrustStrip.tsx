"use client";

import React from "react";
import { BadgeCheck, CreditCard, Smartphone, Sparkles } from "lucide-react";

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
  const className = "h-5 w-5 text-brand-amber";
  switch (name) {
    case "card":
      return <CreditCard className={className} aria-hidden strokeWidth={1.6} />;
    case "device":
      return <Smartphone className={className} aria-hidden strokeWidth={1.6} />;
    case "shield":
      return <BadgeCheck className={className} aria-hidden strokeWidth={1.6} />;
    default:
      return <Sparkles className={className} aria-hidden strokeWidth={1.6} />;
  }
}

/**
 * Polished trust cues under bottom CTAs — open spacing, larger icons, no card chrome.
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
      <ul className="flex flex-col gap-7">
        {items.map((item) => (
          <li key={item.title} role="listitem" className="flex items-start gap-4">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber/20 to-brand-amber/5 text-brand-amber shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] ring-1 ring-brand-amber/20">
              <TrustIcon name={item.icon} />
            </span>
            <div className="min-w-0 pt-1">
              <p className="text-[15px] font-semibold leading-snug tracking-tight text-white">
                {item.title}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{item.subtitle}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
