import { compactJsonLd, getSiteJsonLdGraph } from "@/src/utils/jsonLd";

/** Server-rendered JSON-LD for crawlers (Organization, WebSite, SoftwareApplication). */
export default function SiteJsonLd() {
  const data = compactJsonLd(getSiteJsonLdGraph());
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
