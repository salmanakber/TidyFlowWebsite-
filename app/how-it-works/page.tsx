import type { Metadata } from "next";
import { MarketingPageView } from "@/src/components/MarketingSite";
import PageBreadcrumbJsonLd from "@/src/components/PageBreadcrumbJsonLd";
import { buildPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  return buildPageMetadata("how-it-works", resolveSeoLanguage(lang));
}

export default function HowItWorksRoute() {
  return (
    <>
      <MarketingPageView page="how-it-works" />
      <PageBreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "How It Works", path: "/how-it-works" },
        ]}
      />
    </>
  );
}
