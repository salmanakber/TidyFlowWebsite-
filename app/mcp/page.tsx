import type { Metadata } from "next";
import McpPage from "@/src/components/McpPage";
import PageBreadcrumbJsonLd from "@/src/components/PageBreadcrumbJsonLd";
import { buildCustomPageMetadata, getExtraPageSeo, resolveSeoLanguage } from "@/src/utils/seo";

type PageProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const language = resolveSeoLanguage(lang);
  const extra = getExtraPageSeo("mcp", language);
  return buildCustomPageMetadata({
    ...extra,
    canonicalPath: "/mcp",
    language,
  });
}

export default function McpRoute() {
  return (
    <>
      <McpPage />
      <PageBreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "ChatGPT & Claude", path: "/mcp" },
        ]}
      />
    </>
  );
}
