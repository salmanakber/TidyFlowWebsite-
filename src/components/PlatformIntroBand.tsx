"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle, MonitorSmartphone } from "lucide-react";
import { SUBSCRIBE_BASE_URL } from "../config/appLinks";
import { getPlatformIntro } from "../content/platformIntroI18n";

/** Soft cinematic presentation for transparent product screenshots */
function PromoVisual({
  src,
  alt,
  width,
  height,
  sizes,
  className = "",
  priority = false,
  quality = 72,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Dashboard/screenshot mockups tolerate mild compression. */
  quality?: number;
}) {
  return (
    <div className={`relative promo-visual ${className}`}>
      {/* Ambient glow — reads well on dark canvas; softened in light mode via CSS */}
      <div className="promo-visual__glow pointer-events-none absolute inset-[-8%] sm:inset-[-12%]" aria-hidden />
      <div className="relative z-10">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className="promo-visual__img w-full h-auto object-contain"
          sizes={sizes}
          quality={quality}
          priority={priority}
          loading={priority ? undefined : "lazy"}
        />
      </div>
    </div>
  );
}

export function PlatformIntroBand({ language }: { language: string }) {
  const copy = getPlatformIntro(language);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 space-y-5 text-left">
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-brand-amber/10 text-brand-amber text-xs font-semibold rounded-full border border-brand-amber/20">
            <MonitorSmartphone size={13} />
            {copy.platformEyebrow}
          </p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-[1.15]">
            {copy.platformTitle}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{copy.platformSubtitle}</p>
          <ul className="space-y-3 pt-1">
            {[copy.platformPoint1, copy.platformPoint2, copy.platformPoint3].map((item) => (
              <li key={item.slice(0, 40)} className="flex gap-2.5 items-start text-sm text-slate-400">
                <CheckCircle size={16} className="text-brand-amber shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={SUBSCRIBE_BASE_URL}
              className="px-6 py-3 bg-brand-amber hover:bg-brand-amber/90 text-slate-950 font-bold rounded-xl text-sm transition-all inline-flex items-center gap-2"
            >
              {copy.platformCtaPrimary}
              <ArrowRight size={15} />
            </a>
            <Link
              href="/features"
              className="px-6 py-3 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 font-semibold rounded-xl text-sm transition-all"
            >
              {copy.platformCtaSecondary}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7">
          <PromoVisual
            src="/images/2v-image-showing-home-below-hero-section-as-intro-image.png"
            alt={copy.platformImgAlt}
            width={1704}
            height={1100}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 700px"
            quality={72}
          />
        </div>
      </div>
    </section>
  );
}

/** Showcase assets we re-exported as optimized WebP. */
const SHOWCASE_WEBP = new Set([
  "offline-cleaning-app-sync",
  "geofenced-onsite-proof",
  "ai-scheduling-roster",
  "lone-worker-sos-safety",
  "customer-booking-embed-widget",
  "task-group-chat-team",
]);

/** Wide 16:9 product shots (booking, chat, AI roster) — do not force into 4:3. */
const SHOWCASE_WIDE = new Set([
  "customer-booking-embed-widget",
  "task-group-chat-team",
  "ai-scheduling-roster",
]);

function promoBase(src: string): string | null {
  const match = src.match(/\/images\/([^/?#]+)\.(png|jpe?g|webp)$/i);
  return match ? match[1] : null;
}

function promoSrc(src: string): string {
  const base = promoBase(src);
  if (!base) return src;
  return SHOWCASE_WEBP.has(base) ? `/images/${base}.webp` : src;
}

/** Homepage / landing feature shots — high quality, lazy by default. */
export function FeaturePromoImage({
  src,
  alt,
  className = "",
  priority = false,
  wide = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  /** Force 16:9 layout (also auto for known wide showcase assets). */
  wide?: boolean;
}) {
  const optimizedSrc = promoSrc(src);
  const base = promoBase(src);
  const isWide = wide || (base ? SHOWCASE_WIDE.has(base) : false);
  const width = isWide ? 1920 : 1400;
  const height = isWide ? 1080 : 1050;
  const aspect = isWide ? "aspect-[16/9]" : "aspect-[4/3]";
  const maxW = isWide ? "max-w-4xl" : "max-w-[560px]";

  return (
    <div className={`relative w-full ${maxW} mx-auto ${className}`}>
      <div className={`promo-visual relative ${aspect} w-full`}>
        <div className="promo-visual__glow pointer-events-none absolute inset-[-6%] sm:inset-[-10%]" aria-hidden />
        <div className="relative z-10 h-full w-full flex items-center justify-center">
          <Image
            src={optimizedSrc}
            alt={alt}
            width={width}
            height={height}
            className="promo-visual__img h-full w-full object-contain"
            sizes={
              isWide
                ? "(max-width: 640px) 96vw, (max-width: 1024px) 90vw, 896px"
                : "(max-width: 640px) 92vw, (max-width: 1024px) 70vw, 560px"
            }
            quality={95}
            priority={priority}
            loading={priority ? undefined : "lazy"}
          />
        </div>
      </div>
    </div>
  );
}
