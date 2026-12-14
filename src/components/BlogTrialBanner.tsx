import type { ReactNode } from "react";
import { Crown, Sparkles } from "lucide-react";

type Variant = "compact" | "mid" | "strong";

const trialLinkClass =
  "inline-flex items-center justify-center gap-2 self-start rounded-xl bg-brand-amber font-semibold text-slate-950 transition-colors hover:bg-brand-amber/90";

export function BlogTrialLink({
  href,
  children,
  size = "md",
  tone = "solid",
}: {
  href: string;
  children: ReactNode;
  size?: "sm" | "md";
  tone?: "solid" | "outline";
}) {
  const pad = size === "sm" ? "px-3.5 py-2 text-sm" : "px-5 py-3 text-sm";
  const toneClass =
    tone === "outline"
      ? "inline-flex items-center justify-center gap-2 self-start rounded-xl border border-slate-600 bg-slate-950/40 font-semibold text-slate-100 transition-colors hover:border-brand-amber/50 hover:text-white"
      : trialLinkClass;
  return (
    <a href={href} className={`${toneClass} ${pad}`}>
      <Sparkles size={15} aria-hidden />
      {children}
    </a>
  );
}

export function BlogTrialBanner({
  variant,
  kicker,
  title,
  body,
  className = "",
  children,
}: {
  variant: Variant;
  kicker?: string;
  title?: string;
  body?: string;
  className?: string;
  children: ReactNode;
}) {
  if (variant === "compact") {
    return (
      <aside
        aria-label={title || "Start free trial"}
        className={`flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/45 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-5 ${className}`}
      >
        <p className="flex items-start gap-2.5 text-sm leading-snug text-slate-300">
          <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-amber/15 text-brand-amber">
            <Sparkles size={14} aria-hidden />
          </span>
          <span>{body}</span>
        </p>
        <div className="flex shrink-0 flex-wrap gap-2">{children}</div>
      </aside>
    );
  }

  if (variant === "mid") {
    return (
      <aside
        aria-label={title || "Start free trial"}
        className={`relative overflow-hidden rounded-2xl border border-sky-400/25 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950 p-5 shadow-[0_24px_60px_-36px_rgba(56,189,248,0.55)] sm:p-7 ${className}`}
      >
        <div aria-hidden className="pointer-events-none absolute -left-10 -top-12 h-36 w-36 rounded-full bg-sky-400/10 blur-2xl" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
          <div className="max-w-xl">
            {kicker ? (
              <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-sky-300">
                <Crown size={13} aria-hidden />
                {kicker}
              </p>
            ) : null}
            {title ? (
              <h2 className="mt-2 font-display text-lg font-bold tracking-tight text-white sm:text-xl">{title}</h2>
            ) : null}
            {body ? <p className="mt-2 text-sm leading-relaxed text-slate-300">{body}</p> : null}
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">{children}</div>
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label={title || "Start free trial"}
      className={`relative overflow-hidden rounded-3xl border border-brand-amber/35 bg-slate-900/75 p-6 shadow-[0_30px_80px_-42px_rgba(245,158,11,0.7)] sm:p-8 ${className}`}
    >
      <div aria-hidden className="pointer-events-none absolute -right-6 -top-8 text-brand-amber/15">
        <Crown size={128} strokeWidth={1} />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-16 left-8 h-32 w-32 rounded-full bg-brand-amber/10 blur-3xl" />
      <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          {title ? (
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-white sm:text-2xl">
              <Sparkles size={18} className="shrink-0 text-brand-amber" aria-hidden />
              {title}
            </h2>
          ) : null}
          {body ? <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-[15px]">{body}</p> : null}
        </div>
        <div className="flex flex-wrap gap-2">{children}</div>
      </div>
    </aside>
  );
}
