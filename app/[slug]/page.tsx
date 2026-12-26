import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingPage } from "@/src/components/SeoLandingPage";
import {
  SEO_LANDING_SLUGS,
  getSeoLandingBySlug,
  isSeoLandingSlug,
} from "@/src/content/seoLandings/registry";
import { getSeoLandingCopy } from "@/src/content/seoLandings";
import { SITE_URL, buildCustomPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";
import type { SeoLandingSlug } from "@/src/content/seoLandings/types";
import {
  breadcrumbSchema,
  organizationRef,
  schemaLanguage,
  softwareApplicationJsonLd,
  softwareRef,
  websiteRef,
} from "@/src/utils/jsonLd";

type LandingRouteProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};

export async function generateStaticParams() {
  return SEO_LANDING_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: LandingRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await searchParams;
  if (!isSeoLandingSlug(slug)) {
    return {
      title: "Not Found | TidyFlow",
      robots: { index: false, follow: false },
      alternates: { canonical: null },
    };
  }

  const language = resolveSeoLanguage(lang);
  const copy = getSeoLandingCopy(slug, language);
  return buildCustomPageMetadata({
    title: copy.seoTitle,
    description: copy.seoDescription,
    keywords: copy.keywords,
    canonicalPath: `/${slug}`,
    language,
  });
}

export default async function SeoLandingRoute({ params, searchParams }: LandingRouteProps) {
  const { slug } = await params;
  const { lang } = await searchParams;
  if (!isSeoLandingSlug(slug)) notFound();

  const language = resolveSeoLanguage(lang);
  const copy = getSeoLandingCopy(slug as SeoLandingSlug, language);
  const def = getSeoLandingBySlug(slug)!;
  const pageUrl = `${SITE_URL}/${slug}`;
  const inLanguage = schemaLanguage(language);

  const breadcrumbItems = def.isPillar
    ? [
        { name: "Home", path: "/" },
        { name: copy.navLabel, path: `/${slug}` },
      ]
    : [
        { name: "Home", path: "/" },
        { name: "Cleaning company software", path: "/cleaning-company-software" },
        { name: copy.navLabel, path: `/${slug}` },
      ];

  const webPage = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    name: copy.seoTitle,
    description: copy.seoDescription,
    url: pageUrl,
    inLanguage,
    isPartOf: websiteRef(),
    about: softwareRef(),
    publisher: organizationRef(),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  const softwareSchema = softwareApplicationJsonLd({
    name: `TidyFlow — ${copy.navLabel}`,
    description: copy.seoDescription,
    url: pageUrl,
    inLanguage,
  });

  return (
    <>
      <SeoLandingPage slug={slug as SeoLandingSlug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbItems)) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
    </>
  );
}
