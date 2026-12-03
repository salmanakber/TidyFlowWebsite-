"use client";

import React, { useCallback, useEffect, useState } from "react";
import Script from "next/script";
import { useSite } from "../context/SiteContext";

const GA_MEASUREMENT_ID = "G-EZE0WTS5ZR";
const STORAGE_KEY = "tidyflow_cookie_consent";
const PRIVACY_URL = "https://app.tidyflowapp.com/privacy";

type Consent = "accepted" | "declined";

const COPY: Record<string, { message: string; accept: string; decline: string; privacy: string }> = {
  en: {
    message: "We use cookies for analytics to improve TidyFlow. You can accept or decline non-essential cookies.",
    accept: "Accept",
    decline: "Decline",
    privacy: "Privacy Policy",
  },
  pt: {
    message: "Usamos cookies de análise para melhorar o TidyFlow. Pode aceitar ou recusar cookies não essenciais.",
    accept: "Aceitar",
    decline: "Recusar",
    privacy: "Política de Privacidade",
  },
  es: {
    message: "Usamos cookies de análisis para mejorar TidyFlow. Puede aceptar o rechazar cookies no esenciales.",
    accept: "Aceptar",
    decline: "Rechazar",
    privacy: "Política de Privacidad",
  },
  fr: {
    message: "Nous utilisons des cookies d’analyse pour améliorer TidyFlow. Vous pouvez accepter ou refuser les cookies non essentiels.",
    accept: "Accepter",
    decline: "Refuser",
    privacy: "Politique de confidentialité",
  },
  de: {
    message: "Wir verwenden Analyse-Cookies, um TidyFlow zu verbessern. Sie können nicht essenzielle Cookies akzeptieren oder ablehnen.",
    accept: "Akzeptieren",
    decline: "Ablehnen",
    privacy: "Datenschutz",
  },
  ar: {
    message: "نستخدم ملفات تعريف الارتباط للتحليلات لتحسين TidyFlow. يمكنك قبول أو رفض ملفات تعريف الارتباط غير الأساسية.",
    accept: "قبول",
    decline: "رفض",
    privacy: "سياسة الخصوصية",
  },
  cn: {
    message: "我们使用分析类 Cookie 来改进 TidyFlow。您可以接受或拒绝非必要 Cookie。",
    accept: "接受",
    decline: "拒绝",
    privacy: "隐私政策",
  },
};

function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    if (value === "accepted" || value === "declined") return value;
  } catch {
    /* private mode */
  }
  return null;
}

function writeConsent(value: Consent) {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {
    /* private mode */
  }
}

/**
 * Bottom cookie bar. Analytics scripts load only after explicit accept
 * (or when a prior accept is already stored).
 */
export default function CookieConsentBanner() {
  const { language } = useSite();
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setConsent(readConsent());
    setReady(true);
  }, []);

  const choose = useCallback((value: Consent) => {
    writeConsent(value);
    setConsent(value);
  }, []);

  const copy = COPY[language] || COPY.en;
  const showBanner = ready && consent === null;
  const loadAnalytics = ready && consent === "accepted";

  return (
    <>
      {loadAnalytics ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="lazyOnload"
          />
          <Script id="google-analytics" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {showBanner ? (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-[90] p-3 sm:p-4 pointer-events-none"
        >
          <div className="pointer-events-auto mx-auto max-w-3xl rounded-2xl border border-slate-700/80 bg-slate-950/95 backdrop-blur-md shadow-[0_-8px_40px_rgba(0,0,0,0.35)] px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed flex-1">
              {copy.message}{" "}
              <a
                href={PRIVACY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-amber hover:text-amber-300 font-semibold no-underline"
              >
                {copy.privacy}
              </a>
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => choose("declined")}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-slate-600 text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {copy.decline}
              </button>
              <button
                type="button"
                onClick={() => choose("accepted")}
                className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-brand-amber text-slate-950 hover:bg-brand-amber/90 transition-colors cursor-pointer"
              >
                {copy.accept}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
