"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { CheckCircle, ClipboardCheck, Camera } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/useInViewOnce";

/**
 * Very low-opacity atmosphere behind the homepage while scrolling past the hero.
 * Uses lightweight images + a subtle job-complete animation — never competes with content.
 */
export default function HeroScrollBackdrop() {
  const reducedMotion = usePrefersReducedMotion();
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    let raf = 0;
    const update = () => {
      const y = window.scrollY;
      const vh = window.innerHeight || 800;
      // Fade in after leaving the first screen, peak mid-page, ease out later
      const start = vh * 0.35;
      const peak = vh * 1.1;
      const end = vh * 3.2;
      let next = 0;
      if (y > start && y < peak) {
        next = ((y - start) / (peak - start)) * 0.11;
      } else if (y >= peak && y < end) {
        next = 0.11 * (1 - (y - peak) / (end - peak));
      }
      setOpacity(Math.max(0, Math.min(0.11, next)));
      raf = 0;
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  if (reducedMotion || opacity < 0.01) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ opacity }}
      aria-hidden
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/20 to-slate-950/40" />

      {/* Soft photo wash — small remote assets, heavily blurred */}
      <div className="absolute -left-[8%] top-[18%] w-[46vw] max-w-[520px] aspect-[4/5] rounded-[2rem] overflow-hidden blur-[2px] rotate-[-6deg]">
        <Image
          src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=640&q=60"
          alt=""
          fill
          sizes="40vw"
          className="object-cover"
          quality={50}
        />
      </div>
      <div className="absolute -right-[6%] top-[28%] w-[42vw] max-w-[480px] aspect-[4/5] rounded-[2rem] overflow-hidden blur-[2px] rotate-[7deg]">
        <Image
          src="https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=640&q=60"
          alt=""
          fill
          sizes="38vw"
          className="object-cover"
          quality={50}
        />
      </div>
      <div className="absolute left-[28%] bottom-[8%] w-[50vw] max-w-[560px] aspect-[16/10] rounded-[2rem] overflow-hidden blur-[3px] rotate-[-2deg]">
        <Image
          src="https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=720&q=55"
          alt=""
          fill
          sizes="45vw"
          className="object-cover"
          quality={50}
        />
      </div>

      {/* Job-completing micro animation */}
      <div className="absolute right-[10%] top-[42%] w-[min(240px,42vw)] rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-sm p-4 space-y-2.5 shadow-2xl hero-scroll-job-card">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-brand-amber/90">
          <ClipboardCheck size={12} />
          Job completing
        </div>
        {[
          { Icon: CheckCircle, label: "Checklist verified", delay: "0s" },
          { Icon: Camera, label: "Proof photos synced", delay: "0.9s" },
          { Icon: CheckCircle, label: "Hours submitted", delay: "1.8s" },
        ].map(({ Icon, label, delay }) => (
          <div
            key={label}
            className="flex items-center gap-2 text-[11px] text-slate-200/90 hero-scroll-job-step"
            style={{ animationDelay: delay }}
          >
            <Icon size={13} className="text-emerald-400 shrink-0" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
