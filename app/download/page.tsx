import type { Metadata } from "next";
import DownloadPage from "@/src/components/DownloadPage";
import PageBreadcrumbJsonLd from "@/src/components/PageBreadcrumbJsonLd";
import { buildCustomPageMetadata, getExtraPageSeo, resolveSeoLanguage } from "@/src/utils/seo";

type DownloadProps = {
  searchParams: Promise<{ lang?: string }>;
};

export async function generateMetadata({ searchParams }: DownloadProps): Promise<Metadata> {
  const { lang } = await searchParams;
  const language = resolveSeoLanguage(lang);
  const extra = getExtraPageSeo("download", language);
  return buildCustomPageMetadata({
    ...extra,
    canonicalPath: "/download",
    language,
  });
}

export default function DownloadRoute() {
  return (
    <>
      <DownloadPage />
      <PageBreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Download", path: "/download" },
        ]}
      />
    </>
  );
}
