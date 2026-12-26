"use client";

import React from "react";
import Link from "next/link";
import Logo from "./Logo";
import { Mail, Globe, Shield, Scale, ChevronRight, Linkedin, Instagram } from "lucide-react";
import { getMarketingTranslation } from "../utils/marketingTranslations";
import { LINKEDIN_URL, FACEBOOK_URL, INSTAGRAM_URL, IOS_APP_URL, ANDROID_APP_URL } from "../config/appLinks";
import { DESKTOP_DOWNLOADS } from "../config/desktopDownloads";
import { getSeoLandingNavLabel } from "../content/seoLandings";
import { isSeoLandingSlug } from "../content/seoLandings/registry";
import { LINKS, SOLUTIONS_NAV } from "../lib/internalLinks";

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

function PlayGlyph({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M3 5.27v13.46c0 .87.8 1.43 1.57 1.05l14.22-7.06c.64-.32.64-1.24 0-1.55L4.57 4.22C3.8 3.84 3 4.4 3 5.27z" />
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

function DownloadTile({
  href,
  label,
  sub,
  icon,
  download,
  external,
}: {
  href: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
  download?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      download={download}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-2.5 py-2 transition-colors hover:border-brand-amber/40 hover:bg-slate-900"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-100">
        {icon}
      </span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[9px] font-medium uppercase tracking-wide text-slate-500">{sub}</span>
        <span className="block truncate text-xs font-semibold text-white">{label}</span>
      </span>
    </a>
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

  const mac = DESKTOP_DOWNLOADS.mac;
  const windows = DESKTOP_DOWNLOADS.windows;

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
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label="TidyFlow on Instagram"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-[#E4405F] hover:border-slate-700 transition-colors"
                >
                  <Instagram size={15} />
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
              <Link href="/mcp" className="hover:text-brand-amber transition-colors">
                ChatGPT & Claude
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

          {/* Solutions — wrapping chips */}
          <div className="col-span-2 md:col-span-4 lg:col-span-5 space-y-3">
            <ColumnTitle>{getT("footerSolutions")}</ColumnTitle>
            <div className="flex flex-wrap gap-2">
              {solutionLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  title={link.title}
                  className="inline-flex max-w-full rounded-full border border-slate-800 bg-slate-900/55 px-2.5 py-1.5 text-[11px] sm:text-xs font-medium leading-snug text-slate-300 transition-colors hover:border-brand-amber/40 hover:bg-brand-amber/5 hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Download app — compact band */}
        <section
          aria-labelledby="footer-download-heading"
          className="relative mb-6 sm:mb-8 overflow-hidden rounded-xl border border-slate-800/90 bg-gradient-to-br from-slate-900 via-slate-900/95 to-slate-950"
        >
          <div
            className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-brand-amber/10 blur-3xl"
            aria-hidden
          />
          <div className="relative flex flex-col gap-3 px-3.5 py-3.5 sm:px-5 sm:py-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="min-w-0 space-y-0.5">
              <p
                id="footer-download-heading"
                className="font-display font-bold text-sm sm:text-base text-white tracking-tight"
              >
                {getT("footerDownloadTitle")}
              </p>
              <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed">
                {getT("footerDownloadBlurb")}{" "}
                <Link href="/download" className="font-semibold text-brand-amber hover:text-amber-300">
                  All downloads
                </Link>
              </p>
            </div>
            <div className="grid w-full grid-cols-2 gap-2 lg:grid-cols-4 lg:w-auto lg:min-w-[28.5rem]">
              <DownloadTile
                href={mac.href}
                download={mac.filename}
                label="macOS"
                sub="Download"
                icon={<AppleGlyph className="h-4 w-4" />}
              />
              <DownloadTile
                href={windows.href}
                download={windows.filename}
                label="Windows"
                sub="Download"
                icon={<WindowsGlyph className="h-4 w-4" />}
              />
              <DownloadTile
                href={IOS_APP_URL}
                external
                label="iPhone"
                sub="App Store"
                icon={<AppleGlyph className="h-4 w-4" />}
              />
              <DownloadTile
                href={ANDROID_APP_URL}
                external
                label="Android"
                sub="Google Play"
                icon={<PlayGlyph className="h-4 w-4" />}
              />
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
