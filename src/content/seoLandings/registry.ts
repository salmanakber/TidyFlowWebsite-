import type { SeoLandingDefinition, SeoLandingSlug } from "./types";

export const SEO_LANDING_SLUGS: SeoLandingSlug[] = [
  "cleaning-company-software",
  "cleaning-management-software",
  "janitorial-software",
  "janitorial-scheduling-software",
  "commercial-cleaning-software",
  "contract-cleaning-software",
  "cleaning-scheduling-software",
  "cleaning-payroll-software",
  "cleaning-inspection-software",
  "cleaning-time-tracking-software",
  "offline-cleaning-software",
  "cleaning-business-software",
  "online-cleaning-booking",
  "cleaning-team-chat",
];

export const SEO_LANDING_DEFINITIONS: SeoLandingDefinition[] = [
  {
    slug: "cleaning-company-software",
    icon: "Building2",
    isPillar: true,
    targetKeyword: "cleaning company software",
    related: [
      "cleaning-management-software",
      "janitorial-software",
      "janitorial-scheduling-software",
      "commercial-cleaning-software",
      "contract-cleaning-software",
      "cleaning-scheduling-software",
      "cleaning-payroll-software",
      "cleaning-inspection-software",
      "cleaning-time-tracking-software",
      "offline-cleaning-software",
    ],
  },
  {
    slug: "cleaning-management-software",
    icon: "LayoutDashboard",
    targetKeyword: "cleaning management software",
    related: ["cleaning-company-software", "cleaning-scheduling-software", "cleaning-business-software"],
  },
  {
    slug: "janitorial-software",
    icon: "Sparkles",
    targetKeyword: "janitorial software",
    related: [
      "janitorial-scheduling-software",
      "offline-cleaning-software",
      "cleaning-inspection-software",
      "cleaning-scheduling-software",
      "cleaning-company-software",
    ],
  },
  {
    slug: "janitorial-scheduling-software",
    icon: "CalendarDays",
    targetKeyword: "janitorial scheduling software",
    related: [
      "janitorial-software",
      "cleaning-scheduling-software",
      "offline-cleaning-software",
      "cleaning-payroll-software",
      "cleaning-company-software",
    ],
  },
  {
    slug: "commercial-cleaning-software",
    icon: "Building",
    targetKeyword: "commercial cleaning software",
    related: [
      "contract-cleaning-software",
      "cleaning-scheduling-software",
      "cleaning-company-software",
    ],
  },
  {
    slug: "contract-cleaning-software",
    icon: "FileCheck",
    targetKeyword: "contract cleaning software",
    related: [
      "commercial-cleaning-software",
      "cleaning-scheduling-software",
      "cleaning-inspection-software",
      "cleaning-company-software",
    ],
  },
  {
    slug: "cleaning-scheduling-software",
    icon: "CalendarDays",
    targetKeyword: "cleaning scheduling software",
    related: [
      "janitorial-scheduling-software",
      "janitorial-software",
      "cleaning-company-software",
    ],
  },
  {
    slug: "cleaning-payroll-software",
    icon: "Wallet",
    targetKeyword: "cleaning payroll software",
    related: ["cleaning-company-software"],
  },
  {
    slug: "cleaning-inspection-software",
    icon: "ClipboardCheck",
    targetKeyword: "cleaning inspection software",
    related: ["offline-cleaning-software", "janitorial-software", "cleaning-company-software"],
  },
  {
    slug: "cleaning-time-tracking-software",
    icon: "Clock",
    targetKeyword: "cleaning time tracking software",
    related: ["cleaning-payroll-software", "offline-cleaning-software", "cleaning-company-software"],
  },
  {
    slug: "offline-cleaning-software",
    icon: "WifiOff",
    targetKeyword: "offline cleaning software",
    related: ["janitorial-software", "cleaning-scheduling-software", "cleaning-company-software"],
  },
  {
    slug: "cleaning-business-software",
    icon: "TrendingUp",
    targetKeyword: "cleaning business software",
    related: ["cleaning-company-software", "cleaning-management-software", "cleaning-payroll-software"],
  },
  {
    slug: "online-cleaning-booking",
    icon: "CalendarDays",
    targetKeyword: "online cleaning booking",
    related: [
      "cleaning-company-software",
      "cleaning-scheduling-software",
      "cleaning-business-software",
      "cleaning-team-chat",
    ],
  },
  {
    slug: "cleaning-team-chat",
    icon: "MessagesSquare",
    targetKeyword: "cleaning team chat",
    related: [
      "janitorial-software",
      "cleaning-company-software",
      "online-cleaning-booking",
      "cleaning-scheduling-software",
    ],
  },
];

export function getSeoLandingBySlug(slug: string): SeoLandingDefinition | undefined {
  return SEO_LANDING_DEFINITIONS.find((d) => d.slug === slug);
}

export function isSeoLandingSlug(slug: string): slug is SeoLandingSlug {
  return SEO_LANDING_SLUGS.includes(slug as SeoLandingSlug);
}
