import JsonLdScript from "./JsonLdScript";
import { breadcrumbSchema } from "../utils/jsonLd";

export default function PageBreadcrumbJsonLd({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  return <JsonLdScript data={breadcrumbSchema(items)} />;
}
