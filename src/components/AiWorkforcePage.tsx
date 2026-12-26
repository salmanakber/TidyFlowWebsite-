"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  BarChart3,
  CalendarDays,
  Check,
  CreditCard,
  Eye,
  Layers,
  Lock,
  MessageSquare,
  Mic,
  Phone,
  Settings,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import { MarketingShell } from "./MarketingSite";
import CtaTrustStrip from "./CtaTrustStrip";
import { SUBSCRIBE_BASE_URL } from "../config/appLinks";
import { INTERNAL_LINK_CLASS, LINKS } from "../lib/internalLinks";
import { usePrefersReducedMotion } from "../hooks/useInViewOnce";

type PermState = "off" | "ask" | "auto";
type CallState = "listening" | "thinking" | "speaking";

const ROLES = [
  {
    icon: CalendarDays,
    name: "Job manager",
    scope: "Jobs & assignment",
    badge: "Scheduling",
    purpose: "Keeps track of scheduled work, open slots, and cleaner assignments across your calendar.",
    prompts: [
      "Which jobs for tomorrow still need a cleaner assigned?",
      "Who has availability to cover the afternoon commercial clean?",
    ],
  },
  {
    icon: Layers,
    name: "Operations",
    scope: "Daily execution",
    badge: "Live ops",
    purpose: "Monitors jobs, cleaners, site issues, supplies, customers, and live bookings in one view.",
    prompts: [
      "Give me a rundown of open issues and low supplies from today’s shifts.",
      "Are any live bookings conflicting with current cleaner routes?",
    ],
  },
  {
    icon: BarChart3,
    name: "Company insight",
    scope: "Reporting & visibility",
    badge: "Read-only",
    purpose: "Provides a read-only view across jobs, customers, bookings, revenue, and operational issues.",
    prompts: [
      "Which recurring accounts logged the most issue reports this month?",
      "How do completed bookings compare to cancelled bookings recently?",
    ],
  },
  {
    icon: CreditCard,
    name: "Finance & billing",
    scope: "Invoices & revenue",
    badge: "Owner review",
    purpose: "Tracks invoices, recorded revenue, and customers with completed work ready to bill.",
    prompts: [
      "Which completed jobs are ready to bill today?",
      "Show me overdue customer invoices and how long each has been pending.",
    ],
  },
  {
    icon: MessageSquare,
    name: "Customer care",
    scope: "Service quality",
    badge: "Accounts",
    purpose: "Watches customers, live bookings, service complaints, and completed jobs missing photos.",
    prompts: [
      "Did any completed jobs today finish without required after-photos?",
      "Summarize the customer complaints logged this week and their status.",
    ],
  },
  {
    icon: Users,
    name: "Hiring & HR",
    scope: "Shift attendance",
    badge: "Team status",
    purpose: "Keeps live visibility on who is on shift, who is running late, and who is free to cover.",
    prompts: [
      "Who is currently on shift, and has anyone missed their clock-in window?",
      "Which cleaners are free tomorrow morning if we accept an extra booking?",
    ],
  },
  {
    icon: Settings,
    name: "Custom role",
    scope: "Tailored to your operation",
    badge: "Owner defined",
    purpose:
      "Choose exactly what the agent can see and what it can do—built around your company’s workflow.",
    prompts: [
      "Check only our weekend commercial accounts for supply requests before Friday.",
      "Prepare a shift readiness summary for our Northside team lead.",
    ],
  },
];

const FAQS = [
  {
    q: "How do Off, Ask, and Auto permissions work?",
    a: "Every action an AI agent can perform is set to one of three states: Off (the agent cannot do that action), Ask (the agent prepares the work and waits for your approval), or Auto (the agent can carry out that action within the permission you granted). You can change these settings at any time.",
  },
  {
    q: "Which actions always stay with the owner?",
    a: "High-risk financial and destructive actions always remain with the owner. Agents can never be set to Auto for sending invoices, issuing refunds, managing payroll, changing pricing, or deleting records.",
  },
  {
    q: "How do standup meetings and live voice calls work?",
    a: "In a single-agent call, you speak directly with one agent and the screen shows when the agent is listening, thinking, and speaking. In the standup-style meeting room, you speak to your team of agents together—each answers from its role, with live captions and a spoken briefing.",
  },
  {
    q: "What happens when agents work in the background while I am away?",
    a: "Background agents monitor only assigned areas and act only on tasks permitted under Auto. Everything requiring sign-off goes to your Approvals or Needs-You queue, logged alongside your Daily Briefing and Activity History. You can pause or limit any agent anytime.",
  },
  {
    q: "Can agents see another company’s data or guess missing numbers?",
    a: "No. Company data stays inside your company account—one company cannot see another company’s records. Agents work from your real operational data and tell you clearly when they need approval or information instead of guessing or pretending work is done.",
  },
  {
    q: "Who can use AI Workforce, and does it replace cleaners or managers?",
    a: "AI Workforce is included for Standard and Premium companies on TidyFlow, built for cleaning company owners and operations managers. Agents assist with coordination and status checks—they do not replace your cleaners or managers.",
  },
];

const MATRIX_DEFAULTS: { action: string; sub: string; state: PermState }[] = [
  { action: "Flag missing after-photos", sub: "Customer care · Quality check", state: "auto" },
  { action: "Suggest cleaner assignment", sub: "Job manager · Scheduling", state: "ask" },
  { action: "Log low-supply site note", sub: "Operations · Supplies", state: "auto" },
  { action: "Prepare ready-to-bill summary", sub: "Finance & billing · Draft review", state: "ask" },
];

const SHOWCASE_AGENTS = [
  { initials: "MO", name: "Maya", role: "Operations", perm: "auto" as PermState, line: "All morning teams clocked in. One low-supply note at Harbor Office, and two afternoon jobs need your assignment approval." },
  { initials: "LJ", name: "Liam", role: "Job manager", perm: "ask" as PermState, line: "Two commercial cleans tomorrow still have open slots. I can suggest available cleaners for your approval." },
  { initials: "CF", name: "Claire", role: "Finance", perm: "ask" as PermState, line: "Yesterday’s completed jobs are ready to bill. Invoice send stays with you." },
];

function AgentShowcase() {
  const reducedMotion = usePrefersReducedMotion();
  const [speaker, setSpeaker] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (reducedMotion) {
      setTyped(SHOWCASE_AGENTS[0].line);
      return;
    }
    const id = window.setInterval(() => {
      setSpeaker((n) => (n + 1) % SHOWCASE_AGENTS.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  useEffect(() => {
    const full = SHOWCASE_AGENTS[speaker].line;
    if (reducedMotion) {
      setTyped(full);
      return;
    }
    setTyped("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTyped(full.slice(0, i));
      if (i >= full.length) window.clearInterval(id);
    }, 18);
    return () => window.clearInterval(id);
  }, [speaker, reducedMotion]);

  const active = SHOWCASE_AGENTS[speaker];

  return (
    <motion.div
      className="relative"
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-4 rounded-[1.75rem] bg-[radial-gradient(ellipse_at_center,rgba(245,163,15,0.16),transparent_65%)] blur-2xl"
      />
      <div
        aria-hidden
        className={`pointer-events-none absolute -right-1 -top-3 z-10 hidden rounded-full border border-brand-amber/35 bg-slate-950/90 px-2.5 py-1 text-[10px] font-semibold text-brand-amber shadow-lg sm:inline-flex ${reducedMotion ? "" : "ai-float-chip"}`}
      >
        Off · Ask · Auto
      </div>
      <div
        aria-hidden
        className={`pointer-events-none absolute -left-2 bottom-10 z-10 hidden rounded-full border border-teal-500/30 bg-slate-950/90 px-2.5 py-1 text-[10px] font-semibold text-teal-300 shadow-lg sm:inline-flex ${reducedMotion ? "" : "ai-float-chip-delay"}`}
      >
        Named agents
      </div>
      <div
        className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 shadow-[0_36px_90px_-48px_rgba(0,0,0,0.95)] ring-1 ring-white/10"
        role="region"
        aria-label="AI agent standup preview"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 ai-showcase-grid opacity-40" />
        {!reducedMotion ? <div aria-hidden className="ai-scan-beam pointer-events-none absolute inset-x-0 top-0 h-16" /> : null}
        <div className="relative flex items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/80 px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          </div>
          <p className="truncate text-[11px] text-slate-400">TidyFlow · AI agents live</p>
          <span className="inline-flex items-center gap-1.5 shrink-0 rounded-full border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 text-[10px] font-semibold text-teal-300">
            <span className={`h-1.5 w-1.5 rounded-full bg-teal-400 ${reducedMotion ? "" : "animate-pulse"}`} />
            Live
          </span>
        </div>

        <div className="relative ai-showcase-body">
          <div className="ai-showcase-agents p-3 sm:p-4 space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">Hired agents</p>
            {SHOWCASE_AGENTS.map((agent, i) => (
              <div
                key={agent.name}
                className={`flex items-center gap-2.5 rounded-xl border px-2.5 py-2 transition-colors ${
                  i === speaker
                    ? "border-brand-amber/40 bg-brand-amber/10"
                    : "border-slate-800 bg-slate-900/50"
                }`}
              >
                <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-[11px] font-bold text-white">
                  {agent.initials}
                  {i === speaker && !reducedMotion ? (
                    <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.9)]" />
                  ) : null}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-white truncate">{agent.name}</p>
                  <p className="text-[10px] text-slate-500 truncate">{agent.role}</p>
                </div>
                <PermBadge state={agent.perm} />
              </div>
            ))}
          </div>

          <div className="p-3 sm:p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-white">Morning standup</p>
              <span className="text-[10px] font-semibold text-teal-300">Spoken briefing</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {SHOWCASE_AGENTS.map((agent, i) => (
                <div
                  key={agent.name}
                  className={`rounded-xl border px-2 py-2.5 text-center transition-all ${
                    i === speaker
                      ? "border-teal-500/40 bg-teal-500/10 scale-[1.02]"
                      : "border-slate-800 bg-slate-900/40"
                  }`}
                >
                  <p className="text-xs font-semibold text-white">{agent.name}</p>
                  <p className="mt-0.5 text-[10px] text-slate-400">{i === speaker ? "Speaking" : "Listening"}</p>
                </div>
              ))}
            </div>
            <div className="flex items-end justify-center gap-1 h-8" aria-hidden>
              {[10, 18, 12, 22, 14, 20, 11, 16, 9].map((h, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full bg-teal-400/85 ${reducedMotion ? "" : "ai-wave-bar"}`}
                  style={{
                    height: h,
                    animationDelay: `${i * 0.08}s`,
                    opacity: 0.45 + (i % 3) * 0.18,
                  }}
                />
              ))}
            </div>
            <p className="min-h-[5.75rem] sm:min-h-[4.75rem] rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-xs leading-relaxed text-slate-300">
              <strong className="text-teal-300">
                {active.name} ({active.role}):
              </strong>{" "}
              “{typed}
              {!reducedMotion && typed.length < active.line.length ? (
                <span className="ml-0.5 inline-block h-3 w-px animate-pulse bg-brand-amber align-middle" />
              ) : (
                "”"
              )}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function PermBadge({ state }: { state: PermState }) {
  const styles = {
    off: "bg-slate-800 text-slate-300 border-slate-700",
    ask: "bg-brand-amber/15 text-brand-amber border-brand-amber/30",
    auto: "bg-teal-500/15 text-teal-300 border-teal-500/30",
  };
  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${styles[state]}`}>
      {state}
    </span>
  );
}

export default function AiWorkforcePage() {
  const [matrix, setMatrix] = useState(MATRIX_DEFAULTS.map((r) => r.state));
  const [mode, setMode] = useState<"chat" | "call" | "meeting">("chat");
  const [callState, setCallState] = useState<CallState>("listening");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const callCopy: Record<CallState, string> = {
    listening: "Listening to you...",
    thinking: "Checking live schedules...",
    speaking: "Speaking response...",
  };

  return (
    <MarketingShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      <article className="text-left">
        {/* Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-5">
              <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-amber/25 bg-brand-amber/10 text-brand-amber text-xs font-semibold">
                <Sparkles size={12} aria-hidden />
                AI workforce for cleaning companies
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12]">
                Hire an AI operations team for your cleaning company
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Give named AI agents clear roles in TidyFlow. Chat in text, jump on a live voice
                call, or run a morning standup—while you control every action with Off, Ask, and Auto permissions.
                Built on the same{" "}
                <Link href={LINKS.cleaningCompanySoftware.href} title={LINKS.cleaningCompanySoftware.title} className={INTERNAL_LINK_CLASS}>
                  {LINKS.cleaningCompanySoftware.anchor}
                </Link>{" "}
                your office and field team already use.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={SUBSCRIBE_BASE_URL} className="btn-primary px-6 py-3.5 text-sm">
                  Start free trial
                  <ArrowRight size={15} />
                </a>
                <a
                  href="#modes"
                  className="px-6 py-3.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition-all"
                >
                  See how AI Workforce works
                </a>
              </div>
              <p className="text-xs text-slate-500">
                Included for <span className="font-semibold text-slate-300">Standard</span> and{" "}
                <span className="font-semibold text-slate-300">Premium</span> companies ·{" "}
                <Link href={LINKS.pricing.href} title={LINKS.pricing.title} className={INTERNAL_LINK_CLASS}>
                  Compare plans
                </Link>
              </p>
            </div>

            <div className="lg:col-span-6">
              <AgentShowcase />
            </div>
          </div>
        </section>

        {/* Problem */}
        <section className="border-y border-slate-800/80 bg-slate-900/30 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Why operations stall</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Too many tabs. Too much follow-up waiting on you.
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Running a cleaning business means checking late jobs, unassigned work, staff status, bookings,
                complaints, supplies, and unpaid invoices across separate screens—and routine follow-up stalls whenever
                you step away.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  title: "Scattered across too many screens",
                  body: "Schedules, shift check-ins, site issues, supply requests, and billing live in different views—forcing you to piece the day together manually.",
                },
                {
                  title: "Routine checks steal your focus",
                  body: "You spend hours checking who is late, which jobs need cleaners, and which sites are missing photos instead of winning contracts and supporting your team.",
                },
                {
                  title: "Follow-up waits on your availability",
                  body: "When you are driving between client walkthroughs or away from your desk, booking updates and operational triage sit untouched until you log back in.",
                },
              ].map((card) => (
                <article key={card.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
                  <h3 className="font-display font-bold text-lg text-white">{card.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{card.body}</p>
                </article>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {["Late jobs", "Unassigned work", "Staff status", "Live bookings", "Complaints", "Low supplies", "Unpaid invoices"].map(
                (pill) => (
                  <span key={pill} className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300">
                    {pill}
                  </span>
                )
              )}
              <span className="text-slate-500 px-1" aria-hidden>
                →
              </span>
              <span className="rounded-xl border border-brand-amber/30 bg-brand-amber/10 px-4 py-2 text-sm font-semibold text-white">
                One TidyFlow AI Workforce
              </span>
            </div>
          </div>
        </section>

        {/* Roles */}
        <section id="team" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8 scroll-mt-28">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Built-in roles</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Seven operational agents, hired into your team
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Give each agent a name, a voice, and a clear scope. Every agent works from your company’s real operational
              data—never guessing numbers. Pair this with{" "}
              <Link href={LINKS.cleaningSchedulingSoftware.href} title={LINKS.cleaningSchedulingSoftware.title} className={INTERNAL_LINK_CLASS}>
                {LINKS.cleaningSchedulingSoftware.anchor}
              </Link>{" "}
              and{" "}
              <Link href={LINKS.cleaningTeamChat.href} title={LINKS.cleaningTeamChat.title} className={INTERNAL_LINK_CLASS}>
                {LINKS.cleaningTeamChat.anchor}
              </Link>
              .
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {ROLES.map((role) => {
              const Icon = role.icon;
              return (
                <article key={role.name} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 hover:border-brand-amber/25 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-amber/10 text-brand-amber">
                        <Icon size={18} aria-hidden />
                      </span>
                      <div>
                        <h3 className="font-display font-bold text-base text-white">{role.name}</h3>
                        <p className="text-[11px] text-slate-500">{role.scope}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                      {role.badge}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">{role.purpose}</p>
                  <div className="mt-3 space-y-2">
                    {role.prompts.map((prompt) => (
                      <p key={prompt} className="rounded-xl bg-slate-950/80 px-3 py-2 text-xs italic text-slate-300">
                        “{prompt}”
                      </p>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Control */}
        <section id="control" className="border-y border-slate-800/80 bg-slate-900/30 py-16 sm:py-20 scroll-mt-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Owner governance</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                You set the boundaries before an agent takes a step
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                Every permission inside a role can be set to Off, Ask, or Auto. Agents act only for your company
                and only inside the limits you approve.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-3">
                {[
                  { state: "off" as PermState, title: "Blocked completely", body: "The agent cannot view or perform that action." },
                  { state: "ask" as PermState, title: "Approval required", body: "The agent prepares the work and waits in Approvals until you sign off." },
                  { state: "auto" as PermState, title: "Allowed within role scope", body: "The agent carries out the task inside the exact permission you granted." },
                ].map((item) => (
                  <div key={item.state} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                    <div className="flex items-center gap-2">
                      <PermBadge state={item.state} />
                      <p className="text-sm font-semibold text-white">{item.title}</p>
                    </div>
                    <p className="mt-2 text-sm text-slate-400">{item.body}</p>
                  </div>
                ))}
                <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5">
                  <h3 className="flex items-center gap-2 font-display font-bold text-base text-white">
                    <Lock size={16} className="text-rose-300" aria-hidden />
                    High-risk actions always stay with the owner
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                    {[
                      "Sending invoices to customers",
                      "Issuing refunds",
                      "Running or editing payroll",
                      "Changing service pricing",
                      "Deleting company records",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check size={14} className="mt-0.5 shrink-0 text-brand-amber" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-slate-950 p-5 sm:p-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display font-bold text-white">Permission matrix</p>
                    <p className="text-xs text-slate-500">Try switching Off / Ask / Auto</p>
                  </div>
                  <span className="rounded-full border border-teal-500/30 bg-teal-500/10 px-2 py-0.5 text-[10px] font-semibold text-teal-300">
                    Company scoped
                  </span>
                </div>
                <div className="space-y-3">
                  {MATRIX_DEFAULTS.map((row, i) => (
                    <div key={row.action} className="flex flex-col gap-2 rounded-xl border border-slate-800 bg-slate-900/40 px-3 py-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">{row.action}</p>
                        <p className="text-[11px] text-slate-500">{row.sub}</p>
                      </div>
                      <div className="inline-flex rounded-lg border border-slate-700 p-0.5" role="group" aria-label={`${row.action} permission`}>
                        {(["off", "ask", "auto"] as PermState[]).map((state) => (
                          <button
                            key={state}
                            type="button"
                            onClick={() =>
                              setMatrix((prev) => prev.map((v, idx) => (idx === i ? state : v)))
                            }
                            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide transition-colors ${
                              matrix[i] === state
                                ? state === "auto"
                                  ? "bg-teal-500/20 text-teal-200"
                                  : state === "ask"
                                    ? "bg-brand-amber/20 text-brand-amber"
                                    : "bg-slate-700 text-white"
                                : "text-slate-500 hover:text-slate-200"
                            }`}
                          >
                            {state}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  {[
                    { action: "Send invoices & issue refunds", sub: "Protected financial control" },
                    { action: "Payroll, pricing changes & deleting records", sub: "Protected owner control" },
                  ].map((row) => (
                    <div key={row.action} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/40 px-3 py-3">
                      <div>
                        <p className="text-sm font-semibold text-white">{row.action}</p>
                        <p className="text-[11px] text-slate-500">{row.sub}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-rose-200">
                        <Lock size={10} aria-hidden />
                        Owner only
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Modes */}
        <section id="modes" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8 scroll-mt-28">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Built for how you work</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Text when you want detail. Speak when you are moving.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Talk to your AI team inside TidyFlow the same way you work with office colleagues—in chat, on a one-on-one
              live call, or together in a standup meeting room.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Interaction mode">
            {(
              [
                { id: "chat" as const, label: "1. Chat" },
                { id: "call" as const, label: "2. Live single-agent call" },
                { id: "meeting" as const, label: "3. Standup meeting room" },
              ]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mode === tab.id}
                onClick={() => setMode(tab.id)}
                className={`rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                  mode === tab.id
                    ? "border-brand-amber/30 bg-brand-amber text-slate-950"
                    : "border-slate-800 bg-slate-900/40 text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <article className={`rounded-2xl border p-5 transition-colors ${mode === "chat" ? "border-brand-amber/40 bg-brand-amber/5" : "border-slate-800 bg-slate-900/40"}`}>
              <MessageSquare className="text-brand-amber" size={18} aria-hidden />
              <h3 className="mt-3 font-display font-bold text-lg text-white">Chat for everyday questions</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Message any agent for status checks, schedule gaps, or customer updates pulled straight from live records.
              </p>
              <div className="mt-4 space-y-2">
                <p className="ml-8 rounded-2xl rounded-br-md bg-slate-800 px-3 py-2 text-xs text-slate-200">
                  Any jobs today missing after-photos?
                </p>
                <p className="mr-8 rounded-2xl rounded-bl-md border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-300">
                  <strong className="text-teal-300">Customer Care:</strong> One completed job is missing after-photos.
                  Flagged in Needs-You for follow-up.
                </p>
              </div>
            </article>
            <article className={`rounded-2xl border p-5 transition-colors ${mode === "call" ? "border-brand-amber/40 bg-brand-amber/5" : "border-slate-800 bg-slate-900/40"}`}>
              <Phone className="text-brand-amber" size={18} aria-hidden />
              <h3 className="mt-3 font-display font-bold text-lg text-white">Live call with one agent</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Call one agent hands-free between sites. The screen clearly shows listening, thinking, and speaking.
              </p>
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950 p-4 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-amber/15 text-sm font-bold text-brand-amber">
                  LJ
                </div>
                <p className="mt-2 text-sm font-semibold text-white">Liam · Job Manager</p>
                <p className="text-xs text-teal-300">{callCopy[callState]}</p>
                <div className="mt-3 flex justify-center gap-1.5">
                  {(["listening", "thinking", "speaking"] as CallState[]).map((state) => (
                    <button
                      key={state}
                      type="button"
                      onClick={() => setCallState(state)}
                      className={`rounded-md px-2 py-1 text-[10px] font-semibold uppercase ${
                        callState === state ? "bg-teal-500/20 text-teal-200" : "text-slate-500 hover:text-slate-200"
                      }`}
                    >
                      {state}
                    </button>
                  ))}
                </div>
              </div>
            </article>
            <article className={`rounded-2xl border p-5 transition-colors ${mode === "meeting" ? "border-brand-amber/40 bg-brand-amber/5" : "border-slate-800 bg-slate-900/40"}`}>
              <Mic className="text-brand-amber" size={18} aria-hidden />
              <h3 className="mt-3 font-display font-bold text-lg text-white">Meeting room with captions</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                Speak to your AI team together. Agents respond in turn like colleagues with live captions and a spoken briefing.
              </p>
              <div className="mt-4 space-y-2 rounded-xl border border-slate-800 bg-slate-950 p-3">
                <p className="text-xs text-slate-300">
                  <strong className="text-teal-300">Hiring &amp; HR:</strong> “All morning cleaners are on shift except one late check-in.”
                </p>
                <p className="text-xs text-slate-300">
                  <strong className="text-brand-amber">Finance &amp; Billing:</strong> “Completed jobs from yesterday are ready for your invoice review.”
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Background coverage */}
        <section className="border-y border-slate-800/80 bg-slate-900/30 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Quiet background coverage</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Routine monitoring keeps moving—without overstepping
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                While you are away, background agents monitor only assigned areas and act only within Auto permissions.
                Everything needing your judgment waits cleanly for you.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { title: "Daily briefing", body: "One clear summary of today’s jobs, shift coverage, open issues, and billing readiness." },
                { title: "Needs-you queue", body: "Late arrivals, customer complaints, and operational blockers prioritized in one list." },
                { title: "Approvals", body: "Review proposed work from Ask-level permissions and approve or decline in seconds." },
                { title: "Activity history", body: "A full record of what each background agent checked, prepared, or updated while you were away." },
              ].map((card) => (
                <article key={card.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                  <h3 className="font-display font-bold text-base text-white">{card.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Example day */}
        <section id="example-day" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-8 scroll-mt-28">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">In practice</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              What a normal day looks like with your AI operations team
            </h2>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
              Realistic support grounded in your company’s live records—while you stay in charge of staff, customers, and
              billing. Quality issues still flow into{" "}
              <Link href={LINKS.cleaningInspectionSoftware.href} title={LINKS.cleaningInspectionSoftware.title} className={INTERNAL_LINK_CLASS}>
                {LINKS.cleaningInspectionSoftware.anchor}
              </Link>
              .
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { time: "07:15 AM", badge: "Briefing", title: "Morning briefing", body: "You open TidyFlow or listen to a spoken briefing in the meeting room. Operations summarizes today’s schedule, flags unassigned afternoon work, and highlights a low-supply note from last night." },
              { time: "07:20 AM", badge: "Ask", title: "Unassigned jobs", body: "You ask Job Manager who has open route capacity near the unassigned addresses. It checks real cleaner schedules and places suggested matches in your Approvals queue." },
              { time: "08:10 AM", badge: "Needs you", title: "A late cleaner", body: "Hiring & HR spots a missed morning clock-in and moves it to Needs-You. You start a quick live call with HR to check who is free nearby before contacting the client." },
              { time: "11:30 AM", badge: "Logged", title: "A booking request", body: "A live booking request arrives while you are on-site. Customer Care checks the customer record and schedule fit, leaving a clean summary for you to confirm." },
              { time: "02:00 PM", badge: "Auto", title: "A low supply", body: "A cleaner logs running low on glass cleaner and cloths. Operations records the supply note on the account and adds a restock reminder to your Needs-You queue." },
              { time: "04:45 PM", badge: "Owner only", title: "An invoice ready for review", body: "Finance & Billing identifies completed jobs ready to bill and prepares the draft summary. Sending invoices always stays with you." },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">{item.time}</p>
                  <span className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                    {item.badge}
                  </span>
                </div>
                <h3 className="mt-2 font-display font-bold text-lg text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Trust */}
        <section className="border-y border-slate-800/80 bg-slate-900/30 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Built for accountability</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Control and transparency at every layer
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: Shield, title: "Off, Ask, and Auto controls", body: "Every action is explicitly configured per role, with high-risk financial and deletion actions locked to the owner." },
                { icon: Check, title: "Explicit sign-off before sensitive changes", body: "When an action requires confirmation, agents stop and ask instead of pushing changes through quietly." },
                { icon: Eye, title: "Strict company data isolation", body: "Each agent only sees that company’s records. One company can never view another company’s data." },
                { icon: Settings, title: "Pause or limit agents anytime", body: "Pause any agent, downgrade Auto to Ask, or switch off background monitoring in one click." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="flex gap-4 rounded-2xl border border-slate-800 bg-slate-950/70 p-5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-amber/10 text-brand-amber">
                      <Icon size={18} aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-base text-white">{item.title}</h3>
                      <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">{item.body}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Who it's for + CTA */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Built for real cleaning teams</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Made for the people running the operation—not replacing them
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { title: "Cleaning company owners", body: "Stay on top of schedules, customer care, supplies, and billing readiness without spending every evening clicking through admin screens." },
              { title: "Operations managers", body: "Catch late check-ins, missing photos, and unassigned work early—and run morning standups from one room instead of hunting across tabs." },
              { title: "Growing teams", body: "Add reliable operational coverage as job volume increases while keeping every customer, payroll, and pricing decision firmly in leadership’s control." },
            ].map((card) => (
              <article key={card.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                <h3 className="font-display font-bold text-lg text-white">{card.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{card.body}</p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-brand-amber/20 bg-gradient-to-br from-brand-amber/5 to-slate-900/40 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Hire your first AI agent inside TidyFlow
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Standard and Premium companies can name agents, set Off / Ask / Auto, and run standup meetings from the
                same TidyFlow account as{" "}
                <Link href={LINKS.features.href} title={LINKS.features.title} className={INTERNAL_LINK_CLASS}>
                  {LINKS.features.anchor}
                </Link>
                .
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={SUBSCRIBE_BASE_URL} className="btn-primary px-6 py-3.5 text-sm">
                  Start free trial
                  <ArrowRight size={15} />
                </a>
                <Link
                  href="/pricing"
                  className="px-6 py-3.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition-all"
                >
                  View pricing
                </Link>
              </div>
              <CtaTrustStrip />
            </div>
            <div className="lg:col-span-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-3">Related</p>
              <div className="flex flex-wrap gap-2">
                {[
                  LINKS.features,
                  LINKS.cleaningCompanySoftware,
                  LINKS.cleaningSchedulingSoftware,
                  LINKS.commercialCleaningSoftware,
                  LINKS.whatsNewAiSetup,
                  LINKS.mcp,
                  LINKS.pricing,
                ].map((link) => (
                  <Link
                    key={link.href + link.anchor}
                    href={link.href}
                    title={link.title}
                    className="inline-flex rounded-full border border-slate-700/80 bg-slate-950/50 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-brand-amber/40 hover:text-white transition-colors"
                  >
                    {link.anchor}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-6 scroll-mt-28">
          <div className="text-center space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Common questions</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">Frequently asked questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((item, i) => {
              const open = openFaq === i;
              return (
                <div key={item.q} className="rounded-xl border border-slate-800 bg-slate-900/40">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-semibold text-slate-100"
                  >
                    {item.q}
                    <span className={`text-slate-500 text-lg leading-none transition-transform ${open ? "rotate-45" : ""}`}>+</span>
                  </button>
                  {open ? <p className="px-4 pb-4 text-sm text-slate-400 leading-relaxed">{item.a}</p> : null}
                </div>
              );
            })}
          </div>
        </section>
      </article>
    </MarketingShell>
  );
}
