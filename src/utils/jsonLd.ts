import { SITE_URL, OG_IMAGE } from "./seo";
import { SOCIAL_SAME_AS } from "../config/appLinks";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SOFTWARE_ID = `${SITE_URL}/#software`;

export const SOFTWARE_OPERATING_SYSTEM = "Web, iOS, Android, Windows, macOS";

export const PLAN_PRICING = {
  startup: { name: "Startup", price: "29" },
  standard: { name: "Standard", price: "79" },
  premium: { name: "Premium", price: "149" },
} as const;

export const AGGREGATE_OFFER_DESCRIPTION =
  "14-day free trial · Startup $29/month · Standard $79/month · Premium $149/month";

export function schemaLanguage(language: string) {
  if (language === "cn") return "zh-CN";
  if (language === "no") return "nb";
  return language;
}

export function withSchemaContext<T extends object>(node: T) {
  return { "@context": "https://schema.org", ...node };
}

export function organizationRef() {
  return { "@id": ORGANIZATION_ID };
}

/** Article/Blog publisher fields plus the canonical Organization @id. */
export function organizationPublisher() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "TidyFlow",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
    },
  };
}

export function softwareRef() {
  return { "@id": SOFTWARE_ID };
}

export function websiteRef() {
  return { "@id": WEBSITE_ID };
}

export function aggregateOfferSchema() {
  return {
    "@type": "AggregateOffer",
    lowPrice: PLAN_PRICING.startup.price,
    highPrice: PLAN_PRICING.premium.price,
    priceCurrency: "USD",
    offerCount: 3,
    description: AGGREGATE_OFFER_DESCRIPTION,
    url: `${SITE_URL}/pricing`,
    offers: [
      {
        "@type": "Offer",
        name: PLAN_PRICING.startup.name,
        price: PLAN_PRICING.startup.price,
        priceCurrency: "USD",
        description: "Startup plan, $29/month",
        url: `${SITE_URL}/pricing`,
      },
      {
        "@type": "Offer",
        name: PLAN_PRICING.standard.name,
        price: PLAN_PRICING.standard.price,
        priceCurrency: "USD",
        description: "Standard plan, $79/month",
        url: `${SITE_URL}/pricing`,
      },
      {
        "@type": "Offer",
        name: PLAN_PRICING.premium.name,
        price: PLAN_PRICING.premium.price,
        priceCurrency: "USD",
        description: "Premium plan, $149/month",
        url: `${SITE_URL}/pricing`,
      },
    ],
  };
}

export function organizationSchema() {
  return {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "TidyFlow",
    legalName: "TidyFlow Operations Ltd",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: OG_IMAGE,
    email: "hello@tidyflowapp.com",
    description:
      "All-in-one cleaning company software: offline field app, GPS geofencing, Google Sheets sync, QuickBooks and Xero invoices, Google Calendar, branded booking embed, task chat, payroll, and client proof for janitorial teams.",
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Salman Akber",
    },
    sameAs: [...SOCIAL_SAME_AS],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "hello@tidyflowapp.com",
      url: `${SITE_URL}/contact`,
      availableLanguage: [
        "English",
        "Portuguese",
        "Spanish",
        "Arabic",
        "Chinese",
        "French",
        "German",
        "Polish",
        "Norwegian",
        "Swedish",
        "Italian",
      ],
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "TidyFlow",
    description:
      "Cleaning operations software for commercial and residential cleaning companies worldwide.",
    publisher: organizationRef(),
    inLanguage: ["en", "pt", "es", "fr", "de", "pl", "nb", "sv", "it", "ar", "zh-CN"],
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/documentation?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function softwareApplicationSchema(options?: {
  name?: string;
  description?: string;
  url?: string;
  featureList?: string[];
  inLanguage?: string;
}) {
  const pageUrl = options?.url || SITE_URL;
  const isCanonical = pageUrl === SITE_URL;
  return {
    "@type": "SoftwareApplication",
    "@id": isCanonical ? SOFTWARE_ID : `${pageUrl}#software`,
    name: options?.name || "TidyFlow",
    applicationCategory: "BusinessApplication",
    operatingSystem: SOFTWARE_OPERATING_SYSTEM,
    url: pageUrl,
    ...(options?.description ? { description: options.description } : {}),
    ...(options?.inLanguage ? { inLanguage: options.inLanguage } : {}),
    offers: aggregateOfferSchema(),
    ...(options?.featureList ? { featureList: options.featureList } : {}),
    screenshot: OG_IMAGE,
    publisher: organizationRef(),
    ...(!isCanonical ? { isPartOf: softwareRef() } : {}),
  };
}

export function softwareApplicationJsonLd(options?: {
  name?: string;
  description?: string;
  url?: string;
  featureList?: string[];
  inLanguage?: string;
}) {
  return withSchemaContext(softwareApplicationSchema(options));
}

export function breadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function getSiteJsonLdGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organizationSchema(),
      websiteSchema(),
      softwareApplicationSchema({
        featureList: [
          "Offline cleaning field app",
          "GPS geofenced on-site verification",
          "Offline GPS location queue",
          "Two-way Google Sheets sync",
          "QuickBooks Online invoice sync",
          "Xero invoice sync",
          "Google Calendar job sync",
          "Integrations hub (Sheets, QuickBooks, Xero, Calendar, Maps)",
          "Branded customer booking website embed",
          "Per-task team chat with voice notes",
          "Company announcements",
          "AI cleaner dispatch recommendations",
          "AI job setup assistant",
          "Revenue AI profit analysis",
          "Smart address autocomplete by country",
          "Supplies tracking per job",
          "Self-serve billing and plan usage meters",
          "Payroll from verified hours",
          "Before/after photo proof for clients",
          "SOS lone-worker safety alerts",
          "Branded PDF client reports",
        ],
      }),
    ],
  };
}

export function compactJsonLd<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}
