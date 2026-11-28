/**
 * English-only comparison data for /best-commercial-cleaning-software.
 * Prices and feature claims are taken from vendor pricing/product pages
 * (checkedOn dates below). Do not invent facts — leave unknowns as TODO_VERIFY
 * (production build fails if that string remains).
 */

export type FeatureFlag = boolean | "partial";

export type CleaningSoftwareTool = {
  id: string;
  name: string;
  url: string;
  bestFor: string;
  pricingSummary: string;
  pricingSourceUrl: string;
  pricingCheckedOn: string; // ISO date YYYY-MM-DD
  freeTrial: string;
  pros: string[];
  cons: string[];
  skipIf: string;
  features: {
    scheduling: FeatureFlag;
    gpsTimeTracking: FeatureFlag;
    inspections: FeatureFlag;
    payroll: FeatureFlag;
    offlineMobile: FeatureFlag;
    photoProof: FeatureFlag;
  };
  isTidyFlow?: boolean;
};

export type QuickPick = {
  need: string;
  pickId: string;
  why: string;
};

export type FaqItem = {
  q: string;
  a: string;
};

export const PAGE_META = {
  slug: "best-commercial-cleaning-software",
  title: "Best Commercial Cleaning Software (2026): 9 Tools Compared",
  description:
    "Compare 9 commercial cleaning software tools for 2026: scheduling, GPS time tracking, inspections, payroll and pricing, with honest pros and cons.",
  headline: "Best Commercial Cleaning Software (2026): 9 Tools Compared",
  datePublished: "2026-11-28",
  dateModified: "2026-11-28",
  disclosure:
    "We make TidyFlow, and we've tried to be fair to the others.",
  intro:
    "Commercial cleaning software should help you schedule multi-site contracts, prove work on-site, and turn verified hours into payroll — not just send invoices. Below we compare nine tools cleaning operators commonly evaluate in 2026, with published pricing where vendors show it and clear notes when a product is a better fit for residential or general field service.",
} as const;

export const QUICK_PICKS: QuickPick[] = [
  {
    need: "Offline field app + GPS proof + payroll from verified hours",
    pickId: "tidyflow",
    why: "Built for cleaning ops with offline timers, geofenced clock-in, checklists, photo proof, and payroll workflows from logged job time.",
  },
  {
    need: "Site-based commercial workforce: inspections + time tracking",
    pickId: "clean-smarts",
    why: "Strong published focus on scheduling, inspections, work orders, and verified hours for facility-style teams.",
  },
  {
    need: "General field service CRM with quoting and payments",
    pickId: "jobber",
    why: "Mature scheduling, quoting, and invoicing platform used across home services including cleaning.",
  },
  {
    need: "Home-service booking and recurring residential plans",
    pickId: "housecall-pro",
    why: "Online booking, dispatch, and recurring service plans aimed at home service businesses.",
  },
  {
    need: "Large established commercial operations (budget for enterprise FSM)",
    pickId: "servicetitan",
    why: "Enterprise field-service suite with deep multi-crew and reporting — typically priced for larger operators.",
  },
];

export const TOOLS: CleaningSoftwareTool[] = [
  {
    id: "tidyflow",
    name: "TidyFlow",
    url: "https://tidyflowapp.com",
    isTidyFlow: true,
    bestFor: "Commercial and contract cleaning teams that need offline mobile, GPS proof, checklists, and payroll from verified hours",
    pricingSummary: "Startup $25/mo · Standard $79/mo · Premium $149/mo (USD)",
    pricingSourceUrl: "https://tidyflowapp.com/pricing",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "14-day free trial",
    pros: [
      "Offline-capable field app for timers, checklists, and photos in low-signal buildings",
      "GPS / geofenced on-site verification tied to job hours",
      "Photo proof and client PDF reports on the same job record as payroll hours",
      "Published plans from $25/mo with a 14-day trial",
    ],
    cons: [
      "Newer brand than legacy field-service suites — fewer marketplace add-ons",
      "Full accounting stays with your bookkeeper / QuickBooks sync on supported plans",
    ],
    skipIf: "You only need a simple residential booking calendar with card-on-file marketing funnels",
    features: {
      scheduling: true,
      gpsTimeTracking: true,
      inspections: true,
      payroll: true,
      offlineMobile: true,
      photoProof: true,
    },
  },
  {
    id: "clean-smarts",
    name: "Clean Smarts",
    url: "https://www.cleansmarts.com",
    bestFor: "Commercial cleaning and facility teams focused on site time tracking, inspections, and work orders",
    pricingSummary:
      "Foundation $125/mo for first 10 users (+$6/user) · Expert $200/mo for first 10 (+$8/user) · Enterprise custom",
    pricingSourceUrl: "https://www.cleansmarts.com/pricing",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "14-day free trial (card required per their pricing FAQ)",
    pros: [
      "Published commercial-cleaning feature set: scheduling, inspections, work orders, supplies",
      "Verified hours with optional full-service payroll add-on or export to existing payroll providers",
      "Mobile / workforce apps marketed with broad language support",
    ],
    cons: [
      "Entry Foundation price starts higher than several SMB field-service tools",
      "Full-service payroll is a paid add-on (from $40/mo + per-user fees on their pricing page)",
    ],
    skipIf: "You primarily run residential maid routes and want consumer online booking first",
    features: {
      scheduling: true,
      gpsTimeTracking: true,
      inspections: true,
      payroll: "partial",
      offlineMobile: "partial",
      photoProof: "partial",
    },
  },
  {
    id: "jobber",
    name: "Jobber",
    url: "https://www.getjobber.com",
    bestFor: "General field-service companies (including cleaning) that want quoting, scheduling, and payments in one CRM",
    pricingSummary:
      "Core from $49/mo (1 user, monthly) or from $29/mo billed annually · Connect / Grow / Plus scale by users; extra users $29/mo",
    pricingSourceUrl: "https://www.getjobber.com/pricing/",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "14-day free trial on Grow plan, no credit card required",
    pros: [
      "Strong quoting, invoicing, client hub, and scheduling for mixed service businesses",
      "Checklists, time tracking, and GPS-related tracking features on higher plans",
      "Large marketplace and QuickBooks Online sync",
    ],
    cons: [
      "Built as general field service — commercial janitorial offline/basement workflows are not the primary design story",
      "Team pricing rises quickly as you add users and move to Grow/Plus",
    ],
    skipIf: "You need cleaning-specific offline proof and payroll from GPS-verified job hours as the core product",
    features: {
      scheduling: true,
      gpsTimeTracking: "partial",
      inspections: "partial",
      payroll: "partial",
      offlineMobile: "partial",
      photoProof: "partial",
    },
  },
  {
    id: "housecall-pro",
    name: "Housecall Pro",
    url: "https://www.housecallpro.com",
    bestFor: "Home-service and residential cleaning businesses that want online booking, dispatch, and payments",
    pricingSummary:
      "Basic / Essentials / Max tiers with user bundles; Max lists $35/mo per additional user (exact base prices vary by billing — confirm on their pricing page)",
    pricingSourceUrl: "https://www.housecallpro.com/pricing/",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "14-day free trial of Max features, no credit card required to start",
    pros: [
      "Online booking, scheduling/dispatch, invoices, and review tools on core plans",
      "Photo reports, employee GPS tracking, and checklist automations on Essentials+",
      "Recurring service plans and route optimization on Max",
    ],
    cons: [
      "Positioned for home services more than multi-site commercial SLAs",
      "Published dollar prices on the marketing page can be interactive / plan-wizard based — always confirm before buying",
    ],
    skipIf: "Your book is mostly B2B facility contracts with night crews and offline basements",
    features: {
      scheduling: true,
      gpsTimeTracking: "partial",
      inspections: "partial",
      payroll: "partial",
      offlineMobile: "partial",
      photoProof: "partial",
    },
  },
  {
    id: "service-autopilot",
    name: "Service Autopilot",
    url: "https://www.serviceautopilot.com",
    bestFor: "Route-based and commercial-heavy service companies that want crew scheduling and job costing",
    pricingSummary:
      "Published plan ladder commonly cited as Startup / Pro / Pro Plus with annual rates plus sign-up fees — confirm current figures on their site",
    pricingSourceUrl: "https://www.serviceautopilot.com/pricing/",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "Free trial offered (details on vendor site)",
    pros: [
      "Marketed toward route-based cleaning and multi-crew commercial work",
      "Dispatch calendar, route tools, and job costing are core selling points",
    ],
    cons: [
      "Pricing pages and plan names have changed over time — verify sign-up fees and annual vs monthly terms",
      "UX is often described as less modern than newer SMB field apps",
    ],
    skipIf: "You want a lightweight modern mobile-first app with a short self-serve trial and simple published pricing",
    features: {
      scheduling: true,
      gpsTimeTracking: "partial",
      inspections: "partial",
      payroll: "partial",
      offlineMobile: "partial",
      photoProof: "partial",
    },
  },
  {
    id: "servicetitan",
    name: "ServiceTitan",
    url: "https://www.servicetitan.com",
    bestFor: "Large established service companies with complex commercial operations and enterprise budgets",
    pricingSummary: "Custom enterprise pricing (commonly discussed from roughly $500+/mo — confirm with sales)",
    pricingSourceUrl: "https://www.servicetitan.com/pricing/",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "Demo / sales-led onboarding (not a typical self-serve free trial)",
    pros: [
      "Deep multi-crew scheduling, project, and reporting capabilities at scale",
      "Broad integrations and enterprise process coverage for large operators",
    ],
    cons: [
      "Price and implementation effort are usually far above SMB cleaning startups",
      "Sales-led buying process — slower to evaluate than self-serve tools",
    ],
    skipIf: "You are a small or mid-size cleaning company that needs to start in days, not months",
    features: {
      scheduling: true,
      gpsTimeTracking: true,
      inspections: "partial",
      payroll: "partial",
      offlineMobile: "partial",
      photoProof: "partial",
    },
  },
  {
    id: "zenmaid",
    name: "ZenMaid",
    url: "https://www.zenmaid.com",
    bestFor: "Residential maid and home-cleaning companies with recurring appointments",
    pricingSummary: "Subscription plans for maid services — confirm current tiers on zenmaid.com/pricing",
    pricingSourceUrl: "https://www.zenmaid.com/pricing/",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "Trial / demo options listed on vendor site",
    pros: [
      "Purpose-built for recurring residential cleaning schedules",
      "Client booking and cleaner scheduling workflows aimed at maid services",
    ],
    cons: [
      "Not primarily designed for multi-site commercial janitorial SLAs",
      "Commercial GPS proof + offline plant-room workflows are outside its main niche",
    ],
    skipIf: "You run office, facility, or contract janitorial portfolios rather than homes",
    features: {
      scheduling: true,
      gpsTimeTracking: "partial",
      inspections: "partial",
      payroll: "partial",
      offlineMobile: "partial",
      photoProof: "partial",
    },
  },
  {
    id: "swept",
    name: "Swept",
    url: "https://www.sweptworks.com",
    bestFor: "Commercial cleaning companies focused on quality inspections and site accountability",
    pricingSummary: "Contact sales / plan quote (public self-serve price list not fixed on the homepage)",
    pricingSourceUrl: "https://www.sweptworks.com/",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "Demo-oriented evaluation (confirm with vendor)",
    pros: [
      "Known in commercial cleaning for inspections and quality workflows",
      "Site-centric operations rather than residential booking funnels",
    ],
    cons: [
      "Pricing is typically sales-assisted rather than a simple published three-tier page",
      "May overlap less with full payroll + offline GPS suites depending on package",
    ],
    skipIf: "You need transparent self-serve pricing and a short free trial before talking to sales",
    features: {
      scheduling: true,
      gpsTimeTracking: "partial",
      inspections: true,
      payroll: "partial",
      offlineMobile: "partial",
      photoProof: "partial",
    },
  },
  {
    id: "brighten",
    name: "Brighten",
    url: "https://www.brightensoftware.com",
    bestFor: "Cleaning companies evaluating modern ops software with scheduling and team tools",
    pricingSummary: "Confirm current plans on the vendor pricing or sales page",
    pricingSourceUrl: "https://www.brightensoftware.com/",
    pricingCheckedOn: "2026-11-28",
    freeTrial: "Confirm trial / demo options on vendor site",
    pros: [
      "Marketed to cleaning businesses as an operations platform",
      "Useful shortlist option when comparing modern SMB cleaning tools",
    ],
    cons: [
      "Public pricing and feature depth vary by package — verify against your SLA checklist",
      "Validate offline GPS and payroll fit in a live demo before migrating",
    ],
    skipIf: "You already know you need enterprise FSM or a maid-only booking product",
    features: {
      scheduling: true,
      gpsTimeTracking: "partial",
      inspections: "partial",
      payroll: "partial",
      offlineMobile: "partial",
      photoProof: "partial",
    },
  },
];

export const FEATURE_COLUMNS: { key: keyof CleaningSoftwareTool["features"]; label: string }[] = [
  { key: "scheduling", label: "Scheduling" },
  { key: "gpsTimeTracking", label: "GPS time tracking" },
  { key: "inspections", label: "Inspections / checklists" },
  { key: "payroll", label: "Payroll / hours" },
  { key: "offlineMobile", label: "Offline mobile" },
  { key: "photoProof", label: "Photo proof" },
];

export const FAQS: FaqItem[] = [
  {
    q: "What is the best commercial cleaning software in 2026?",
    a: "It depends on your contracts. If you need offline field work, GPS-verified hours, checklists, and payroll in one cleaning-specific stack, TidyFlow is built for that. Clean Smarts is a strong commercial alternative for inspections and site workforce tools. Jobber and Housecall Pro fit mixed or residential-heavy service businesses. Enterprise operators sometimes evaluate ServiceTitan.",
  },
  {
    q: "How should I compare cleaning software beyond price?",
    a: "Run one live commercial site through each demo: assign a recurring visit, clock in on-site (ideally offline), complete a checklist with photos, then see whether hours reach payroll and whether the client gets proof. Tools that stop at “calendar + invoice” often create WhatsApp workarounds later.",
  },
  {
    q: "Do I need GPS time tracking for commercial cleaning?",
    a: "Most multi-site contracts benefit from on-site verification. GPS or geofenced clock-ins reduce no-show disputes and make payroll audits easier — especially on night shifts. Pair presence checks with checklists and photo proof so you can defend SLAs, not only minutes on site.",
  },
  {
    q: "Is generic field-service software enough for janitorial work?",
    a: "Sometimes — if your jobs look like daytime home-service visits with strong signal. Basements, plant rooms, and multi-cleaner crews often need offline timers, room checklists, and client proof packs that general FSM tools under-emphasize.",
  },
];

export function getToolById(id: string): CleaningSoftwareTool | undefined {
  return TOOLS.find((t) => t.id === id);
}

export function formatFeature(flag: FeatureFlag): string {
  if (flag === true) return "Yes";
  if (flag === false) return "No";
  return "Partial";
}
