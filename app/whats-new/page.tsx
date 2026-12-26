import type { Metadata } from "next";
import { WhatsNewIndexPage } from "@/src/components/WhatsNewPages";
import { getWhatsNewIndexSeo, getWhatsNewUi } from "@/src/content/newFeatures";
import { buildCustomPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";
import PageBreadcrumbJsonLd from "@/src/components/PageBreadcrumbJsonLd";

type WhatsNewProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: WhatsNewProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const language = resolveSeoLanguage(lang);
  return buildCustomPageMetadata({
    ...getWhatsNewIndexSeo(language),
    canonicalPath: "/whats-new",
    language,
  });
}

export default async function WhatsNewRoute({ searchParams }: WhatsNewProps) {
  const { lang } = await searchParams;
  const language = resolveSeoLanguage(lang);
  const ui = getWhatsNewUi(language);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: ui.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
  return (
    <>
      <WhatsNewIndexPage />
      <PageBreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "What's New", path: "/whats-new" },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
