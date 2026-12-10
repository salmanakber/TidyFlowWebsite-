"use client";

import React from "react";

type Partner = {
  id: string;
  name: string;
  blurb: string;
  accent: string;
  icon: React.ReactNode;
};

function SheetsIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden>
      <rect width="40" height="40" rx="10" fill="#0F9D58" />
      <rect x="9" y="8" width="22" height="24" rx="2" fill="#fff" />
      <path fill="#0F9D58" d="M12 14h16v2H12zm0 5h16v2H12zm0 5h10v2H12z" opacity=".85" />
      <rect x="22" y="22" width="6" height="6" rx="1" fill="#0F9D58" />
    </svg>
  );
}

function QuickBooksIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden>
      <rect width="40" height="40" rx="10" fill="#2CA01C" />
      <text x="20" y="26" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fff" fontFamily="system-ui,sans-serif">
        qb
      </text>
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden>
      <rect width="40" height="40" rx="10" fill="#4285F4" />
      <rect x="8" y="10" width="24" height="22" rx="3" fill="#fff" />
      <rect x="8" y="10" width="24" height="7" fill="#EA4335" />
      <circle cx="15" cy="26" r="2" fill="#4285F4" />
      <circle cx="20" cy="26" r="2" fill="#34A853" />
      <circle cx="25" cy="26" r="2" fill="#FBBC05" />
    </svg>
  );
}

function XeroIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden>
      <rect width="40" height="40" rx="10" fill="#13B5EA" />
      <path
        fill="#fff"
        d="M12.5 12.5 20 20l-7.5 7.5h4.2L22.1 22l5.4 5.5h4.2L24.2 20l7.5-7.5h-4.2L22.1 18l-5.4-5.5h-4.2z"
      />
    </svg>
  );
}

function MapsIcon() {
  return (
    <svg viewBox="0 0 40 40" className="w-9 h-9" aria-hidden>
      <rect width="40" height="40" rx="10" fill="#34A853" />
      <path
        fill="#fff"
        d="M20 8c-5 0-9 3.9-9 9.2 0 6.9 9 14.8 9 14.8s9-7.9 9-14.8C29 11.9 25 8 20 8zm0 12.4a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4z"
      />
    </svg>
  );
}

const PARTNERS: Partner[] = [
  {
    id: "sheets",
    name: "Google Sheets",
    blurb: "Two-way sync for properties, tasks, assignees, and status — keep your master spreadsheet as the source of truth.",
    accent: "border-emerald-500/25 hover:border-emerald-400/50",
    icon: <SheetsIcon />,
  },
  {
    id: "qbo",
    name: "QuickBooks Online",
    blurb: "Push client invoices with customers, line items, and totals — single or bulk sync from completed jobs.",
    accent: "border-green-500/25 hover:border-green-400/50",
    icon: <QuickBooksIcon />,
  },
  {
    id: "gcal",
    name: "Google Calendar",
    blurb: "Scheduled cleaning jobs sync to your primary Google Calendar — create, update, and clear events as jobs change.",
    accent: "border-blue-500/25 hover:border-blue-400/50",
    icon: <CalendarIcon />,
  },
  {
    id: "xero",
    name: "Xero",
    blurb: "Send TidyFlow client invoices to your Xero organisation as ACCREC invoices with line items, tax, and due dates.",
    accent: "border-sky-500/25 hover:border-sky-400/50",
    icon: <XeroIcon />,
  },
  {
    id: "maps",
    name: "Google Maps",
    blurb: "Property pins, geofenced clock-in proof, routing context, and country-scoped address autocomplete.",
    accent: "border-lime-500/25 hover:border-lime-400/50",
    icon: <MapsIcon />,
  },
];

export default function IntegrationPartners({
  dense = false,
}: {
  dense?: boolean;
}) {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${dense ? "gap-3" : "lg:grid-cols-3 gap-4"}`}>
      {PARTNERS.map((p) => (
        <article
          key={p.id}
          className={`group rounded-2xl border bg-slate-900/30 backdrop-blur-sm p-4 sm:p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-24px_rgba(245,158,11,0.45)] ${p.accent}`}
        >
          <div className="flex items-start gap-3">
            <div className="shrink-0 rounded-xl shadow-md ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
              {p.icon}
            </div>
            <div className="min-w-0 space-y-1.5">
              <h3 className={`font-display font-bold text-white ${dense ? "text-sm" : "text-base"}`}>
                {p.name}
              </h3>
              <p className={`text-slate-400 leading-relaxed ${dense ? "text-[11px]" : "text-xs sm:text-[13px]"}`}>
                {p.blurb}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
