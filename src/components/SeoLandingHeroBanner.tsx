"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePrefersReducedMotion } from "../hooks/useInViewOnce";

function promoWebp(src: string): string {
  return src.replace(/\.png$/i, ".webp");
}

/**
 * Full-bleed cinematic hero for SEO landings (booking / team chat).
 * Image sits edge-to-edge with dark overlays; mild parallax on scroll.
 */
export default function SeoLandingHeroBanner({
  src,
  alt,
  children,
}: {
  src: string;
  alt: string;
  children: React.ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // Move background slower than scroll while the hero is in view
        const progress = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
        setOffset(progress * 48);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      className="seo-hero-banner relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen mb-16 sm:mb-20"
      aria-label={alt}
    >
      <div className="relative min-h-[min(78vh,720px)] w-full overflow-hidden bg-slate-950">
        {/* Parallax media plane */}
        <div
          className="absolute inset-[-12%] will-change-transform"
          style={{
            transform: reducedMotion ? undefined : `translate3d(0, ${offset}px, 0) scale(1.08)`,
          }}
        >
          <Image
            src={promoWebp(src)}
            alt={alt}
            fill
            priority
            quality={95}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Overlays — keep copy readable without hiding the product UI */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(245,158,11,0.12),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950 to-transparent" />

        {/* Foreground content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16 sm:pb-20 flex flex-col justify-end min-h-[min(78vh,720px)]">
          <div className="max-w-2xl space-y-5">{children}</div>
        </div>
      </div>
    </section>
  );
}
