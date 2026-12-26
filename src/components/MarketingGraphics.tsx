"use client";

import React from "react";

export function McpHeroGraphic() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950 shadow-[0_30px_80px_-40px_rgba(245,158,11,0.55)]"
      role="img"
      aria-label="Cleaning company owner asking ChatGPT and Claude about today's TidyFlow jobs, turnovers, and team status"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.18),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.12),transparent_40%)]" />
      <div className="relative grid gap-4 p-4 sm:p-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-brand-amber">TidyFlow today</p>
              <p className="font-display text-lg font-bold text-white">Live operations board</p>
            </div>
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
              18 jobs on track
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ["Turnovers", "7"],
              ["On site", "5"],
              ["Ready to bill", "4"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                <p className="text-[10px] uppercase tracking-wide text-slate-500">{label}</p>
                <p className="mt-1 font-display text-2xl font-bold text-white">{value}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-2">
            {[
              ["Marina Loft · Airbnb turnover", "Crew assigned · 11:30"],
              ["Harbor Suites · Guesty checkout", "Photos pending"],
              ["Oak Residence · same-day turn", "Cleaner en route"],
            ].map(([title, meta]) => (
              <div key={title} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2.5">
                <p className="text-xs font-semibold text-slate-100">{title}</p>
                <p className="text-[11px] text-slate-400">{meta}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">ChatGPT</p>
            <p className="mt-2 rounded-xl bg-slate-800 px-3 py-2 text-xs text-slate-200">
              Which turnovers still need a cleaner before 3pm?
            </p>
            <p className="mt-2 rounded-xl bg-brand-amber/10 px-3 py-2 text-xs text-amber-100">
              Two Airbnb turns are open. Harbor Suites is waiting on photos. I can brief your manager now.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Claude</p>
            <p className="mt-2 rounded-xl bg-slate-800 px-3 py-2 text-xs text-slate-200">
              Give me a morning summary for the cleaning team.
            </p>
            <p className="mt-2 rounded-xl bg-sky-500/10 px-3 py-2 text-xs text-sky-100">
              Five crews are on site, one late arrival, and four completed jobs are ready to invoice.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RentalIntegrationsGraphic() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-950"
      role="img"
      aria-label="Vacation rental turnover calendar connected with Guesty, Airbnb, Gusto, and TidyFlow cleaning jobs"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(13,148,136,0.2),transparent_40%),radial-gradient(circle_at_80%_0%,rgba(245,158,11,0.16),transparent_36%)]" />
      <div className="relative grid gap-4 p-4 lg:grid-cols-12 lg:p-6">
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-[10px] font-mono uppercase tracking-widest text-teal-300">Vacation rental calendar</p>
          <p className="mt-1 font-display text-lg font-bold text-white">This week’s turns</p>
          <div
            className="mt-4 grid gap-1.5 text-center text-[10px] text-slate-400"
            style={{ gridTemplateColumns: "repeat(7, minmax(0, 1fr))" }}
          >
            {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
              <span key={`${d}-${i}`}>{d}</span>
            ))}
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={i}
                className={`rounded-md py-2 ${
                  i === 2 || i === 5 || i === 9
                    ? "bg-brand-amber/20 font-semibold text-amber-200"
                    : i === 6
                      ? "bg-teal-500/20 text-teal-100"
                      : "bg-slate-950/70 text-slate-500"
                }`}
              >
                {i + 8}
              </span>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">Amber days are checkout cleans. Teal is a same-day guest arrival.</p>
        </div>
        <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
          {[
            ["Guesty", "Checkout synced", "Turnover created for 11:00"],
            ["Airbnb", "Next guest 4:00", "Checklist and photos required"],
            ["Gusto", "Hours approved", "Payroll ready for Friday"],
            ["TidyFlow", "Crew confirmed", "GPS proof after the clean"],
          ].map(([name, status, detail]) => (
            <div key={name} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-sm font-bold text-white">{name}</p>
              <p className="mt-1 text-xs font-semibold text-brand-amber">{status}</p>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
