import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Crown, Sparkles } from "lucide-react";
import { BLOG_SLUG_REDIRECTS, getAllPosts, getPostBySlug } from "@/src/content/blogPosts";
import { SITE_URL, buildCustomPageMetadata, OG_IMAGE, resolveSeoLanguage } from "@/src/utils/seo";
import { BlogArticleNav } from "@/src/components/BlogArticleNav";
import { BlogRichText } from "@/src/components/BlogRichText";
import { SUBSCRIBE_BASE_URL } from "@/src/config/appLinks";

type BlogPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params, searchParams }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await searchParams;
  const language = resolveSeoLanguage(lang);
  const post = getPostBySlug(slug);
  if (!post) {
    return {
      title: "Blog Post Not Found | TidyFlow",
      robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
      alternates: { canonical: null },
    };
  }

  const shell = buildCustomPageMetadata({
    title: post.metaTitle,
    description: post.excerpt,
    keywords: post.keywords.join(", "),
    canonicalPath: `/blog/${post.slug}`,
    language,
  });

  return {
    ...shell,
    openGraph: {
      ...shell.openGraph,
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      title: post.metaTitle,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.publishedAt,
      authors: [post.author],
      siteName: "TidyFlow",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@tidyflowapp",
      title: post.metaTitle,
      description: post.excerpt,
      images: [OG_IMAGE],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;

  if (BLOG_SLUG_REDIRECTS[slug]) {
    redirect(`/blog/${BLOG_SLUG_REDIRECTS[slug]}`);
  }

  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  const cta = post.cta || {
    title: "Want this in your operation?",
    body: "Book a TidyFlow demo and get a practical rollout plan — offline field app, GPS proof, scheduling, and payroll from verified hours.",
    primaryHref: "/contact",
    primaryLabel: "Book Demo",
    secondaryHref: "/pricing",
    secondaryLabel: "See pricing",
  };

  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    author: {
      "@type": "Organization",
      name: post.author,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "TidyFlow",
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${post.slug}`,
    },
    image: OG_IMAGE,
    keywords: post.keywords.join(", "),
    inLanguage: "en",
    isPartOf: {
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: "TidyFlow Blog",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_URL}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <article className="relative isolate min-h-screen overflow-hidden bg-slate-950 pt-20 text-slate-100 sm:pt-24 pb-16 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-brand-amber/[0.09] blur-3xl" />
        <div className="absolute top-[50%] -left-20 h-64 w-64 rounded-full bg-sky-500/[0.06] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <BlogArticleNav currentTitle={post.metaTitle} />

        <header className="mt-2 max-w-4xl space-y-4">
          <p className="text-[11px] text-slate-400 sm:text-xs">
            <time dateTime={post.publishedAt}>
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>{" "}
            · {post.readTime} · {post.author}
          </p>
          <h1 className="font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="text-base leading-relaxed text-slate-300 sm:text-lg">{post.excerpt}</p>
        </header>

        <div className="mt-10 max-w-4xl space-y-10 sm:mt-12 sm:space-y-12">
          {post.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <BlogRichText
                  key={paragraph.slice(0, 48)}
                  text={paragraph}
                  className="text-[15px] leading-8 text-slate-300 sm:text-base"
                />
              ))}
            </section>
          ))}
        </div>

        {post.relatedSolutions && post.relatedSolutions.length > 0 && (
          <nav
            className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/40 p-5 sm:mt-14 sm:p-6"
            aria-label="Related solutions"
          >
            <h2 className="mb-3 font-display text-base font-bold text-white sm:text-lg">
              Related TidyFlow solutions
            </h2>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {post.relatedSolutions.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-xl border border-slate-800 bg-slate-950/50 px-3 py-2.5 text-sm font-semibold text-brand-amber transition-colors hover:border-brand-amber/40 hover:bg-slate-900"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <aside className="relative mt-12 overflow-hidden rounded-3xl border border-brand-amber/35 bg-slate-900/70 p-6 shadow-[0_30px_80px_-42px_rgba(245,158,11,0.65)] sm:mt-14 sm:p-8">
          <div aria-hidden className="pointer-events-none absolute -right-6 -top-8 text-brand-amber/15">
            <Crown size={120} strokeWidth={1} />
          </div>
          <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold text-white sm:text-xl">
                <Sparkles size={18} className="shrink-0 text-brand-amber" aria-hidden />
                {cta.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{cta.body}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link
                href={cta.primaryHref}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-amber px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-brand-amber/90"
              >
                <Sparkles size={15} aria-hidden />
                {cta.primaryLabel}
              </Link>
              {cta.primaryLabel !== "Start free trial" && (
                <a
                  href={SUBSCRIBE_BASE_URL}
                  className="inline-flex items-center rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-amber/50"
                >
                  Start free trial
                </a>
              )}
              {cta.secondaryHref && cta.secondaryLabel && (
                <Link
                  href={cta.secondaryHref}
                  className="inline-flex items-center rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-brand-amber/50"
                >
                  {cta.secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </aside>

        {related.length > 0 && (
          <section className="mt-12 border-t border-slate-800 pt-8 sm:mt-14">
            <h2 className="mb-4 font-display text-lg font-bold text-white sm:text-xl">Related guides</h2>
            <ul className="grid gap-3 sm:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="block h-full rounded-2xl border border-slate-800 bg-slate-900/30 p-4 transition-colors hover:border-brand-amber/40"
                  >
                    <span className="text-sm font-semibold text-white sm:text-base">{item.title}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-slate-400 line-clamp-3 sm:text-sm">
                      {item.excerpt}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(postSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </article>
  );
}
