"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownToLine, Check, Clock3, MonitorSmartphone, Shield } from "lucide-react";
import AppStoreButtons from "./AppStoreButtons";
import { useSite } from "../context/SiteContext";
import { DESKTOP_DOWNLOADS, DESKTOP_VERSION } from "../config/desktopDownloads";
import { usePrefersReducedMotion } from "../hooks/useInViewOnce";

function AppleGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42.14-.61.32M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .05-2.2.68-2.92 1.5-.63.73-1.18 1.87-1.03 2.98 1.12.09 2.26-.56 2.96-1.42z" />
    </svg>
  );
}

function WindowsGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3 5.5 10.5 4.4v7.1H3V5.5zm0 13 7.5 1.1v-7.2H3v6.1zM11.7 4.2 21 2.8v8.7h-9.3V4.2zm0 16.9L21 21.7v-8.8h-9.3v8.2z" />
    </svg>
  );
}

const HIGHLIGHTS = [
  "Office dashboard for schedules, QC, and payroll",
  "Same account as the field apps — one operations stack",
  "Secure installers · update when a new build ships",
];

export default function DownloadPage() {
  const { language } = useSite();
  const reducedMotion = usePrefersReducedMotion();
  const mac = DESKTOP_DOWNLOADS.mac;
  const windows = DESKTOP_DOWNLOADS.windows;

  const fade = (delay = 0) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <div className="relative overflow-hidden">
      {/* Atmosphere */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,163,15,0.12),transparent_48%),radial-gradient(ellipse_at_80%_20%,rgba(56,189,248,0.08),transparent_40%),linear-gradient(180deg,rgb(2,6,23)_0%,rgb(15,23,42)_42%,rgb(2,6,23)_100%)]" />
        <div className="absolute left-1/2 top-[-12%] h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-brand-amber/[0.07] blur-[110px]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pb-28 sm:pt-14 lg:px-8">
        {/* Hero */}
        <section className="relative mx-auto max-w-3xl text-center" aria-labelledby="download-hero">
          <motion.p
            {...fade(0)}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-amber/25 bg-brand-amber/10 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand-amber"
          >
            <MonitorSmartphone className="h-3.5 w-3.5" aria-hidden />
            Desktop &amp; mobile
          </motion.p>

          <motion.p
            {...fade(0.05)}
            className="font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            TidyFlow
          </motion.p>

          <motion.h1
            id="download-hero"
            {...fade(0.1)}
            className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-100 sm:text-3xl lg:text-[2.15rem] lg:leading-tight"
          >
            Download the ops desk your field team already runs on
          </motion.h1>

          <motion.p
            {...fade(0.15)}
            className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Install the desktop app for office workflows — then grab iOS or Android for the floor.
            One account. Zero spreadsheet chaos.
          </motion.p>

          <motion.div
            {...fade(0.2)}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            {mac.available ? (
              <a
                href={mac.href}
                download={mac.filename}
                className="btn-primary inline-flex items-center gap-2 px-6 py-3.5 text-sm"
              >
                <AppleGlyph className="h-4 w-4" />
                Download for Mac
                <ArrowDownToLine className="h-4 w-4 opacity-80" aria-hidden />
              </a>
            ) : null}
            <a
              href="#desktop"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white"
            >
              All platforms
            </a>
          </motion.div>

          <motion.p
            {...fade(0.25)}
            className="mt-4 text-xs text-slate-500"
          >
            Version {DESKTOP_VERSION}
            {mac.sizeLabel ? ` · Mac ${mac.sizeLabel}` : ""}
            {windows.available ? "" : " · Windows coming soon"}
          </motion.p>
        </section>

        {/* Desktop platforms */}
        <section id="desktop" className="mt-16 scroll-mt-24 sm:mt-20" aria-labelledby="desktop-heading">
          <motion.div {...fade(0.28)} className="mb-8 text-center sm:mb-10">
            <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-amber/80">
              Desktop
            </p>
            <h2
              id="desktop-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Choose your office machine
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            {/* macOS */}
            <motion.article
              {...fade(0.32)}
              className="group relative overflow-hidden rounded-[1.35rem] border border-slate-700/80 bg-slate-950/80 p-6 sm:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-brand-amber/15 blur-3xl transition-opacity group-hover:opacity-100"
              />
              <div className="relative flex items-start justify-between gap-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-300 text-slate-950 shadow-[0_12px_40px_-18px_rgba(255,255,255,0.45)]">
                  <AppleGlyph className="h-7 w-7" />
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  Available
                </span>
              </div>
              <h3 className="relative mt-6 font-display text-xl font-bold text-white sm:text-2xl">
                {mac.label}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-slate-400">
                Native installer for the office dashboard — schedules, quality, and payroll without
                the browser tab maze.
              </p>
              <p className="relative mt-4 text-xs text-slate-500">{mac.requirements}</p>
              {mac.available ? (
                <a
                  href={mac.href}
                  download={mac.filename}
                  className="btn-primary relative mt-7 inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 text-sm sm:w-auto"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden />
                  Download .dmg
                  {mac.sizeLabel ? (
                    <span className="text-white/70">· {mac.sizeLabel}</span>
                  ) : null}
                </a>
              ) : null}
            </motion.article>

            {/* Windows */}
            <motion.article
              {...fade(0.38)}
              className="group relative overflow-hidden rounded-[1.35rem] border border-slate-800 bg-slate-950/50 p-6 sm:p-8"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-8 -top-10 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl"
              />
              <div className="relative flex items-start justify-between gap-4">
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400/20 to-slate-800 text-sky-200 ring-1 ring-sky-400/25">
                  <WindowsGlyph className="h-7 w-7" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-600/60 bg-slate-900/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                  <Clock3 className="h-3 w-3" aria-hidden />
                  Coming soon
                </span>
              </div>
              <h3 className="relative mt-6 font-display text-xl font-bold text-white sm:text-2xl">
                {windows.label}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-slate-400">
                Windows installer is on the way. This page unlocks the download the moment the
                build ships — same account, same workflows.
              </p>
              <p className="relative mt-4 text-xs text-slate-500">{windows.requirements}</p>
              {windows.available ? (
                <a
                  href={windows.href}
                  download={windows.filename}
                  className="btn-primary relative mt-7 inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 text-sm sm:w-auto"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden />
                  Download .exe
                  {windows.sizeLabel ? (
                    <span className="text-white/70">· {windows.sizeLabel}</span>
                  ) : null}
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="relative mt-7 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-5 py-3.5 text-sm font-semibold text-slate-500 sm:w-auto"
                >
                  Windows build uploading soon
                </button>
              )}
            </motion.article>
          </div>
        </section>

        {/* Highlights */}
        <motion.ul
          {...fade(0.42)}
          className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-3 sm:gap-5"
        >
          {HIGHLIGHTS.map((item) => (
            <li key={item} className="flex items-start gap-3 text-left sm:flex-col sm:items-center sm:text-center">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-amber/15 text-brand-amber">
                <Check className="h-4 w-4" strokeWidth={2.25} aria-hidden />
              </span>
              <p className="text-sm leading-snug text-slate-300">{item}</p>
            </li>
          ))}
        </motion.ul>

        {/* Mobile */}
        <section
          id="mobile"
          className="relative mt-16 overflow-hidden rounded-[1.5rem] border border-slate-800 bg-gradient-to-br from-slate-900/90 via-slate-950 to-slate-950 p-7 sm:mt-20 sm:p-10"
          aria-labelledby="mobile-heading"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-brand-amber/10 blur-3xl"
          />
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-brand-amber/80">
                Field apps
              </p>
              <h2
                id="mobile-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                iPhone &amp; Android for the crew
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
                Jobs, GPS clocks, checklists, and offline sync — the same stack your desk uses,
                built for night shifts and multi-site days.
              </p>
            </div>
            <div className="lg:col-span-6 lg:justify-self-end">
              <AppStoreButtons language={language} showNote size="md" />
            </div>
          </div>
        </section>

        {/* Quiet trust footer line */}
        <motion.div
          {...fade(0.48)}
          className="mt-12 flex flex-col items-center justify-center gap-3 text-center sm:mt-14 sm:flex-row sm:gap-6"
        >
          <p className="inline-flex items-center gap-2 text-xs text-slate-500">
            <Shield className="h-3.5 w-3.5 text-brand-amber/80" aria-hidden />
            Official builds · grab updates from this page when new versions ship
          </p>
          <Link
            href="/documentation"
            className="text-xs font-semibold text-slate-400 transition-colors hover:text-brand-amber"
          >
            Setup docs →
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
