import type { Metadata } from "next";
import { MarketingPageView } from "@/src/components/MarketingSite";
import PageBreadcrumbJsonLd from "@/src/components/PageBreadcrumbJsonLd";
import { buildPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  return buildPageMetadata("pricing", resolveSeoLanguage(lang));
}

export default function PricingRoute() {
  return (
    <>
      <MarketingPageView page="pricing" />
      <PageBreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ]}
      />
    </>
  );
}
