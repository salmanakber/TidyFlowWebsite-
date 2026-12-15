export type SeoLandingSlug =
  | "cleaning-company-software"
  | "cleaning-management-software"
  | "janitorial-software"
  | "janitorial-scheduling-software"
  | "commercial-cleaning-software"
  | "contract-cleaning-software"
  | "cleaning-scheduling-software"
  | "cleaning-payroll-software"
  | "cleaning-inspection-software"
  | "cleaning-time-tracking-software"
  | "offline-cleaning-software"
  | "cleaning-business-software"
  | "online-cleaning-booking"
  | "cleaning-team-chat";

export type SeoLandingFeature = {
  title: string;
  description: string;
  /** Optional outcome/support line under the description. */
  benefit?: string;
  linkHref: string;
  linkLabel: string;
};

export type SeoLandingStep = {
  title: string;
  description: string;
};

export type SeoLandingUseCase = {
  title: string;
  description: string;
};

export type SeoLandingFaq = { q: string; a: string };

export type SeoLandingSolutionSubsection = {
  heading: string;
  paragraphs: string[];
};

export type SeoLandingCopy = {
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  eyebrow: string;
  h1: string;
  heroSubtitle: string;
  problems: { title: string; items: string[] };
  solution: {
    title: string;
    paragraphs: string[];
    /** Optional H3 blocks under the solution H2 (used by some landings). */
    subsections?: SeoLandingSolutionSubsection[];
    /** Optional closing paragraphs after subsections. */
    closingParagraphs?: string[];
  };
  /** Optional dedicated Pricing H2 (rendered after features when present). */
  pricing?: { title: string; paragraphs: string[] };
  features: SeoLandingFeature[];
  howItWorks: { title: string; steps: SeoLandingStep[] };
  useCases: { title: string; items: SeoLandingUseCase[] };
  faqs: SeoLandingFaq[];
  navLabel: string;
  /** Optional product showcase image under the hero */
  heroImage?: { src: string; alt: string };
  /** Optional muted autoplay video framed in the hero (replaces plain header) */
  heroVideo?: {
    src: string;
    poster?: string;
    ariaLabel: string;
  };
  /** Optional silent autoplay demo video (looping product walkthrough) */
  showcaseVideo?: {
    src: string;
    poster?: string;
    title: string;
    caption: string;
  };
  /** Optional visual for the how-it-works section (high-res diagram) */
  howItWorksImage?: {
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
};

export type SeoLandingUi = {
  ctaTrial: string;
  ctaPricing: string;
  ctaFeatures: string;
  problemsLabel: string;
  solutionLabel: string;
  featuresLabel: string;
  howItWorksLabel: string;
  useCasesLabel: string;
  faqLabel: string;
  relatedSolutions: string;
  pillarLink: string;
  learnMore: string;
  trustEyebrow: string;
  trustTitle: string;
  trustBullets: string[];
};

export type SeoLandingDefinition = {
  slug: SeoLandingSlug;
  icon: string;
  isPillar?: boolean;
  targetKeyword: string;
  related: SeoLandingSlug[];
};
