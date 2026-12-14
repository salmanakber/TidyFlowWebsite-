"use client";

import Link from "next/link";
import { Crown, Sparkles } from "lucide-react";
import { getAllPosts } from "../content/blogPosts";
import { useSite } from "../context/SiteContext";
import { getMarketingTranslation } from "../utils/marketingTranslations";
import { SUBSCRIBE_BASE_URL } from "../config/appLinks";
import { SITE_URL } from "../utils/seo";

const DATE_LOCALES: Record<string, string> = {
  en: "en-US",
  pt: "pt-PT",
  es: "es-ES",
  fr: "fr-FR",
  de: "de-DE",
  pl: "pl-PL",
  no: "nb-NO",
  sv: "sv-SE",
  it: "it-IT",
  ar: "ar",
  cn: "zh-CN",
};

export default function BlogIndexView() {
  const { language } = useSite();
  const mt = (key: string) => getMarketingTranslation(key, language);
  const posts = getAllPosts();
  const dateLocale = DATE_LOCALES[language] || "en-US";

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: mt("blogIndexH1"),
    description: mt("blogIndexSub"),
    url: `${SITE_URL}/blog`,
    inLanguage: language === "cn" ? "zh-CN" : language === "no" ? "nb" : language,
    publisher: {
      "@type": "Organization",
      name: "TidyFlow",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      url: `${SITE_URL}/blog/${post.slug}`,
      keywords: post.keywords.join(", "),
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: mt("footerHome"), item: SITE_URL },
      { "@type": "ListItem", position: 2, name: mt("blogEyebrow"), item: `${SITE_URL}/blog` },
    ],
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-slate-950 pt-20 text-slate-100 sm:pt-24 pb-16 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand-amber/10 blur-3xl" />
        <div className="absolute top-[46%] -right-16 h-72 w-72 rounded-full bg-sky-500/[0.06] blur-3xl" />
      </div>

      <section className="relative mx-auto max-w-7xl space-y-8 px-4 sm:space-y-10 sm:px-6 lg:px-8">
        <header className="max-w-3xl space-y-3 sm:space-y-4">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-brand-amber sm:text-xs">
            <Sparkles size={14} aria-hidden />
            {mt("blogEyebrow")}
          </p>
          <h1 className="font-display text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
            {mt("blogIndexH1")}
          </h1>
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{mt("blogIndexSub")}</p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/35 p-5 shadow-[0_18px_40px_-32px_rgba(0,0,0,0.8)] transition-colors hover:border-brand-amber/35 sm:p-6"
            >
              <p className="mb-2 text-[11px] text-slate-400 sm:text-xs">
                {new Date(post.publishedAt).toLocaleDateString(dateLocale, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}{" "}
                · {post.readTime}
              </p>
              <h2 className="text-lg font-bold leading-snug text-white sm:text-xl">
                <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-brand-amber">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">{post.excerpt}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.keywords.slice(0, 3).map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full border border-slate-700 px-2 py-0.5 text-[10px] text-slate-400 sm:text-[11px]"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="mt-4 inline-flex text-sm font-semibold text-brand-amber hover:text-amber-300"
              >
                {mt("blogReadArticle")}
              </Link>
            </article>
          ))}
        </div>

        <aside className="relative overflow-hidden rounded-3xl border border-brand-amber/35 bg-slate-900/70 p-6 shadow-[0_30px_80px_-42px_rgba(245,158,11,0.65)] sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -right-6 -top-8 text-brand-amber/15">
            <Crown size={120} strokeWidth={1} />
          </div>
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white sm:text-xl">
                <Crown size={20} className="shrink-0 text-brand-amber" aria-hidden />
                {mt("ctaTitle")}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{mt("ctaSub")}</p>
            </div>
            <a
              href={SUBSCRIBE_BASE_URL}
              className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-brand-amber px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-amber/90"
            >
              <Sparkles size={15} aria-hidden />
              {mt("ctaTrialBtn")}
            </a>
          </div>
        </aside>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </div>
  );
}
