import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, Crown, Sparkles, X } from "lucide-react";
import {
  FAQS,
  FEATURE_COLUMNS,
  PAGE_META,
  QUICK_PICKS,
  TOOLS,
  formatFeature,
  getToolById,
  type CleaningSoftwareTool,
} from "@/src/content/best-commercial-cleaning-software";
import { SUBSCRIBE_BASE_URL } from "@/src/config/appLinks";
import { SOLUTION_RELATED } from "@/src/lib/internalLinks";
import { SITE_URL, buildCustomPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";
import CtaTrustStrip from "@/src/components/CtaTrustStrip";

const HERO_IMG = "/images/best-commercial-cleaning-software-hero.jpg";
const HERO_WIDTH = 2688;
const HERO_HEIGHT = 1512;
const HERO_ALT =
  "Best commercial cleaning software in a modern office lobby: a janitorial crew with a floor scrubber and a supervisor on a tablet dispatch board for team scheduling, lobby disinfection, floor care, and live job progress";

const CHECKLIST_IMG = "/images/commercial-cleaning-software-evaluation-checklist.jpg";
const CHECKLIST_WIDTH = 2048;
const CHECKLIST_HEIGHT = 1142;
const CHECKLIST_ALT =
  "Evaluation checklist for commercial cleaning software: smart scheduling, GPS clock-in, offline field app, and AI photo verification";

const DASHBOARD_IMG = "/images/tidyflow-cleaning-dispatch-dashboard.jpg";
const DASHBOARD_ALT =
  "TidyFlow commercial cleaning software dashboard with weekly crew scheduling, AI photo verification of finished rooms, a live GPS map, and a mobile GPS clock-in screen";

const TIMELINE_IMG = "/images/tidyflow-dispatch-timeline.jpg";
const TIMELINE_ALT =
  "TidyFlow dispatch timeline with GPS crew tracking, before-and-after cleaning photos, and a mobile app for GPS clock-in and AI-verified proof of work";

/** App marks shown beside tool names. Paths only — comparison copy stays in the content module. */
const TOOL_LOGOS: Record<string, string> = {
  tidyflow: "/logo-mark.png",
  "clean-smarts": "/images/software-logos/clean-smarts.png",
  jobber: "/images/software-logos/jobber.png",
  "housecall-pro": "/images/software-logos/housecall-pro.png",
  "service-autopilot": "/images/software-logos/service-autopilot.png",
  servicetitan: "/images/software-logos/servicetitan.png",
  zenmaid: "/images/software-logos/zenmaid.png",
  swept: "/images/software-logos/swept.png",
  brighten: "/images/software-logos/brighten.png",
};

const CANONICAL = `${SITE_URL}/${PAGE_META.slug}`;

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

/**
 * Same ?lang= policy as other routes: English is indexable with a self canonical;
 * UI language variants are noindex with no cross-URL canonical.
 */
export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const language = resolveSeoLanguage(lang);
  const shell = buildCustomPageMetadata({
    title: PAGE_META.title,
    description: PAGE_META.description,
    keywords: [
      "best commercial cleaning software",
      "commercial cleaning software comparison",
      "cleaning company software 2026",
      "janitorial software comparison",
      "TidyFlow",
    ].join(", "),
    canonicalPath: `/${PAGE_META.slug}`,
    language,
  });

  return {
    ...shell,
    openGraph: {
      ...shell.openGraph,
      type: "article",
      url: CANONICAL,
      siteName: "TidyFlow",
      title: PAGE_META.title,
      description: PAGE_META.description,
      locale: "en_US",
      publishedTime: PAGE_META.datePublished,
      modifiedTime: PAGE_META.dateModified,
      images: [
        {
          url: `${SITE_URL}${HERO_IMG}`,
          width: HERO_WIDTH,
          height: HERO_HEIGHT,
          alt: HERO_ALT,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@tidyflowapp",
      creator: "@tidyflowapp",
      title: PAGE_META.title,
      description: PAGE_META.description,
      images: [`${SITE_URL}${HERO_IMG}`],
    },
  };
}

function ExternalToolLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-brand-amber font-semibold hover:text-amber-300 underline-offset-2 hover:underline"
    >
      {children}
    </a>
  );
}

function ToolLogo({ id, name }: { id: string; name: string }) {
  const src = TOOL_LOGOS[id];
  if (!src) return null;
  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-slate-200">
      <Image src={src} alt={`${name} logo`} width={32} height={32} className="h-[82%] w-[82%] object-contain" />
    </span>
  );
}

function ToolName({ tool }: { tool: CleaningSoftwareTool }) {
  const label = tool.isTidyFlow ? (
    <Link href="/" className="text-brand-amber hover:text-amber-300">
      {tool.name}
    </Link>
  ) : (
    <ExternalToolLink href={tool.url}>{tool.name}</ExternalToolLink>
  );

  return (
    <span className="inline-flex items-center gap-2.5">
      <ToolLogo id={tool.id} name={tool.name} />
      {label}
    </span>
  );
}

function GuideFigure({
  src,
  alt,
  width,
  height,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  priority?: boolean;
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 shadow-[0_28px_70px_-36px_rgba(0,0,0,0.75)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          quality={85}
          sizes="(max-width: 1280px) 100vw, 1152px"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-slate-500">{caption}</figcaption>
    </figure>
  );
}

export default async function BestCommercialCleaningSoftwarePage(_props: PageProps) {
  // Intentionally ignore searchParams.lang — English-only route.
  await _props.searchParams;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: PAGE_META.headline,
    description: PAGE_META.description,
    datePublished: PAGE_META.datePublished,
    dateModified: PAGE_META.dateModified,
    inLanguage: "en",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": CANONICAL,
    },
    author: {
      "@type": "Organization",
      name: "TidyFlow",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "TidyFlow",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    image: `${SITE_URL}${HERO_IMG}`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Commercial cleaning software",
        item: `${SITE_URL}/commercial-cleaning-software`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Best commercial cleaning software (2026)",
        item: CANONICAL,
      },
    ],
  };

  return (
    <article className="relative isolate min-h-screen overflow-hidden bg-slate-950 pt-20 text-slate-100 sm:pt-24 pb-16 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[460px] w-[780px] -translate-x-1/2 rounded-full bg-brand-amber/10 blur-3xl" />
        <div className="absolute top-[32%] -left-24 h-72 w-72 rounded-full bg-sky-500/[0.07] blur-3xl" />
        <div className="absolute bottom-24 -right-16 h-80 w-80 rounded-full bg-indigo-400/[0.07] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-400" aria-label="Breadcrumb">
          <Link href="/" className="font-semibold text-brand-amber hover:text-amber-300">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/commercial-cleaning-software" className="hover:text-white">
            Commercial cleaning
          </Link>
          <span aria-hidden>/</span>
          <span className="text-slate-300">2026 comparison</span>
        </nav>

        <header className="space-y-5 sm:space-y-6">
          <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-brand-amber sm:text-xs">
            <Sparkles size={14} aria-hidden />
            English guide · Updated {PAGE_META.dateModified}
          </p>
          <h1 className="max-w-4xl font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {PAGE_META.headline}
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">{PAGE_META.intro}</p>
          <p className="max-w-3xl rounded-2xl border border-brand-amber/25 bg-brand-amber/10 px-4 py-3 text-sm leading-relaxed text-amber-100/95">
            {PAGE_META.disclosure}
          </p>
          <GuideFigure
            src={HERO_IMG}
            alt={HERO_ALT}
            width={HERO_WIDTH}
            height={HERO_HEIGHT}
            priority
            caption="Facility supervisors using commercial cleaning management software on a tablet while the field team delivers janitorial work on-site."
          />
        </header>

        <section className="mt-12 sm:mt-16" aria-labelledby="quick-picks-heading">
          <h2 id="quick-picks-heading" className="mb-4 font-display text-xl font-bold text-white sm:text-2xl">
            Quick picks
          </h2>
          <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Quick recommendations for common commercial cleaning software needs
              </caption>
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    If you need…
                  </th>
                  <th scope="col" className="py-3 pr-4 font-semibold">
                    Start with
                  </th>
                  <th scope="col" className="py-3 font-semibold">
                    Why
                  </th>
                </tr>
              </thead>
              <tbody>
                {QUICK_PICKS.map((pick) => {
                  const tool = getToolById(pick.pickId);
                  return (
                    <tr key={pick.need} className="border-b border-slate-900 align-middle">
                      <th scope="row" className="py-3.5 pr-4 font-medium text-slate-200">
                        {pick.need}
                      </th>
                      <td className="whitespace-nowrap py-3.5 pr-4 font-semibold text-brand-amber">
                        {tool ? <ToolName tool={tool} /> : pick.pickId}
                      </td>
                      <td className="py-3.5 leading-relaxed text-slate-400">{pick.why}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-12 sm:mt-14">
          <GuideFigure
            src={CHECKLIST_IMG}
            alt={CHECKLIST_ALT}
            width={CHECKLIST_WIDTH}
            height={CHECKLIST_HEIGHT}
            caption="A practical checklist for commercial cleaning software: scheduling, on-site clock-in, offline mobile work, and photo proof."
          />
        </div>

        <section className="mt-12 sm:mt-16" aria-labelledby="compare-heading">
          <h2 id="compare-heading" className="mb-3 font-display text-xl font-bold text-white sm:text-2xl">
            Feature comparison
          </h2>
          <p className="mb-4 max-w-3xl text-sm leading-relaxed text-slate-400">
            “Partial” means the vendor markets related capabilities, but they may sit on higher plans,
            add-ons, or general field-service workflows rather than cleaning-specific offline proof.
            Always confirm in a live demo.
          </p>
          <div className="-mx-4 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900/30 px-4 sm:mx-0 sm:px-0">
            <table className="w-full min-w-[980px] border-collapse text-left text-sm">
              <caption className="caption-bottom border-t border-slate-800 px-4 py-3 text-left text-xs text-slate-500">
                Comparison of scheduling, GPS time tracking, inspections, payroll, offline mobile, and photo
                proof across nine commercial cleaning software tools (2026).
              </caption>
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400">
                  <th scope="col" className="sticky left-0 z-10 bg-slate-950 px-4 py-3 font-semibold">
                    Tool
                  </th>
                  {FEATURE_COLUMNS.map((col) => (
                    <th scope="col" key={col.key} className="whitespace-nowrap px-3 py-3 font-semibold">
                      {col.label}
                    </th>
                  ))}
                  <th scope="col" className="whitespace-nowrap px-4 py-3 font-semibold">
                    Pricing snapshot
                  </th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map((tool) => (
                  <tr
                    key={tool.id}
                    className={`border-b border-slate-900 align-middle ${tool.isTidyFlow ? "bg-brand-amber/[0.04]" : ""}`}
                  >
                    <th
                      scope="row"
                      className="sticky left-0 z-10 whitespace-nowrap bg-slate-950 px-4 py-3 font-semibold text-white"
                    >
                      <ToolName tool={tool} />
                    </th>
                    {FEATURE_COLUMNS.map((col) => (
                      <td key={col.key} className="px-3 py-3 text-slate-300">
                        {formatFeature(tool.features[col.key])}
                      </td>
                    ))}
                    <td className="min-w-[200px] px-4 py-3 text-xs leading-relaxed text-slate-400">
                      {tool.pricingSummary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="mt-12 sm:mt-14">
          <GuideFigure
            src={DASHBOARD_IMG}
            alt={DASHBOARD_ALT}
            width={2752}
            height={1536}
            caption="Dispatch, GPS clock-in, and photo verification in the TidyFlow web dashboard and field app."
          />
        </div>

        <section className="mt-12 space-y-8 sm:mt-16" aria-labelledby="tools-heading">
          <h2 id="tools-heading" className="font-display text-xl font-bold text-white sm:text-2xl">
            The 9 tools in detail
          </h2>

          {TOOLS.map((tool, index) => (
            <section
              key={tool.id}
              id={tool.id}
              className={`space-y-4 rounded-2xl border p-5 sm:p-6 ${
                tool.isTidyFlow
                  ? "border-brand-amber/35 bg-brand-amber/[0.06] shadow-[0_20px_50px_-36px_rgba(245,158,11,0.8)]"
                  : "border-slate-800 bg-slate-900/30"
              }`}
              aria-labelledby={`tool-${tool.id}-heading`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3
                  id={`tool-${tool.id}-heading`}
                  className="flex items-center gap-3 font-display text-lg font-bold text-white sm:text-xl"
                >
                  <ToolLogo id={tool.id} name={tool.name} />
                  <span>
                    {index + 1}. {tool.name}
                  </span>
                </h3>
                {tool.isTidyFlow ? (
                  <Link href="/pricing" className="text-sm font-semibold text-brand-amber hover:text-amber-300">
                    See TidyFlow pricing
                  </Link>
                ) : (
                  <ExternalToolLink href={tool.url}>Visit {tool.name}</ExternalToolLink>
                )}
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                <span className="font-medium text-slate-500">Best for:</span> {tool.bestFor}
              </p>
              <p className="text-sm leading-relaxed text-slate-400">
                <span className="font-medium text-slate-500">Pricing:</span> {tool.pricingSummary}{" "}
                <span className="text-slate-600">
                  (source checked {tool.pricingCheckedOn}
                  {!tool.isTidyFlow && (
                    <>
                      {" "}
                      ·{" "}
                      <a
                        href={tool.pricingSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-500 underline-offset-2 hover:text-brand-amber hover:underline"
                      >
                        pricing page
                      </a>
                    </>
                  )}
                  )
                </span>
              </p>
              <p className="text-sm text-slate-400">
                <span className="font-medium text-slate-500">Trial:</span> {tool.freeTrial}
              </p>
              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <div className="space-y-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check size={14} strokeWidth={2.5} aria-hidden />
                    </span>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-300">Pros</p>
                  </div>
                  <ul className="space-y-2.5">
                    {tool.pros.map((p) => (
                      <li key={p.slice(0, 48)} className="flex gap-2.5 text-sm leading-relaxed text-slate-200">
                        <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-3 rounded-xl border border-rose-500/25 bg-rose-500/[0.07] p-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-500/20 text-rose-300">
                      <X size={14} strokeWidth={2.5} aria-hidden />
                    </span>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose-300">Cons</p>
                  </div>
                  <ul className="space-y-2.5">
                    {tool.cons.map((c) => (
                      <li key={c.slice(0, 48)} className="flex gap-2.5 text-sm leading-relaxed text-slate-200">
                        <X size={15} className="mt-0.5 shrink-0 text-rose-400" aria-hidden />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="border-t border-slate-800 pt-3 text-sm leading-relaxed text-slate-500">
                <span className="font-medium text-slate-400">Skip if:</span> {tool.skipIf}
              </p>
            </section>
          ))}
        </section>

        <section className="mt-12 space-y-4 sm:mt-16" aria-labelledby="choose-heading">
          <h2 id="choose-heading" className="font-display text-xl font-bold text-white sm:text-2xl">
            How to choose (and what to try next on TidyFlow)
          </h2>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Score every vendor on the same path: recurring schedule → on-site clock-in → checklist + photos →
            approved hours → client proof. Then compare{" "}
            <Link href="/commercial-cleaning-software" className="font-semibold text-brand-amber hover:text-amber-300">
              commercial cleaning software
            </Link>{" "}
            workflows,{" "}
            <Link href="/cleaning-scheduling-software" className="font-semibold text-brand-amber hover:text-amber-300">
              cleaning scheduling software
            </Link>
            ,{" "}
            <Link href="/cleaning-payroll-software" className="font-semibold text-brand-amber hover:text-amber-300">
              cleaning payroll software
            </Link>
            , and{" "}
            <Link href="/offline-cleaning-software" className="font-semibold text-brand-amber hover:text-amber-300">
              offline cleaning software
            </Link>
            . When you are ready,{" "}
            <Link href="/pricing" className="font-semibold text-brand-amber hover:text-amber-300">
              see TidyFlow pricing
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="font-semibold text-brand-amber hover:text-amber-300">
              book a demo
            </Link>
            . Also read the{" "}
            <Link
              href="/blog/cleaning-software-buying-guide"
              className="font-semibold text-brand-amber hover:text-amber-300"
            >
              cleaning software buying guide
            </Link>
            .
          </p>
          <div className="pt-2">
            <h3 className="mb-3 font-display text-sm font-bold uppercase tracking-wider text-slate-200">
              Related solutions
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {(SOLUTION_RELATED["best-commercial-cleaning-software"] || []).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    title={link.title}
                    className="font-semibold text-brand-amber hover:text-amber-300"
                  >
                    {link.anchor}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-12 space-y-6 sm:mt-16" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-xl font-bold text-white sm:text-2xl">
            Frequently asked questions
          </h2>
          <div className="grid gap-4 lg:grid-cols-2">
            {FAQS.map((faq) => (
              <div key={faq.q} className="space-y-2 rounded-2xl border border-slate-800 bg-slate-900/30 p-5">
                <h3 className="font-display text-base font-bold text-white sm:text-lg">{faq.q}</h3>
                <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 sm:mt-14">
          <GuideFigure
            src={TIMELINE_IMG}
            alt={TIMELINE_ALT}
            width={2752}
            height={1536}
            caption="Crew timelines, live GPS, and AI-checked before-and-after photos on one job record."
          />
        </div>

        <aside className="relative mt-12 overflow-hidden rounded-3xl border border-brand-amber/35 bg-slate-900/70 p-6 shadow-[0_30px_80px_-42px_rgba(245,158,11,0.65)] sm:mt-14 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -right-6 -top-8 text-brand-amber/15">
            <Crown size={128} strokeWidth={1} />
          </div>
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white sm:text-xl">
                <Crown size={20} className="shrink-0 text-brand-amber" aria-hidden />
                Try TidyFlow on one live contract
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Start a 14-day free trial, import sites, and run GPS-verified jobs with checklists and photo proof —
                then decide with real field data.
              </p>
            </div>
            <div className="flex w-full flex-col gap-4 lg:max-w-md">
              <div className="flex flex-wrap gap-2">
                <a
                  href={SUBSCRIBE_BASE_URL}
                  className="btn-primary px-5 py-3 text-sm"
                >
                  <Sparkles size={15} aria-hidden />
                  Start free trial
                </a>
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-amber/50"
                >
                  View pricing
                </Link>
              </div>
              <CtaTrustStrip />
            </div>
          </div>
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </article>
  );
}
