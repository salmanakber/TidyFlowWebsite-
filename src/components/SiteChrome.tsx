"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Header from "./Header";
import Footer from "./Footer";
import TidyBotWidget from "./TidyBotWidget";
import CookieConsentBanner from "./CookieConsentBanner";
import { useSite } from "../context/SiteContext";
import { applySeoMeta, getExtraPageSeo, getSeoMeta, pageFromPath } from "../utils/seo";
import { getFeatureBySlug, getFeatureCopy, getWhatsNewIndexSeo } from "../content/newFeatures";
import { isSeoLandingSlug } from "../content/seoLandings/registry";
import { getSeoLandingCopy } from "../content/seoLandings";

const KNOWN_MARKETING_ROOTS = new Set([
  "home",
  "features",
  "pricing",
  "integrations",
  "contact",
  "personas",
  "how-it-works",
  "documentation",
  "blog",
  "careers",
  "download",
  "ai-workforce",
  "whats-new",
  "best-commercial-cleaning-software",
]);

function applyNotFoundRobotsMeta() {
  if (typeof document === "undefined") return;
  let robots = document.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
  if (!robots) {
    robots = document.createElement("meta");
    robots.setAttribute("name", "robots");
    document.head.appendChild(robots);
  }
  robots.setAttribute("content", "noindex, nofollow");
  document.querySelectorAll('link[rel="canonical"]').forEach((n) => n.remove());
}

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const { language, setLanguage, theme, setTheme, setDocJumpChapter } = useSite();

  const seoPage = pageFromPath(pathname);
  const activeTab = seoPage === "documentation" ? "documentation" : "marketing";
  const pathParts = pathname.replace(/^\/+|\/+$/g, "").split("/").filter(Boolean);
  const pathPageId = pathParts[0] || "home";
  const whatsNewSlug = pathPageId === "whats-new" && pathParts[1] ? pathParts[1] : null;
  const marketingPage =
    seoPage === "documentation"
      ? "home"
      : ["blog", "careers", "download", "ai-workforce", "whats-new"].includes(pathPageId)
        ? pathPageId
        : seoPage === "home"
          ? "home"
          : seoPage;

  const tidyBotPageContext =
    activeTab === "documentation"
      ? "documentation"
      : whatsNewSlug
        ? `marketing:whats-new:${whatsNewSlug}`
        : `marketing:${marketingPage}`;

  const isRTL = language === "ar";
  const themeClass = theme === "light" ? "light-mode" : theme === "dark" ? "dark-mode" : "system-mode";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("light-mode", "dark-mode", "system-mode");
    root.classList.add(themeClass);
    const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
    root.style.colorScheme = theme === "light" || (theme === "system" && prefersLight) ? "light" : "dark";
  }, [themeClass, theme]);

  useEffect(() => {
    // Instant jump — smooth scroll made route changes feel stuck/laggy
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (pathPageId === "blog") {
      const slug = pathParts[1];
      if (slug) return;
      const extra = getExtraPageSeo("blog", language);
      applySeoMeta({ ...extra, canonicalPath: "/blog" }, language);
      return;
    }
    if (pathPageId === "careers") {
      const extra = getExtraPageSeo("careers", language);
      applySeoMeta({ ...extra, canonicalPath: "/careers" }, language);
      return;
    }
    if (pathPageId === "download") {
      const extra = getExtraPageSeo("download", language);
      applySeoMeta({ ...extra, canonicalPath: "/download" }, language);
      return;
    }
    if (pathPageId === "ai-workforce") {
      const extra = getExtraPageSeo("ai-workforce", language);
      applySeoMeta({ ...extra, canonicalPath: "/ai-workforce" }, language);
      return;
    }
    if (whatsNewSlug) {
      const feature = getFeatureBySlug(whatsNewSlug);
      if (!feature) return;
      const copy = getFeatureCopy(feature.slug, language);
      applySeoMeta(
        {
          title: copy.seoTitle,
          description: copy.seoDescription,
          keywords: copy.keywords,
          canonicalPath: `/whats-new/${feature.slug}`,
        },
        language
      );
      return;
    }
    if (pathPageId === "whats-new") {
      const extra = getWhatsNewIndexSeo(language);
      applySeoMeta({ ...extra, canonicalPath: "/whats-new" }, language);
      return;
    }
    if (isSeoLandingSlug(pathPageId)) {
      const copy = getSeoLandingCopy(pathPageId, language);
      applySeoMeta(
        {
          title: copy.seoTitle,
          description: copy.seoDescription,
          keywords: copy.keywords,
          canonicalPath: `/${pathPageId}`,
        },
        language
      );
      return;
    }
    // Unknown paths (real 404s): never apply home/index metadata or a homepage canonical.
    if (pathPageId && !KNOWN_MARKETING_ROOTS.has(pathPageId) && !isSeoLandingSlug(pathPageId)) {
      applyNotFoundRobotsMeta();
      return;
    }
    applySeoMeta(getSeoMeta(activeTab, marketingPage, language), language);
  }, [language, pathname, activeTab, marketingPage, pathPageId, whatsNewSlug]);

  return (
    <div
      className={`min-h-screen flex flex-col justify-between transition-colors duration-300 ${themeClass}`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      <Header
        activeTab={activeTab}
        marketingPage={marketingPage}
        language={language}
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />

      <main className="flex-1">{children}</main>

      <TidyBotWidget
        language={language}
        pageContext={tidyBotPageContext}
        onChapterLink={(chapterId) => {
          setDocJumpChapter(chapterId);
          router.push(`/documentation?chapter=${encodeURIComponent(chapterId)}`);
        }}
      />

      <Footer language={language} />
      <CookieConsentBanner />
    </div>
  );
}
