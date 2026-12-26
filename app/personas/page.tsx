import type { Metadata } from "next";
import { MarketingPageView } from "@/src/components/MarketingSite";
import PageBreadcrumbJsonLd from "@/src/components/PageBreadcrumbJsonLd";
import { buildPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  return buildPageMetadata("personas", resolveSeoLanguage(lang));
}

export default function PersonasRoute() {
  return (
    <>
      <MarketingPageView page="personas" />
      <PageBreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Who It's For", path: "/personas" },
        ]}
      />
    </>
  );
}
