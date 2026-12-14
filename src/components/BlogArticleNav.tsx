"use client";

import Link from "next/link";
import { useSite } from "../context/SiteContext";
import { getMarketingTranslation } from "../utils/marketingTranslations";

export function BlogArticleNav({ currentTitle }: { currentTitle: string }) {
  const { language } = useSite();
  const mt = (key: string) => getMarketingTranslation(key, language);

  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-slate-400 sm:text-sm">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="font-medium hover:text-brand-amber">
              {mt("footerHome")}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link href="/blog" className="font-medium hover:text-brand-amber">
              {mt("blogEyebrow")}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li className="max-w-[14rem] truncate text-slate-300 sm:max-w-md">{currentTitle}</li>
        </ol>
      </nav>
      {language !== "en" && (
        <p className="mb-5 rounded-2xl border border-slate-800 bg-slate-900/40 px-3 py-2 text-xs text-slate-400 sm:text-sm">
          {mt("blogEnglishNote")}
        </p>
      )}
    </>
  );
}
