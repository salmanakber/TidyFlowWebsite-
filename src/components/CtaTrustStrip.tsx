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
    subtitle: "Trusted by cleaning operators",
  },
  {
    icon: "card",
    title: "No credit card required",
    subtitle: "14-day free trial",
  },
  {
    icon: "device",
    title: "Web + iOS & Android",
    subtitle: "Works offline in the field",
  },
  {
    icon: "shield",
    title: "Cancel anytime",
    subtitle: "Self-serve plans, zero lock-in",
  },
];

function TrustIcon({ name }: { name: TrustItem["icon"] }) {
  const className = "h-4 w-4 sm:h-[18px] sm:w-[18px] text-brand-amber shrink-0";
  switch (name) {
    case "card":
      return <CreditCard className={className} aria-hidden />;
    case "device":
      return <Smartphone className={className} aria-hidden />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden />;
    default:
      return <Star className={className} fill="currentColor" aria-hidden />;
  }
}

/**
 * Compact social-proof strip under CTA buttons — fills empty space next to
 * related-links columns without looking like a heavy banner.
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
      className={`cta-trust-strip rounded-2xl border border-slate-800/90 bg-slate-900/55 backdrop-blur-sm ${className}`}
      role="list"
      aria-label="Why teams start with TidyFlow"
    >
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-slate-800/50 sm:grid-cols-4">
        {items.map((item) => (
          <div
            key={item.title}
            role="listitem"
            className="flex flex-col gap-1.5 bg-slate-950/80 px-3.5 py-3.5 sm:px-4 sm:py-4"
          >
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-brand-amber/25 bg-brand-amber/10">
                <TrustIcon name={item.icon} />
              </span>
              <p className="text-[12px] font-semibold leading-snug text-slate-100 sm:text-[13px]">
                {item.title}
              </p>
            </div>
            <p className="pl-9 text-[11px] leading-snug text-slate-500 sm:text-xs">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
