"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CalendarCheck,
  Check,
  MessageSquare,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";
import { MarketingShell } from "./MarketingSite";
import { McpHeroBackdrop, McpHeroVideo } from "./MarketingHeroMedia";
import { SUBSCRIBE_BASE_URL } from "../config/appLinks";
import { INTERNAL_LINK_CLASS, LINKS } from "../lib/internalLinks";

const FAQS = [
  {
    q: "What is TidyFlow MCP?",
    a: "MCP is the connection that lets ChatGPT and Claude work with your TidyFlow company. You ask in everyday language, and the assistant can use live jobs, schedules, and team status instead of guessing.",
  },
  {
    q: "Do I need to be technical to use it?",
    a: "No. This is built for owners and managers. You talk to ChatGPT or Claude the same way you already do, then ask about today’s cleans, turnovers, late jobs, or work that is ready to bill.",
  },
  {
    q: "Can ChatGPT or Claude replace my managers?",
    a: "No. The assistant helps you see the day faster and handle routine follow-up. Your team still runs the jobs, and you stay in control of decisions.",
  },
  {
    q: "How is this different from TidyFlow AI Workforce?",
    a: "AI Workforce lives inside TidyFlow with named operations agents. MCP lets you use an external assistant such as ChatGPT or Claude and still work from the same cleaning operations.",
  },
  {
    q: "Does this work for vacation rental turnovers?",
    a: "Yes. You can ask about checkout cleans, same-day arrivals, and open turnover jobs, including work connected with Guesty, Airbnb, and your vacation rental calendar.",
  },
];

const PROMPTS = [
  "Which Airbnb turnovers still need a cleaner before the next guest arrives?",
  "Who is on site right now, and which jobs are running late?",
  "Give me a morning briefing I can send to my operations managers.",
  "Which completed cleans are ready to invoice today?",
];

export default function McpPage() {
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

  return (
    <MarketingShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <article className="text-left">
        <section className="relative overflow-hidden pb-16 sm:pb-20">
          <McpHeroBackdrop />
          <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
            <div className="lg:col-span-5 space-y-5">
              <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-amber/25 bg-brand-amber/10 text-brand-amber text-xs font-semibold">
                <Sparkles size={12} aria-hidden />
                New: TidyFlow MCP for ChatGPT and Claude
              </p>
              <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12]">
                Run your cleaning company from ChatGPT and Claude
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Connect the assistants you already use to live TidyFlow operations. Ask about jobs, turnovers,
                late crews, and billing in plain language — then keep the day moving without jumping between tabs.
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={SUBSCRIBE_BASE_URL} className="btn-primary px-6 py-3.5 text-sm">
                  Start free trial
                  <ArrowRight size={15} />
                </a>
                <Link
                  href="/contact"
                  className="px-6 py-3.5 bg-slate-900/80 border border-slate-700 hover:border-slate-600 text-slate-200 font-semibold rounded-xl text-sm transition-all"
                >
                  Book a demo
                </Link>
              </div>
              <p className="text-xs text-slate-400">
                Built for owners and managers · Works alongside{" "}
                <Link href={LINKS.aiWorkforce.href} title={LINKS.aiWorkforce.title} className={INTERNAL_LINK_CLASS}>
                  AI Workforce
                </Link>
              </p>
            </div>
            <div className="lg:col-span-7">
              <McpHeroVideo />
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800/80 bg-slate-900/30 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-2xl space-y-3">
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Why this matters</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Your assistant should know today’s cleans, not guess them
              </h2>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
                ChatGPT and Claude are useful for writing and planning. They become far more useful when they can
                see the real schedule, open turnovers, and completed work inside TidyFlow.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  icon: MessageSquare,
                  title: "Ask in everyday language",
                  body: "No dashboards to learn first. Ask who is free, which checkout clean is still open, or what needs a manager’s attention.",
                },
                {
                  icon: CalendarCheck,
                  title: "Work from live operations",
                  body: "Answers come from your TidyFlow jobs, crews, and completed work — the same system your office and field team already use.",
                },
                {
                  icon: Shield,
                  title: "You stay in control",
                  body: "Use the assistant to get a clear picture and move routine follow-up forward. People still approve the work that matters.",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-800 bg-slate-950/40 p-5 space-y-3">
                  <item.icon className="h-5 w-5 text-brand-amber" aria-hidden />
                  <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">ChatGPT</p>
              <h2 className="font-display text-2xl font-bold text-white">A faster front desk for daily operations</h2>
              <p className="text-sm leading-relaxed text-slate-400">
                Ask ChatGPT for a morning rundown, a list of unassigned turnovers, or the jobs that are ready to bill.
                You get a clear answer drawn from TidyFlow, then decide what happens next.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Claude</p>
              <h2 className="font-display text-2xl font-bold text-white">A calm operations partner for owners</h2>
              <p className="text-sm leading-relaxed text-slate-400">
                Use Claude to prepare manager briefings, review the day’s exceptions, and turn scattered updates into
                a simple plan your team can follow.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-950/50 p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-brand-amber">
              <Bot size={18} aria-hidden />
              <p className="text-xs font-semibold uppercase tracking-wider">Questions cleaning companies actually ask</p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {PROMPTS.map((prompt) => (
                <div key={prompt} className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm text-slate-200">
                  “{prompt}”
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800/80 bg-slate-900/30 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">How it helps</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                Less chasing. Clearer mornings. Faster follow-up.
              </h2>
              <p className="text-sm leading-relaxed text-slate-400">
                MCP is for the moments when you want an answer now: before the first crew leaves, between guest
                checkouts, or at the end of the day when invoices and payroll need a clean handoff.
              </p>
            </div>
            <div className="lg:col-span-7 grid gap-3 sm:grid-cols-2">
              {[
                "See open jobs and turnovers without opening five screens",
                "Brief managers with a same-day operations summary",
                "Spot late work before a guest or client notices",
                "Find completed cleans that are ready to invoice",
                "Keep vacation rental turns visible beside regular contracts",
                "Use ChatGPT or Claude without leaving the tools you already trust",
              ].map((item) => (
                <div key={item} className="flex gap-3 rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" aria-hidden />
                  <p className="text-sm text-slate-300">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="rounded-3xl border border-brand-amber/20 bg-brand-amber/5 p-6 sm:p-10 grid gap-6 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2 text-brand-amber">
                <Users size={16} aria-hidden />
                <p className="text-xs font-semibold uppercase tracking-wider">Works with the rest of TidyFlow</p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Pair MCP with AI Workforce, integrations, and the field app
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Keep named agents inside TidyFlow, connect Guesty, Airbnb, Gusto, and your rental calendar, and let
                ChatGPT or Claude help you run the day from one conversation.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col gap-3">
              <Link href="/integrations" className="btn-primary px-5 py-3 text-sm text-center">
                See integrations
              </Link>
              <Link
                href={LINKS.aiWorkforce.href}
                className="px-5 py-3 rounded-xl border border-slate-700 text-center text-sm font-semibold text-slate-200 hover:border-brand-amber/40"
              >
                Explore AI Workforce
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 space-y-6">
          <div className="text-center space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Common questions</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
              Frequently asked questions
            </h2>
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
                    <span className={`text-slate-500 text-lg leading-none transition-transform ${open ? "rotate-45" : ""}`}>
                      +
                    </span>
                  </button>
                  {open ? <p className="px-4 pb-4 text-sm text-slate-400 leading-relaxed">{item.a}</p> : null}
                </div>
              );
            })}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div
            className="mcp-footer-cta"
            style={{
              position: "relative",
              overflow: "hidden",
              borderRadius: "2rem",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "linear-gradient(135deg, #10182f 0%, #0b1224 48%, #121a38 100%)",
              boxShadow: "0 40px 90px -48px rgba(245,163,15,0.55)",
            }}
          >
            <div aria-hidden className="mcp-footer-cta__glow-amber" />
            <div aria-hidden className="mcp-footer-cta__glow-blue" />
            <div className="relative grid items-center gap-10 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <p className="inline-flex items-center gap-2 rounded-full border border-brand-amber/25 bg-brand-amber/10 px-3 py-1.5 text-xs font-semibold text-brand-amber">
                  <Sparkles size={12} aria-hidden />
                  ChatGPT and Claude for cleaning companies
                </p>
                <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Put ChatGPT and Claude to work on real cleaning operations
                </h2>
                <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                  Start a 14-day trial or book a demo. We will show how MCP helps owners see jobs, turnovers, and
                  daily follow-up from the assistants they already use.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href={SUBSCRIBE_BASE_URL} className="btn-primary px-6 py-3.5 text-sm">
                    Start free trial
                    <ArrowRight size={15} />
                  </a>
                  <Link
                    href="/contact"
                    className="rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-brand-amber/40 hover:bg-white/10"
                  >
                    Book a demo
                  </Link>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
                {[
                  { title: "14-day free trial", body: "No credit card required to get started." },
                  { title: "Built for owners", body: "Ask in everyday language. You stay in control." },
                  { title: "Web + field app", body: "Office and crews keep working in TidyFlow." },
                  { title: "Cancel anytime", body: "Self-serve plans with no lock-in." },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="mcp-footer-cta__card"
                    style={{
                      borderRadius: "1rem",
                      border: "1px solid rgba(255,255,255,0.1)",
                      background: "rgba(2,6,23,0.45)",
                      padding: "1rem",
                      boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)",
                    }}
                  >
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </MarketingShell>
  );
}
