import type { Metadata } from "next";
import AiWorkforcePage from "@/src/components/AiWorkforcePage";
import PageBreadcrumbJsonLd from "@/src/components/PageBreadcrumbJsonLd";
import { buildCustomPageMetadata, getExtraPageSeo, resolveSeoLanguage } from "@/src/utils/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const language = resolveSeoLanguage(lang);
  const extra = getExtraPageSeo("ai-workforce", language);
  return buildCustomPageMetadata({
    ...extra,
    canonicalPath: "/ai-workforce",
    language,
  });
}

export default function AiWorkforceRoute() {
  return (
    <>
      <AiWorkforcePage />
      <PageBreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "AI Workforce", path: "/ai-workforce" },
        ]}
      />
    </>
  );
}
