"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Mail, Globe, Shield, Scale, ChevronRight, Linkedin, Smartphone } from "lucide-react";
import { getMarketingTranslation } from "../utils/marketingTranslations";
import { LINKEDIN_URL, FACEBOOK_URL } from "../config/appLinks";
import { getSeoLandingNavLabel } from "../content/seoLandings";
import { isSeoLandingSlug } from "../content/seoLandings/registry";
import { LINKS, SOLUTIONS_NAV } from "../lib/internalLinks";
import AppStoreButtons from "./AppStoreButtons";

interface FooterProps {
  language: string;
}

function FacebookIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M24 12.073C24 5.404 18.627 0 12 0S0 5.404 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953h-1.513c-1.491 0-1.956.928-1.956 1.874v2.25h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z" />
    </svg>
  );
}

function ColumnTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-display font-bold text-xs text-slate-100 uppercase tracking-widest border-l-2 border-brand-amber pl-2.5">
      {children}
    </p>
  );
}

export default function Footer({ language }: FooterProps) {
  const getT = (key: string) => getMarketingTranslation(key, language);

  const solutionLinks = [
    ...SOLUTIONS_NAV.map((link) => {
      const slug = link.href.slice(1);
      const label = isSeoLandingSlug(slug) ? getSeoLandingNavLabel(slug, language) : link.anchor;
      return { href: link.href, title: link.title, label };
    }),
    {
      href: LINKS.bestCommercialCleaningSoftware.href,
      title: LINKS.bestCommercialCleaningSoftware.title,
      label: LINKS.bestCommercialCleaningSoftware.anchor,
    },
  ];

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-12 sm:pt-16 lg:pt-20 pb-8 sm:pb-10 text-left relative overflow-hidden">
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[250px] bg-brand-amber/[0.02] rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main link columns — Solutions gets extra width */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 border-b border-slate-900 pb-10 sm:pb-14 mb-8 sm:mb-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-12 lg:col-span-3 space-y-4 sm:space-y-5">
            <Link href="/" className="cursor-pointer inline-block transition-transform hover:scale-[1.01]">
              <Logo size={36} />
            </Link>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">{getT("footerDesc")}</p>
            <div className="space-y-3 pt-1 text-xs">
              <div className="flex items-center gap-2.5">
                <Globe size={13} className="text-brand-amber animate-pulse" />
                <span>{getT("footerCloudOps")}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={13} className="text-brand-amber" />
                <a href="mailto:hello@tidyflowapp.com" className="hover:text-white transition-colors">
                  hello@tidyflowapp.com
                </a>
              </div>
            </div>
            <div className="pt-1 space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500">{getT("followUs")}</p>
              <div className="flex items-center gap-2.5">
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="TidyFlow on LinkedIn"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-[#0A66C2] hover:border-slate-700 transition-colors"
                >
                  <Linkedin size={15} />
                </a>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="TidyFlow on Facebook (@tidyflowapp)"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-[#1877F2] hover:border-slate-700 transition-colors"
                >
                  <FacebookIcon size={15} />
                </a>
              </div>
            </div>
          </div>

          {/* Product / explore */}
          <div className="space-y-4 md:col-span-4 lg:col-span-2">
            <ColumnTitle>{getT("sitemapPages")}</ColumnTitle>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm">
              <Link href="/" className="hover:text-brand-amber transition-colors">
                {getT("footerHome")}
              </Link>
              <Link href="/features" className="hover:text-brand-amber transition-colors">
                {getT("footerFeatures")}
              </Link>
              <Link href="/ai-workforce" className="hover:text-brand-amber transition-colors">
                AI Workforce
              </Link>
              <Link href="/whats-new" className="hover:text-brand-amber transition-colors">
                {getT("footerWhatsNew")}
              </Link>
              <Link href="/pricing" className="hover:text-brand-amber transition-colors">
                {getT("footerPricing")}
              </Link>
              <Link href="/download" className="hover:text-brand-amber transition-colors">
                Download
              </Link>
              <Link href="/integrations" className="hover:text-brand-amber transition-colors">
                Integrations
              </Link>
              <Link href="/online-cleaning-booking" className="hover:text-brand-amber transition-colors">
                Online booking
              </Link>
              <Link href="/how-it-works" className="hover:text-brand-amber transition-colors">
                {getT("footerHowItWorks")}
              </Link>
              <Link href="/contact" className="hover:text-brand-amber transition-colors">
                {getT("footerContactDemo")}
              </Link>
              <Link href="/careers" className="hover:text-brand-amber transition-colors">
                {getT("footerCareers")}
              </Link>
              <Link href="/blog" className="hover:text-brand-amber transition-colors">
                {getT("footerBlog")}
              </Link>
            </div>
          </div>

          {/* Personas */}
          <div className="space-y-4 md:col-span-4 lg:col-span-2">
            <ColumnTitle>{getT("whoItsFor")}</ColumnTitle>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm">
              <Link href="/personas" className="hover:text-brand-amber transition-colors">
                {getT("ownersLabel")}
              </Link>
              <Link href="/personas" className="hover:text-brand-amber transition-colors">
                {getT("managersLabel")}
              </Link>
              <Link href="/personas" className="hover:text-brand-amber transition-colors">
                {getT("cleanersLabel")}
              </Link>
              <Link
                href="/documentation"
                className="text-brand-amber hover:text-white transition-colors flex items-center gap-1 font-semibold pt-1"
              >
                {getT("docPortalLink")} <ChevronRight size={11} />
              </Link>
            </div>
          </div>

          {/* Solutions — wider two-column link grid */}
          <div className="col-span-2 md:col-span-4 lg:col-span-5 space-y-4">
            <ColumnTitle>{getT("footerSolutions")}</ColumnTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm">
              {solutionLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  title={link.title}
                  className="hover:text-brand-amber transition-colors leading-snug"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Download app — full-width band below columns */}
        <section
          aria-labelledby="footer-download-heading"
          className="relative mb-8 sm:mb-10 overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-brand-amber/10 blur-3xl"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl"
            aria-hidden
          />
          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 sm:gap-8 px-5 sm:px-8 py-6 sm:py-8">
            <div className="flex items-start gap-4 min-w-0">
              <div className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-amber/30 bg-brand-amber/10 text-brand-amber">
                <Smartphone size={22} />
              </div>
              <div className="space-y-1.5 min-w-0">
                <p
                  id="footer-download-heading"
                  className="font-display font-bold text-base sm:text-lg text-white tracking-tight"
                >
                  {getT("downloadApp")}
                </p>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
                  {getT("minimumOS")}
                </p>
              </div>
            </div>
            <div className="shrink-0">
              <AppStoreButtons language={language} layout="row" size="md" />
            </div>
          </div>
        </section>

        {/* Legal bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs gap-4 text-slate-500 font-mono">
          <div>
            &copy; {new Date().getFullYear()} {getT("copyright")}
          </div>
          <div className="flex items-center gap-6">
            <button
              type="button"
              className="hover:text-slate-300 flex items-center gap-1.5 cursor-pointer transition-colors focus:outline-none"
              onClick={() => {
                window.open("https://app.tidyflowapp.com/privacy", "_blank");
              }}
            >
              <Shield size={12} /> {getT("privacyPolicy")}
            </button>
            <button
              type="button"
              className="hover:text-slate-300 flex items-center gap-1.5 cursor-pointer transition-colors focus:outline-none"
              onClick={() => {
                window.open("https://app.tidyflowapp.com/terms", "_blank");
              }}
            >
              <Scale size={12} /> {getT("termsOfService")}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
