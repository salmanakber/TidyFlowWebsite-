import type { Metadata, Viewport } from "next";
import { cookies, headers } from "next/headers";
import { Inter, Space_Grotesk, JetBrains_Mono, Noto_Sans_Arabic } from "next/font/google";
import SiteChrome from "@/src/components/SiteChrome";
import { SiteProvider } from "@/src/context/SiteContext";
import SiteJsonLd from "@/src/components/SiteJsonLd";
import { GOOGLE_SITE_VERIFICATION, SITE_URL, getHtmlLang, resolveSeoLanguage } from "@/src/utils/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
  adjustFontFallback: true,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-space-grotesk",
  preload: true,
  adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-jetbrains-mono",
  preload: false,
  adjustFontFallback: true,
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-noto-sans-arabic",
  preload: false,
  adjustFontFallback: true,
});

/**
 * Root layout metadata must stay neutral.
 * Do NOT set indexable home robots/canonical here — that leaked onto 404 responses
 * as mixed "index, follow" + homepage canonical alongside not-found noindex.
 * Each route (and not-found) owns its own robots/canonical.
 */
export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "TidyFlow — Cleaning Company Software",
      template: "%s",
    },
    applicationName: "TidyFlow",
    verification: {
      google: GOOGLE_SITE_VERIFICATION,
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
        { url: "/favicon.png", sizes: "32x32", type: "image/png" },
        { url: "/logo.png", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
      shortcut: "/favicon.ico",
    },
    manifest: "/manifest.json",
    appleWebApp: {
      capable: true,
      title: "TidyFlow",
      statusBarStyle: "black-translucent",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
    { media: "(prefers-color-scheme: light)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerStore = await headers();
  const cookieStore = await cookies();
  const language = resolveSeoLanguage(
    headerStore.get("x-tidyflow-lang") || cookieStore.get("tidyflow_language")?.value
  );

  return (
    <html
      lang={getHtmlLang(language)}
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansArabic.variable}`}
    >
      <head>
      </head>
      <body className="min-h-screen antialiased font-sans">
        <SiteJsonLd />
        <SiteProvider initialLanguage={language}>
          <SiteChrome>{children}</SiteChrome>
        </SiteProvider>
      </body>
    </html>
  );
}
