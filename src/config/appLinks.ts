/** Mobile app store links — set NEXT_PUBLIC_IOS_APP_URL / NEXT_PUBLIC_ANDROID_APP_URL in .env */
export const IOS_APP_URL =
  process.env.NEXT_PUBLIC_IOS_APP_URL ||
  "https://apps.apple.com/app/tidyflow/id6761709316";
export const ANDROID_APP_URL =
  process.env.NEXT_PUBLIC_ANDROID_APP_URL ||
  "https://play.google.com/store/apps/details?id=com.tidyflow.mobile";

/** Customer login (session-aware via embed/nav-auth.js) */
export const LOGIN_URL =
  process.env.NEXT_PUBLIC_LOGIN_URL || "https://app.tidyflowapp.com/login";

/** Injects login / dashboard label based on app session */
export const NAV_AUTH_SCRIPT_URL =
  process.env.NEXT_PUBLIC_NAV_AUTH_SCRIPT_URL ||
  "https://app.tidyflowapp.com/embed/nav-auth.js";
export const SUBSCRIBE_BASE_URL =
  process.env.NEXT_PUBLIC_SUBSCRIBE_URL || "https://app.tidyflowapp.com/subscribe";

/** Official social profiles */
export const LINKEDIN_URL = "https://www.linkedin.com/company/tidyflowapp";
export const FACEBOOK_URL = "https://www.facebook.com/tidyflowapp";
export const INSTAGRAM_URL = "https://www.instagram.com/tidyflaw/";

/** Organization `sameAs` for schema.org / SEO */
export const SOCIAL_SAME_AS = [LINKEDIN_URL, FACEBOOK_URL, INSTAGRAM_URL] as const;

export type SubscribePlanSlug = "startup" | "standard" | "premium";

export function subscribeUrlForPlan(planCode?: string | null): string {
  const code = (planCode || "").toUpperCase();
  if (code === "STARTUP") return `${SUBSCRIBE_BASE_URL}/startup`;
  if (code === "STANDARD") return `${SUBSCRIBE_BASE_URL}/standard`;
  if (code === "PREMIUM") return `${SUBSCRIBE_BASE_URL}/premium`;
  return SUBSCRIBE_BASE_URL;
}
