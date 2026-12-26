import type { Metadata } from "next";
import { MarketingPageView } from "@/src/components/MarketingSite";
import PageBreadcrumbJsonLd from "@/src/components/PageBreadcrumbJsonLd";
import { buildPageMetadata, resolveSeoLanguage } from "@/src/utils/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  return buildPageMetadata("contact", resolveSeoLanguage(lang));
}

export default function ContactRoute() {
  return (
    <>
      <MarketingPageView page="contact" />
      <PageBreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />
    </>
  );
}
