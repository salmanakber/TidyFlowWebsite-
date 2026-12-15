"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building,
  Building2,
  CalendarDays,
  CheckCircle,
  ClipboardCheck,
  Clock,
  FileCheck,
  LayoutDashboard,
  MessagesSquare,
  Sparkles,
  TrendingUp,
  Wallet,
  WifiOff,
} from "lucide-react";
import { MarketingShell } from "./MarketingSite";
import { BlogRichText } from "./BlogRichText";
import SeoLandingHeroBanner from "./SeoLandingHeroBanner";
import CtaTrustStrip from "./CtaTrustStrip";
import { useSite } from "../context/SiteContext";
import { usePrefersReducedMotion } from "../hooks/useInViewOnce";
import { SUBSCRIBE_BASE_URL } from "../config/appLinks";
import { getSeoLandingCopy } from "../content/seoLandings";
import { getSeoLandingBySlug } from "../content/seoLandings/registry";
import { getSeoLandingUi } from "../content/seoLandings/uiLocales";
import type { SeoLandingSlug } from "../content/seoLandings/types";
import { SOLUTION_RELATED, type InternalLink } from "../lib/internalLinks";

const ICONS: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Building2,
  LayoutDashboard,
  Sparkles,
  Building,
  FileCheck,
  CalendarDays,
  Wallet,
  ClipboardCheck,
  Clock,
  WifiOff,
  TrendingUp,
  MessagesSquare,
};

function LandingIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] || Sparkles;
  return <Icon size={22} className={className} />;
}

function CtaRow({
  ui,
  compact,
  showTrust,
}: {
  ui: ReturnType<typeof getSeoLandingUi>;
  compact?: boolean;
  /** Fills empty space under buttons (bottom CTA + related column layout). */
  showTrust?: boolean;
}) {
  return (
    <div className={`flex flex-col gap-5 ${compact ? "" : "pt-2"} ${showTrust ? "h-full" : ""}`}>
      <div className="flex flex-wrap gap-3">
        <a href={SUBSCRIBE_BASE_URL} className="btn-primary px-6 py-3.5 text-sm">
          {ui.ctaTrial}
          <ArrowRight size={15} />
        </a>
        <Link
          href="/pricing"
          className="px-6 py-3.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition-all"
        >
          {ui.ctaPricing}
        </Link>
        <Link
          href="/features"
          className="px-6 py-3.5 bg-slate-900/60 border border-slate-800 hover:border-slate-700 text-slate-300 font-semibold rounded-xl text-sm transition-all hidden sm:inline-flex"
        >
          {ui.ctaFeatures}
        </Link>
      </div>
      {showTrust ? <CtaTrustStrip className="flex-1" /> : null}
    </div>
  );
}

/** Hero-framed muted autoplay video (scheduling and similar landings). No poster flash. */
function SeoLandingHeroVideo({
  src,
  ariaLabel,
}: {
  src: string;
  ariaLabel: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (reducedMotion) {
      video.pause();
      return;
    }
    const tryPlay = () => {
      void video.play().catch(() => {});
    };
    // Start as soon as media can play — avoids any static first-frame flash
    if (video.readyState >= 2) tryPlay();
    else video.addEventListener("loadeddata", tryPlay, { once: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tryPlay();
        else video.pause();
      },
      { threshold: 0.2 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div className="relative w-full lg:scale-[1.04] lg:origin-center">
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-5 rounded-[1.85rem] bg-[radial-gradient(ellipse_at_center,rgba(245,163,15,0.24),transparent_65%)] blur-2xl"
      />
      <figure className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-black p-1 shadow-[0_40px_100px_-48px_rgba(0,0,0,0.95)] ring-1 ring-white/10 sm:p-1.5">
        <div className="overflow-hidden rounded-xl bg-black">
          <div className="relative aspect-video w-full bg-black">
            <video
              ref={videoRef}
              className="h-full w-full object-contain bg-black"
              src={src}
              muted
              playsInline
              loop
              autoPlay={!reducedMotion}
              preload="auto"
              controls={false}
              disablePictureInPicture
              aria-label={ariaLabel}
            />
          </div>
        </div>
      </figure>
    </div>
  );
}

/** Silent looping product demo — text left, framed video right. */
function SeoLandingShowcaseVideo({
  src,
  poster,
  title,
  caption,
}: {
  src: string;
  poster?: string;
  title: string;
  caption: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reducedMotion) {
      video.pause();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section className="mb-16 sm:mb-20" aria-labelledby="showcase-video-heading">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-12">
        <div className="relative z-10 space-y-4 lg:col-span-5">
          <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80">Product demo</p>
          <h2
            id="showcase-video-heading"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-[2rem] lg:leading-[1.15]"
          >
            {title}
          </h2>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">{caption}</p>
          <ul className="space-y-2.5 pt-1 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <CheckCircle size={16} className="mt-0.5 shrink-0 text-brand-amber" aria-hidden />
              <span>Brand colors, logo, and services in Booking Studio</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle size={16} className="mt-0.5 shrink-0 text-brand-amber" aria-hidden />
              <span>Publish a public link or website embed in minutes</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle size={16} className="mt-0.5 shrink-0 text-brand-amber" aria-hidden />
              <span>Requests land in TidyFlow — ready for jobs and payroll</span>
            </li>
          </ul>
        </div>

        <div className="relative lg:col-span-7">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-3 rounded-[1.75rem] bg-[radial-gradient(ellipse_at_center,rgba(245,163,15,0.22),transparent_65%)] blur-2xl"
          />
          <figure className="relative overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950 p-1.5 shadow-[0_36px_90px_-48px_rgba(0,0,0,0.95)] ring-1 ring-white/10 sm:p-2">
            <div className="overflow-hidden rounded-xl border border-slate-800 bg-black">
              <div className="relative aspect-video w-full">
                <video
                  ref={videoRef}
                  className="h-full w-full object-contain bg-black"
                  src={src}
                  poster={poster}
                  muted
                  playsInline
                  loop
                  autoPlay={!reducedMotion}
                  preload="auto"
                  controls={false}
                  disablePictureInPicture
                  aria-label={title}
                />
              </div>
            </div>
            <figcaption className="sr-only">{caption}</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function SeoLandingHowItWorksFigure({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="mb-8 mx-auto w-full max-w-[880px]">
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/90 p-3 sm:p-5 shadow-[0_28px_70px_-42px_rgba(0,0,0,0.95)] ring-1 ring-brand-amber/10">
        <div className="relative mx-auto w-full max-w-[760px] overflow-hidden rounded-xl bg-black">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            quality={100}
            unoptimized
            sizes="(max-width: 840px) 92vw, 760px"
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
      <figcaption className="mx-auto mt-3 max-w-[760px] px-1 text-center text-sm leading-relaxed text-slate-400">
        {caption}
      </figcaption>
    </figure>
  );
}

export function SeoLandingPage({ slug }: { slug: SeoLandingSlug }) {
  const { language } = useSite();
  const def = getSeoLandingBySlug(slug);
  const copy = getSeoLandingCopy(slug, language);
  const ui = getSeoLandingUi(language);

  if (!def) return null;

  const relatedFromConfig: InternalLink[] =
    SOLUTION_RELATED[slug] ||
    def.related.map((relSlug) => {
      const relCopy = getSeoLandingCopy(relSlug, language);
      return {
        href: `/${relSlug}`,
        anchor: relCopy?.navLabel || relSlug,
        title: relCopy?.h1 || relSlug,
      };
    });

  const crumbs = (
    <nav className="flex flex-wrap items-center gap-3 text-xs mb-6 sm:mb-8">
      <Link href="/" className="text-brand-amber hover:text-amber-300 font-semibold">
        TidyFlow
      </Link>
      <span className="text-slate-700">/</span>
      {def.isPillar ? (
        <span className="text-slate-400">{copy.eyebrow}</span>
      ) : (
        <>
          <Link href="/cleaning-company-software" className="text-slate-400 hover:text-white">
            {ui.pillarLink}
          </Link>
          <span className="text-slate-700">/</span>
          <span className="text-slate-400">{copy.eyebrow}</span>
        </>
      )}
    </nav>
  );

  const heroEyebrow = (
    <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-amber/25 bg-brand-amber/10 text-brand-amber text-xs font-semibold backdrop-blur-sm">
      <LandingIcon name={def.icon} className="text-brand-amber" />
      {copy.eyebrow}
    </p>
  );

  const heroCopy = (
    <>
      {heroEyebrow}
      <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.12] drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
        {copy.h1}
      </h1>
      <p className="text-slate-200/95 text-base sm:text-lg leading-relaxed max-w-xl">
        {copy.heroSubtitle}
      </p>
      <CtaRow ui={ui} />
    </>
  );

  return (
    <MarketingShell>
      <article className="pb-28">
        {copy.heroVideo ? (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 mb-16 sm:mb-20">
            {crumbs}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-x-8 xl:gap-x-10">
              <header className="space-y-5 lg:col-span-5">{heroCopy}</header>
              <div className="lg:col-span-7">
                <SeoLandingHeroVideo
                  src={copy.heroVideo.src}
                  ariaLabel={copy.heroVideo.ariaLabel}
                />
              </div>
            </div>
          </div>
        ) : copy.heroImage ? (
          <SeoLandingHeroBanner src={copy.heroImage.src} alt={copy.heroImage.alt}>
            {crumbs}
            <header className="space-y-5">{heroCopy}</header>
          </SeoLandingHeroBanner>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
            {crumbs}
            <header className="max-w-3xl space-y-5 mb-16 sm:mb-20">{heroCopy}</header>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Problems */}
        <section className="mb-16 sm:mb-20" aria-labelledby="problems-heading">
          <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80 mb-3">{ui.problemsLabel}</p>
          <h2 id="problems-heading" className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-6">
            {copy.problems.title}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {copy.problems.items.map((item) => (
              <li
                key={item.slice(0, 40)}
                className="flex gap-3 items-start rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3.5 text-sm text-slate-300 leading-relaxed"
              >
                <span className="text-brand-amber mt-0.5 shrink-0">—</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <CtaRow ui={ui} compact />
          </div>
        </section>

        {/* Solution */}
        <section className="mb-16 sm:mb-20 rounded-2xl border border-brand-amber/20 bg-gradient-to-br from-brand-amber/5 to-slate-900/40 p-6 sm:p-10" aria-labelledby="solution-heading">
          <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80 mb-3">{ui.solutionLabel}</p>
          <h2 id="solution-heading" className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-5">
            {copy.solution.title}
          </h2>
          <div className="space-y-4 max-w-3xl">
            {copy.solution.paragraphs.map((p) => (
              <BlogRichText
                key={p.slice(0, 48)}
                text={p}
                className="text-slate-300 text-sm sm:text-base leading-relaxed"
              />
            ))}
          </div>
          {copy.solution.subsections && copy.solution.subsections.length > 0 && (
            <div className="space-y-8 max-w-3xl mt-8">
              {copy.solution.subsections.map((sub) => (
                <div key={sub.heading} className="space-y-3">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white tracking-tight">
                    {sub.heading}
                  </h3>
                  {sub.paragraphs.map((p) => (
                    <BlogRichText
                      key={p.slice(0, 48)}
                      text={p}
                      className="text-slate-300 text-sm sm:text-base leading-relaxed"
                    />
                  ))}
                </div>
              ))}
            </div>
          )}
          {copy.solution.closingParagraphs && copy.solution.closingParagraphs.length > 0 && (
            <div className="space-y-4 max-w-3xl mt-8">
              {copy.solution.closingParagraphs.map((p) => (
                <BlogRichText
                  key={p.slice(0, 48)}
                  text={p}
                  className="text-slate-300 text-sm sm:text-base leading-relaxed"
                />
              ))}
            </div>
          )}
        </section>

        {/* Product demo video — after solution, before feature grid */}
        {copy.showcaseVideo ? (
          <SeoLandingShowcaseVideo
            src={copy.showcaseVideo.src}
            poster={copy.showcaseVideo.poster}
            title={copy.showcaseVideo.title}
            caption={copy.showcaseVideo.caption}
          />
        ) : null}

        {/* Features */}
        <section className="mb-16 sm:mb-20" aria-labelledby="features-heading">
          <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80 mb-3">{ui.featuresLabel}</p>
          <h2 id="features-heading" className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-8">
            {copy.eyebrow}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {copy.features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 flex flex-col gap-3 hover:border-brand-amber/25 transition-colors"
              >
                <h3 className="font-display font-bold text-lg text-white">{feat.title}</h3>
                <BlogRichText
                  text={feat.description}
                  className="text-sm text-slate-400 leading-relaxed flex-1"
                />
                {feat.benefit ? (
                  <p className="text-xs text-brand-amber/90 font-medium">{feat.benefit}</p>
                ) : null}
                <Link
                  href={feat.linkHref}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-amber hover:text-amber-300 mt-1"
                >
                  {feat.linkLabel}
                  <ArrowRight size={12} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {copy.pricing && (
          <section className="mb-16 sm:mb-20 max-w-3xl" aria-labelledby="pricing-heading">
            <h2
              id="pricing-heading"
              className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-5"
            >
              {copy.pricing.title}
            </h2>
            <div className="space-y-4">
              {copy.pricing.paragraphs.map((p) => (
                <BlogRichText
                  key={p.slice(0, 48)}
                  text={p}
                  className="text-slate-300 text-sm sm:text-base leading-relaxed"
                />
              ))}
            </div>
          </section>
        )}

        {/* How it works */}
        <section className="mb-16 sm:mb-20" aria-labelledby="how-heading">
          <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80 mb-3">{ui.howItWorksLabel}</p>
          <h2 id="how-heading" className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-8">
            {copy.howItWorks.title}
          </h2>
          {copy.howItWorksImage ? (
            <SeoLandingHowItWorksFigure
              src={copy.howItWorksImage.src}
              alt={copy.howItWorksImage.alt}
              caption={copy.howItWorksImage.caption}
              width={copy.howItWorksImage.width}
              height={copy.howItWorksImage.height}
            />
          ) : null}
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {copy.howItWorks.steps.map((step, i) => (
              <li
                key={step.title}
                className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col gap-2"
              >
                <span className="font-mono text-[10px] text-brand-amber/80">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display font-bold text-sm text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Use cases */}
        <section className="mb-16 sm:mb-20" aria-labelledby="usecases-heading">
          <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80 mb-3">{ui.useCasesLabel}</p>
          <h2 id="usecases-heading" className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-8">
            {copy.useCases.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {copy.useCases.items.map((uc) => (
              <div key={uc.title} className="rounded-xl border border-slate-800 bg-slate-900/40 px-5 py-4">
                <h3 className="font-semibold text-sm text-white mb-1.5">{uc.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{uc.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Trust */}
        <section className="mb-16 sm:mb-20 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8" aria-labelledby="trust-heading">
          <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80 mb-2">{ui.trustEyebrow}</p>
          <h2 id="trust-heading" className="font-display font-bold text-xl sm:text-2xl text-white mb-5">
            {ui.trustTitle}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ui.trustBullets.map((b) => (
              <li key={b} className="flex gap-2.5 items-start text-sm text-slate-300">
                <CheckCircle size={16} className="text-brand-amber shrink-0 mt-0.5" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section className="mb-16 sm:mb-20 max-w-3xl" aria-labelledby="faq-heading">
          <p className="text-[11px] font-mono uppercase tracking-widest text-brand-amber/80 mb-3">{ui.faqLabel}</p>
          <h2 id="faq-heading" className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight mb-6">
            {ui.faqLabel}
          </h2>
          <div className="space-y-3">
            {copy.faqs.map((faq) => (
              <details
                key={faq.q}
                className="rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3 group"
              >
                <summary className="cursor-pointer text-sm font-semibold text-slate-100 list-none flex items-center justify-between gap-3">
                  {faq.q}
                  <span className="text-slate-500 group-open:rotate-45 transition-transform text-lg leading-none shrink-0">
                    +
                  </span>
                </summary>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom CTA + related */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-slate-800 lg:items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <CtaRow ui={ui} showTrust />
          </div>
          {relatedFromConfig.length > 0 && (
            <aside className="lg:col-span-5 space-y-4">
              <h2 className="font-display font-bold text-sm text-slate-200 uppercase tracking-wider">
                {ui.relatedSolutions}
              </h2>
              <div className="space-y-2">
                {relatedFromConfig.map((link) => {
                  const relSlug = link.href.replace(/^\//, "").split("/")[0];
                  const relDef = getSeoLandingBySlug(relSlug);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      title={link.title}
                      className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-brand-amber/30 px-4 py-3 transition-colors"
                    >
                      <LandingIcon
                        name={relDef?.icon || "Sparkles"}
                        className="text-brand-amber shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{link.anchor}</p>
                        <p className="text-[11px] text-slate-500 truncate">{link.title}</p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </aside>
          )}
        </div>
        </div>
      </article>
    </MarketingShell>
  );
}
