import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WhatsNewFeaturePage } from "@/src/components/WhatsNewPages";
import {
  NEW_FEATURE_SLUGS,
  getFeatureBySlug,
  getFeatureCopy,
  type NewFeatureSlug,
} from "@/src/content/newFeatures";
import { getFeaturePageExtra } from "@/src/content/featurePageExtra";
import { SITE_URL, buildCustomPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";
import { breadcrumbSchema, schemaLanguage, softwareApplicationJsonLd } from "@/src/utils/jsonLd";

type FeaturePageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ lang?: string }>;
};

export async function generateStaticParams() {
  return NEW_FEATURE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: FeaturePageProps): Promise<Metadata> {
  const { slug } = await params;
  const { lang } = await searchParams;
  const feature = getFeatureBySlug(slug);
  if (!feature) {
    return {
      title: "Feature Not Found | TidyFlow",
      robots: { index: false, follow: false },
      alternates: { canonical: null },
    };
  }

  const language = resolveSeoLanguage(lang);
  const copy = getFeatureCopy(feature.slug, language);
  return buildCustomPageMetadata({
    title: copy.seoTitle,
    description: copy.seoDescription,
    keywords: copy.keywords,
    canonicalPath: `/whats-new/${feature.slug}`,
    language,
  });
}

export default async function WhatsNewFeatureRoute({ params, searchParams }: FeaturePageProps) {
  const { slug } = await params;
  const { lang } = await searchParams;
  const feature = getFeatureBySlug(slug);
  if (!feature) notFound();

  const language = resolveSeoLanguage(lang);
  const copy = getFeatureCopy(feature.slug, language);
  const extra = getFeaturePageExtra(feature.slug);
  const schema = softwareApplicationJsonLd({
    name: `TidyFlow — ${copy.pillShort}`,
    description: copy.seoDescription,
    url: `${SITE_URL}/whats-new/${feature.slug}`,
    inLanguage: schemaLanguage(language),
    featureList: copy.bullets,
  });

  const breadcrumb = breadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "What's New", path: "/whats-new" },
    { name: copy.pillShort, path: `/whats-new/${feature.slug}` },
  ]);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: extra.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };

  return (
    <>
      <WhatsNewFeaturePage slug={feature.slug as NewFeatureSlug} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
