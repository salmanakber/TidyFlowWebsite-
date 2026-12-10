import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check, X } from "lucide-react";
import {
  FAQS,
  FEATURE_COLUMNS,
  PAGE_META,
  QUICK_PICKS,
  TOOLS,
  formatFeature,
  getToolById,
} from "@/src/content/best-commercial-cleaning-software";
import { SUBSCRIBE_BASE_URL } from "@/src/config/appLinks";
import { SOLUTION_RELATED } from "@/src/lib/internalLinks";
import { SITE_URL, buildCustomPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";

const HERO_IMG = "/images/commercial-cleaning-supervisor-tablet.webp";
const HERO_ALT =
  "Commercial cleaning supervisor holding a tablet with a real-time cleaning management dashboard while a janitorial crew runs a floor scrubber and glass cleaning in a modern office lobby";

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
          width: 1600,
          height: 900,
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
    <article className="pt-20 sm:pt-24 pb-16 sm:pb-20 min-h-screen bg-slate-950 text-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-6" aria-label="Breadcrumb">
          <Link href="/" className="text-brand-amber hover:text-amber-300 font-semibold">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link href="/commercial-cleaning-software" className="hover:text-white">
            Commercial cleaning
          </Link>
          <span aria-hidden>/</span>
          <span className="text-slate-300">2026 comparison</span>
        </nav>

        <header className="space-y-4 sm:space-y-5">
          <p className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-brand-amber">
            English guide · Updated {PAGE_META.dateModified}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold leading-tight text-white tracking-tight">
            {PAGE_META.headline}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{PAGE_META.intro}</p>
          <p className="rounded-xl border border-brand-amber/25 bg-brand-amber/10 px-4 py-3 text-sm text-amber-100/95 leading-relaxed">
            {PAGE_META.disclosure}
          </p>
          <figure className="pt-2">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/40 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)]">
              <Image
                src={HERO_IMG}
                alt={HERO_ALT}
                width={1600}
                height={900}
                priority
                quality={85}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 896px"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs text-slate-500 leading-relaxed">
              Facility supervisors using commercial cleaning management software on a tablet while the field team delivers janitorial work on-site.
            </figcaption>
          </figure>
        </header>

        {/* Quick picks */}
        <section className="mt-10 sm:mt-12" aria-labelledby="quick-picks-heading">
          <h2 id="quick-picks-heading" className="font-display text-xl sm:text-2xl font-bold text-white mb-4">
            Quick picks
          </h2>
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="min-w-[640px] w-full border-collapse text-left text-sm">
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
                    <tr key={pick.need} className="border-b border-slate-900 align-top">
                      <th scope="row" className="py-3 pr-4 font-medium text-slate-200">
                        {pick.need}
                      </th>
                      <td className="py-3 pr-4 text-brand-amber font-semibold whitespace-nowrap">
                        {tool?.isTidyFlow ? (
                          <Link href="/" className="hover:text-amber-300">
                            {tool.name}
                          </Link>
                        ) : tool ? (
                          <ExternalToolLink href={tool.url}>{tool.name}</ExternalToolLink>
                        ) : (
                          pick.pickId
                        )}
                      </td>
                      <td className="py-3 text-slate-400 leading-relaxed">{pick.why}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Feature comparison */}
        <section className="mt-12 sm:mt-14" aria-labelledby="compare-heading">
          <h2 id="compare-heading" className="font-display text-xl sm:text-2xl font-bold text-white mb-3">
            Feature comparison
          </h2>
          <p className="text-sm text-slate-400 mb-4 leading-relaxed">
            “Partial” means the vendor markets related capabilities, but they may sit on higher plans,
            add-ons, or general field-service workflows rather than cleaning-specific offline proof.
            Always confirm in a live demo.
          </p>
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 rounded-xl border border-slate-800 bg-slate-900/30">
            <table className="min-w-[900px] w-full border-collapse text-left text-sm">
              <caption className="caption-bottom text-left text-xs text-slate-500 px-4 py-3 border-t border-slate-800">
                Comparison of scheduling, GPS time tracking, inspections, payroll, offline mobile, and photo
                proof across nine commercial cleaning software tools (2026).
              </caption>
              <thead>
                <tr className="border-b border-slate-800 bg-slate-950/80 text-slate-400">
                  <th scope="col" className="sticky left-0 z-10 bg-slate-950 px-4 py-3 font-semibold">
                    Tool
                  </th>
                  {FEATURE_COLUMNS.map((col) => (
                    <th scope="col" key={col.key} className="px-3 py-3 font-semibold whitespace-nowrap">
                      {col.label}
                    </th>
                  ))}
                  <th scope="col" className="px-4 py-3 font-semibold whitespace-nowrap">
                    Pricing snapshot
                  </th>
                </tr>
              </thead>
              <tbody>
                {TOOLS.map((tool) => (
                  <tr key={tool.id} className="border-b border-slate-900 align-top">
                    <th
                      scope="row"
                      className="sticky left-0 z-10 bg-slate-950 px-4 py-3 font-semibold text-white whitespace-nowrap"
                    >
                      {tool.isTidyFlow ? (
                        <Link href="/" className="text-brand-amber hover:text-amber-300">
                          {tool.name}
                        </Link>
                      ) : (
                        <ExternalToolLink href={tool.url}>{tool.name}</ExternalToolLink>
                      )}
                    </th>
                    {FEATURE_COLUMNS.map((col) => (
                      <td key={col.key} className="px-3 py-3 text-slate-300">
                        {formatFeature(tool.features[col.key])}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-slate-400 text-xs leading-relaxed min-w-[200px]">
                      {tool.pricingSummary}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Per-tool sections */}
        <section className="mt-12 sm:mt-14 space-y-10" aria-labelledby="tools-heading">
          <h2 id="tools-heading" className="font-display text-xl sm:text-2xl font-bold text-white">
            The 9 tools in detail
          </h2>

          {TOOLS.map((tool, index) => (
            <section
              key={tool.id}
              id={tool.id}
              className="rounded-2xl border border-slate-800 bg-slate-900/30 p-5 sm:p-6 space-y-4"
              aria-labelledby={`tool-${tool.id}-heading`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3
                  id={`tool-${tool.id}-heading`}
                  className="font-display text-lg sm:text-xl font-bold text-white"
                >
                  {index + 1}. {tool.name}
                </h3>
                {tool.isTidyFlow ? (
                  <Link href="/pricing" className="text-sm font-semibold text-brand-amber hover:text-amber-300">
                    See TidyFlow pricing
                  </Link>
                ) : (
                  <ExternalToolLink href={tool.url}>Visit {tool.name}</ExternalToolLink>
                )}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                <span className="text-slate-500 font-medium">Best for:</span> {tool.bestFor}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                <span className="text-slate-500 font-medium">Pricing:</span> {tool.pricingSummary}{" "}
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
                        className="text-slate-500 hover:text-brand-amber underline-offset-2 hover:underline"
                      >
                        pricing page
                      </a>
                    </>
                  )}
                  )
                </span>
              </p>
              <p className="text-sm text-slate-400">
                <span className="text-slate-500 font-medium">Trial:</span> {tool.freeTrial}
              </p>
              <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check size={14} strokeWidth={2.5} aria-hidden />
                    </span>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-300">
                      Pros
                    </p>
                  </div>
                  <ul className="space-y-2.5">
                    {tool.pros.map((p) => (
                      <li key={p.slice(0, 48)} className="flex gap-2.5 text-sm text-slate-200 leading-relaxed">
                        <Check
                          size={15}
                          className="mt-0.5 shrink-0 text-emerald-400"
                          aria-hidden
                        />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-rose-500/25 bg-rose-500/[0.07] p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-500/20 text-rose-300">
                      <X size={14} strokeWidth={2.5} aria-hidden />
                    </span>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-rose-300">
                      Cons
                    </p>
                  </div>
                  <ul className="space-y-2.5">
                    {tool.cons.map((c) => (
                      <li key={c.slice(0, 48)} className="flex gap-2.5 text-sm text-slate-200 leading-relaxed">
                        <X size={15} className="mt-0.5 shrink-0 text-rose-400" aria-hidden />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-sm text-slate-500 leading-relaxed border-t border-slate-800 pt-3">
                <span className="font-medium text-slate-400">Skip if:</span> {tool.skipIf}
              </p>
            </section>
          ))}
        </section>

        {/* How to choose + internal links */}
        <section className="mt-12 sm:mt-14 space-y-4" aria-labelledby="choose-heading">
          <h2 id="choose-heading" className="font-display text-xl sm:text-2xl font-bold text-white">
            How to choose (and what to try next on TidyFlow)
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Score every vendor on the same path: recurring schedule → on-site clock-in → checklist + photos →
            approved hours → client proof. Then compare{" "}
            <Link href="/commercial-cleaning-software" className="text-brand-amber hover:text-amber-300 font-semibold">
              commercial cleaning software
            </Link>{" "}
            workflows,{" "}
            <Link href="/cleaning-scheduling-software" className="text-brand-amber hover:text-amber-300 font-semibold">
              cleaning scheduling software
            </Link>
            ,{" "}
            <Link href="/cleaning-payroll-software" className="text-brand-amber hover:text-amber-300 font-semibold">
              cleaning payroll software
            </Link>
            , and{" "}
            <Link href="/offline-cleaning-software" className="text-brand-amber hover:text-amber-300 font-semibold">
              offline cleaning software
            </Link>
            . When you are ready,{" "}
            <Link href="/pricing" className="text-brand-amber hover:text-amber-300 font-semibold">
              see TidyFlow pricing
            </Link>{" "}
            or{" "}
            <Link href="/contact" className="text-brand-amber hover:text-amber-300 font-semibold">
              book a demo
            </Link>
            . Also read the{" "}
            <Link
              href="/blog/cleaning-software-buying-guide"
              className="text-brand-amber hover:text-amber-300 font-semibold"
            >
              cleaning software buying guide
            </Link>
            .
          </p>
          <div className="pt-2">
            <h3 className="font-display font-bold text-sm text-slate-200 uppercase tracking-wider mb-3">
              Related solutions
            </h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
              {(SOLUTION_RELATED["best-commercial-cleaning-software"] || []).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    title={link.title}
                    className="text-brand-amber hover:text-amber-300 font-semibold"
                  >
                    {link.anchor}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ as H3 + paragraph */}
        <section className="mt-12 sm:mt-14 space-y-6" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-xl sm:text-2xl font-bold text-white">
            Frequently asked questions
          </h2>
          {FAQS.map((faq) => (
            <div key={faq.q} className="space-y-2">
              <h3 className="font-display text-base sm:text-lg font-bold text-white">{faq.q}</h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </section>

        <aside className="mt-12 sm:mt-14 border border-slate-800 rounded-2xl p-5 sm:p-6 bg-slate-900/40">
          <h2 className="font-display font-bold text-white text-base sm:text-lg">
            Try TidyFlow on one live contract
          </h2>
          <p className="text-slate-300 mt-2 text-sm leading-relaxed">
            Start a 14-day free trial, import sites, and run GPS-verified jobs with checklists and photo proof —
            then decide with real field data.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={SUBSCRIBE_BASE_URL}
              className="inline-block px-4 py-2.5 rounded-lg bg-brand-amber text-slate-950 font-semibold text-sm hover:bg-brand-amber/90 transition-colors"
            >
              Start free trial
            </a>
            <Link
              href="/pricing"
              className="inline-block px-4 py-2.5 rounded-lg border border-slate-700 text-slate-200 font-semibold text-sm hover:border-brand-amber/50 transition-colors"
            >
              View pricing
            </Link>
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
