/**
 * Central internal-link config for the marketing site.
 * Import from here so href + anchor text are not duplicated across components.
 */

export type InternalLink = {
  href: string;
  anchor: string;
  title: string;
};

/** Shared inline link style — brand color, no underline. */
export const INTERNAL_LINK_CLASS =
  "text-brand-amber hover:text-amber-300 font-semibold no-underline";

export const LINKS = {
  home: {
    href: "/",
    anchor: "TidyFlow home",
    title: "TidyFlow — cleaning company software",
  },
  features: {
    href: "/features",
    anchor: "TidyFlow features",
    title: "Explore TidyFlow features",
  },
  aiWorkforce: {
    href: "/ai-workforce",
    anchor: "AI workforce for cleaning companies",
    title: "TidyFlow AI Workforce — named operations agents with Off, Ask, and Auto",
  },
  mcp: {
    href: "/mcp",
    anchor: "ChatGPT and Claude for cleaning operations",
    title: "TidyFlow MCP — run cleaning operations from ChatGPT and Claude",
  },
  integrations: {
    href: "/integrations",
    anchor: "cleaning software integrations",
    title: "TidyFlow integrations for Sheets, Guesty, Airbnb, Gusto, and payroll",
  },
  pricing: {
    href: "/pricing",
    anchor: "pricing",
    title: "TidyFlow plans and pricing",
  },
  howItWorks: {
    href: "/how-it-works",
    anchor: "how it works",
    title: "How TidyFlow works",
  },
  cleaningCompanySoftware: {
    href: "/cleaning-company-software",
    anchor: "cleaning company software",
    title: "Cleaning company software overview",
  },
  janitorialSoftware: {
    href: "/janitorial-software",
    anchor: "janitorial software",
    title: "Janitorial software for facilities teams",
  },
  janitorialSchedulingSoftware: {
    href: "/janitorial-scheduling-software",
    anchor: "janitorial scheduling software",
    title: "Janitorial scheduling software with GPS proof",
  },
  commercialCleaningSoftware: {
    href: "/commercial-cleaning-software",
    anchor: "commercial cleaning software",
    title: "Commercial cleaning software",
  },
  bestCommercialCleaningSoftware: {
    href: "/best-commercial-cleaning-software",
    anchor: "best commercial cleaning software",
    title: "Best commercial cleaning software comparison",
  },
  contractCleaningSoftware: {
    href: "/contract-cleaning-software",
    anchor: "contract cleaning software",
    title: "Contract cleaning software",
  },
  cleaningSchedulingSoftware: {
    href: "/cleaning-scheduling-software",
    anchor: "cleaning scheduling software",
    title: "Cleaning scheduling software",
  },
  cleaningPayrollSoftware: {
    href: "/cleaning-payroll-software",
    anchor: "cleaning payroll software",
    title: "Cleaning payroll software",
  },
  cleaningInspectionSoftware: {
    href: "/cleaning-inspection-software",
    anchor: "cleaning inspection software",
    title: "Cleaning inspection software",
  },
  offlineCleaningSoftware: {
    href: "/offline-cleaning-software",
    anchor: "offline cleaning software",
    title: "Offline cleaning software",
  },
  whatsNewOfflineGps: {
    href: "/whats-new/offline-gps",
    anchor: "offline GPS field app",
    title: "Offline GPS for cleaners",
  },
  whatsNewSmartAddresses: {
    href: "/whats-new/smart-addresses",
    anchor: "geofenced site addresses",
    title: "Smart addresses and geofencing",
  },
  whatsNewIntegrationsHub: {
    href: "/whats-new/integrations-hub",
    anchor: "Google Sheets sync",
    title: "Integrations hub — Sheets and more",
  },
  whatsNewAiSetup: {
    href: "/whats-new/ai-setup",
    anchor: "AI scheduling",
    title: "AI setup and scheduling",
  },
  whatsNewQuickbooks: {
    href: "/whats-new/quickbooks",
    anchor: "QuickBooks invoice sync",
    title: "QuickBooks Online invoice sync",
  },
  whatsNewRevenueAi: {
    href: "/whats-new/revenue-ai",
    anchor: "Revenue AI",
    title: "Revenue AI for cleaning margins",
  },
  whatsNewTaskChat: {
    href: "/whats-new/task-chat",
    anchor: "task chat for cleaning teams",
    title: "Task chat for cleaning teams",
  },
  whatsNewSelfServeBilling: {
    href: "/whats-new/self-serve-billing",
    anchor: "self-serve billing",
    title: "Self-serve billing and plan changes",
  },
  onlineBooking: {
    href: "/online-cleaning-booking",
    anchor: "online cleaning booking widget",
    title: "Online cleaning booking — branded embed for your website",
  },
  cleaningTeamChat: {
    href: "/cleaning-team-chat",
    anchor: "cleaning team chat per job",
    title: "Cleaning team chat — group messaging per task",
  },
  loneWorkerSos: {
    href: "/features",
    anchor: "lone-worker SOS safety",
    title: "Lone-worker SOS — TidyFlow features",
  },
  blogJanitorialTimeTracking: {
    href: "/blog/janitorial-time-tracking-software",
    anchor: "janitorial time tracking software",
    title: "Janitorial time tracking software guide",
  },
  blogCleaningSoftwareBuyingGuide: {
    href: "/blog/cleaning-software-buying-guide",
    anchor: "cleaning software buying guide",
    title: "Cleaning software buying guide",
  },
  blogContractCleaning: {
    href: "/blog/contract-cleaning-software",
    anchor: "contract cleaning software guide",
    title: "Contract cleaning software blog guide",
  },
} as const satisfies Record<string, InternalLink>;

/** Header Solutions dropdown (desktop + mobile). */
export const SOLUTIONS_NAV: InternalLink[] = [
  {
    href: LINKS.cleaningCompanySoftware.href,
    anchor: "Cleaning company software",
    title: LINKS.cleaningCompanySoftware.title,
  },
  {
    href: LINKS.janitorialSoftware.href,
    anchor: "Janitorial software",
    title: LINKS.janitorialSoftware.title,
  },
  {
    href: LINKS.janitorialSchedulingSoftware.href,
    anchor: "Janitorial scheduling",
    title: LINKS.janitorialSchedulingSoftware.title,
  },
  {
    href: LINKS.commercialCleaningSoftware.href,
    anchor: "Commercial cleaning",
    title: LINKS.commercialCleaningSoftware.title,
  },
  {
    href: LINKS.contractCleaningSoftware.href,
    anchor: "Contract cleaning",
    title: LINKS.contractCleaningSoftware.title,
  },
  {
    href: LINKS.cleaningSchedulingSoftware.href,
    anchor: "Scheduling",
    title: LINKS.cleaningSchedulingSoftware.title,
  },
  {
    href: LINKS.cleaningPayrollSoftware.href,
    anchor: "Payroll",
    title: LINKS.cleaningPayrollSoftware.title,
  },
  {
    href: LINKS.cleaningInspectionSoftware.href,
    anchor: "Inspections",
    title: LINKS.cleaningInspectionSoftware.title,
  },
  {
    href: LINKS.offlineCleaningSoftware.href,
    anchor: "Offline cleaning",
    title: LINKS.offlineCleaningSoftware.title,
  },
  {
    href: LINKS.onlineBooking.href,
    anchor: "Online booking",
    title: LINKS.onlineBooking.title,
  },
  {
    href: LINKS.cleaningTeamChat.href,
    anchor: "Team chat",
    title: LINKS.cleaningTeamChat.title,
  },
  {
    href: LINKS.aiWorkforce.href,
    anchor: "AI Workforce",
    title: LINKS.aiWorkforce.title,
  },
];

/**
 * Related / body links per solution page.
 * Includes hub + pricing on every page; skips any target that does not exist.
 */
export const SOLUTION_RELATED: Record<string, InternalLink[]> = {
  "cleaning-company-software": [
    LINKS.aiWorkforce,
    LINKS.janitorialSoftware,
    LINKS.janitorialSchedulingSoftware,
    LINKS.commercialCleaningSoftware,
    LINKS.contractCleaningSoftware,
    LINKS.cleaningSchedulingSoftware,
    LINKS.cleaningPayrollSoftware,
    LINKS.cleaningInspectionSoftware,
    LINKS.offlineCleaningSoftware,
    LINKS.bestCommercialCleaningSoftware,
    LINKS.pricing,
  ],
  "janitorial-software": [
    LINKS.janitorialSchedulingSoftware,
    LINKS.offlineCleaningSoftware,
    LINKS.cleaningInspectionSoftware,
    LINKS.cleaningSchedulingSoftware,
    LINKS.blogJanitorialTimeTracking,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "janitorial-scheduling-software": [
    LINKS.janitorialSoftware,
    LINKS.cleaningSchedulingSoftware,
    LINKS.offlineCleaningSoftware,
    LINKS.cleaningPayrollSoftware,
    LINKS.cleaningInspectionSoftware,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "commercial-cleaning-software": [
    LINKS.bestCommercialCleaningSoftware,
    LINKS.contractCleaningSoftware,
    LINKS.cleaningSchedulingSoftware,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "best-commercial-cleaning-software": [
    LINKS.commercialCleaningSoftware,
    LINKS.blogCleaningSoftwareBuyingGuide,
    LINKS.pricing,
    LINKS.cleaningCompanySoftware,
  ],
  "contract-cleaning-software": [
    LINKS.commercialCleaningSoftware,
    LINKS.cleaningSchedulingSoftware,
    LINKS.cleaningInspectionSoftware,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "cleaning-scheduling-software": [
    LINKS.janitorialSchedulingSoftware,
    LINKS.whatsNewAiSetup,
    LINKS.whatsNewIntegrationsHub,
    LINKS.janitorialSoftware,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "cleaning-payroll-software": [
    LINKS.whatsNewQuickbooks,
    LINKS.whatsNewSelfServeBilling,
    LINKS.blogJanitorialTimeTracking,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "cleaning-inspection-software": [
    LINKS.offlineCleaningSoftware,
    LINKS.janitorialSoftware,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "offline-cleaning-software": [
    LINKS.janitorialSoftware,
    LINKS.cleaningSchedulingSoftware,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "cleaning-management-software": [
    LINKS.cleaningCompanySoftware,
    LINKS.cleaningSchedulingSoftware,
    LINKS.pricing,
  ],
  "cleaning-time-tracking-software": [
    LINKS.cleaningPayrollSoftware,
    LINKS.offlineCleaningSoftware,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
  "cleaning-business-software": [
    LINKS.cleaningCompanySoftware,
    LINKS.cleaningPayrollSoftware,
    LINKS.pricing,
  ],
  "online-cleaning-booking": [
    LINKS.cleaningCompanySoftware,
    LINKS.cleaningTeamChat,
    LINKS.cleaningSchedulingSoftware,
    LINKS.pricing,
  ],
  "cleaning-team-chat": [
    LINKS.whatsNewTaskChat,
    LINKS.onlineBooking,
    LINKS.janitorialSoftware,
    LINKS.cleaningCompanySoftware,
    LINKS.pricing,
  ],
};

/** One contextual solution link for each /whats-new/* feature page. */
export const WHATS_NEW_SOLUTION_LINK: Record<string, InternalLink> = {
  "offline-gps": LINKS.offlineCleaningSoftware,
  "smart-addresses": LINKS.cleaningSchedulingSoftware,
  "ai-setup": LINKS.cleaningSchedulingSoftware,
  "integrations-hub": LINKS.cleaningCompanySoftware,
  quickbooks: LINKS.cleaningPayrollSoftware,
  "self-serve-billing": LINKS.cleaningCompanySoftware,
  "task-chat": LINKS.cleaningTeamChat,
  "revenue-ai": LINKS.cleaningCompanySoftware,
  "plan-limits": LINKS.cleaningCompanySoftware,
  announcements: LINKS.cleaningCompanySoftware,
  supplies: LINKS.cleaningCompanySoftware,
};

/**
 * One contextual keyword link per blog post (first third of content).
 * // TODO: link when page exists — none currently missing for these posts.
 */
export const BLOG_SOLUTION_LINK: Record<string, InternalLink> = {
  "office-cleaning-software": LINKS.commercialCleaningSoftware,
  "maid-service-software": LINKS.cleaningCompanySoftware,
  "contract-cleaning-software": LINKS.contractCleaningSoftware,
  "janitorial-time-tracking-software": LINKS.cleaningPayrollSoftware,
  "cleaning-dispatch-software": LINKS.cleaningSchedulingSoftware,
  "cleaning-quality-control-software": LINKS.cleaningInspectionSoftware,
  "quickbooks-cleaning-invoices": LINKS.cleaningPayrollSoftware,
  "cleaning-rota-leave-management": LINKS.cleaningSchedulingSoftware,
  "payroll-verified-cleaner-hours": LINKS.cleaningPayrollSoftware,
  "revenue-ai-cleaning-margins": LINKS.cleaningCompanySoftware,
  "tidyflow-vs-jobber-cleaning": LINKS.bestCommercialCleaningSoftware,
  "replace-whatsapp-cleaning-ops": LINKS.cleaningCompanySoftware,
  "why-offline-cleaning-apps-win": LINKS.offlineCleaningSoftware,
  "cleaning-software-buying-guide": LINKS.bestCommercialCleaningSoftware,
  "geofenced-clock-ins": LINKS.offlineCleaningSoftware,
  "sheets-to-operations": LINKS.cleaningSchedulingSoftware,
  "cleaning-company-kpis": LINKS.cleaningCompanySoftware,
  "scale-commercial-cleaning": LINKS.commercialCleaningSoftware,
  "what-is-cleaning-company-software": LINKS.cleaningCompanySoftware,
  "cleaning-scheduling-best-practices": LINKS.cleaningSchedulingSoftware,
  "offline-cleaning-app-checklist": LINKS.offlineCleaningSoftware,
};

/** Homepage Learn-more / keyword link targets. */
export const HOME_LINKS = {
  heroJanitorialTeams: {
    href: LINKS.janitorialSoftware.href,
    anchor: "janitorial and facilities teams",
    title: LINKS.janitorialSoftware.title,
  },
  heroRotas: {
    href: LINKS.cleaningSchedulingSoftware.href,
    anchor: "jobs and rotas",
    title: LINKS.cleaningSchedulingSoftware.title,
  },
  heroGps: {
    href: LINKS.whatsNewSmartAddresses.href,
    anchor: "GPS clock-ins",
    title: LINKS.whatsNewSmartAddresses.title,
  },
  heroPhotoProof: {
    href: LINKS.cleaningInspectionSoftware.href,
    anchor: "photo proof",
    title: LINKS.cleaningInspectionSoftware.title,
  },
  heroOffline: {
    href: LINKS.offlineCleaningSoftware.href,
    anchor: "online or offline",
    title: LINKS.offlineCleaningSoftware.title,
  },
  heroSheets: {
    href: LINKS.whatsNewIntegrationsHub.href,
    anchor: "Google Sheets",
    title: LINKS.whatsNewIntegrationsHub.title,
  },
  heroPayroll: {
    href: LINKS.cleaningPayrollSoftware.href,
    anchor: "run payroll",
    title: LINKS.cleaningPayrollSoftware.title,
  },
  schedulingDispatch: {
    href: LINKS.cleaningSchedulingSoftware.href,
    anchor: "cleaning scheduling software",
    title: LINKS.cleaningSchedulingSoftware.title,
  },
  beforeAfterProof: {
    href: LINKS.cleaningInspectionSoftware.href,
    anchor: "cleaning inspection software",
    title: LINKS.cleaningInspectionSoftware.title,
  },
  offlineBlock: {
    href: LINKS.offlineCleaningSoftware.href,
    anchor: "offline cleaning software",
    title: LINKS.offlineCleaningSoftware.title,
  },
  teamPayrollHr: {
    href: LINKS.cleaningPayrollSoftware.href,
    anchor: "cleaning payroll software",
    title: LINKS.cleaningPayrollSoftware.title,
  },
  payrollSection: {
    href: LINKS.cleaningPayrollSoftware.href,
    anchor: "cleaning payroll software",
    title: LINKS.cleaningPayrollSoftware.title,
  },
  payrollQuickbooks: LINKS.whatsNewQuickbooks,
  payrollRevenueAi: LINKS.whatsNewRevenueAi,
  whatsappTaskChat: LINKS.cleaningTeamChat,
  staleSpreadsheetScheduling: {
    href: LINKS.cleaningSchedulingSoftware.href,
    anchor: "cleaning scheduling software",
    title: LINKS.cleaningSchedulingSoftware.title,
  },
  onlineBooking: LINKS.onlineBooking,
  loneWorkerSos: LINKS.loneWorkerSos,
  whoItsForCommercial: LINKS.commercialCleaningSoftware,
  googleSheets: LINKS.whatsNewIntegrationsHub,
  aiScheduling: LINKS.whatsNewAiSetup,
  geofencing: LINKS.whatsNewSmartAddresses,
  faqPricing: LINKS.pricing,
  faqOffline: LINKS.offlineCleaningSoftware,
  faqIntegrations: LINKS.whatsNewIntegrationsHub,
  contractCleaning: LINKS.contractCleaningSoftware,
  cleaningCompany: LINKS.cleaningCompanySoftware,
  pricing: LINKS.pricing,
} as const;

/** Ordered keyword links for the English hero subtitle (1 URL each). */
export const HERO_SUB_LINKS: InternalLink[] = [
  HOME_LINKS.heroJanitorialTeams,
  HOME_LINKS.heroRotas,
  HOME_LINKS.heroOffline,
  HOME_LINKS.heroPayroll,
  LINKS.cleaningCompanySoftware,
];
