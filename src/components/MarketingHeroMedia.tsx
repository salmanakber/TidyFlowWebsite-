"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePrefersReducedMotion } from "../hooks/useInViewOnce";

function useSectionScrollShift(strength = 36) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const [shift, setShift] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setShift(0);
      return;
    }

    let raf = 0;
    const update = () => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const view = window.innerHeight || 800;
      const progress = (view - rect.top) / (view + rect.height);
      const centered = Math.max(-1, Math.min(1, (progress - 0.45) * 2));
      setShift(centered * strength);
      raf = 0;
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion, strength]);

  return { ref, shift, reducedMotion };
}

/** Soft MCP artwork behind the page header, drifting as the visitor scrolls. */
export function McpHeroBackdrop() {
  const { ref, shift, reducedMotion } = useSectionScrollShift(28);

  return (
    <div ref={ref} className="mcp-hero-backdrop" aria-hidden>
      <div
        className="mcp-hero-backdrop__media"
        style={{
          transform: reducedMotion ? undefined : `translate3d(0, ${shift}px, 0) scale(1.08)`,
        }}
      >
        <Image
          src="/images/tidyflow-mcp-operations-hero.jpg"
          alt=""
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
          style={{ opacity: 0.3 }}
        />
      </div>
      <div
        className="mcp-hero-backdrop__scrim"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, rgba(6,10,27,0.9) 0%, rgba(6,10,27,0.74) 48%, rgba(6,10,27,0.58) 100%)",
        }}
      />
      <div className="mcp-hero-backdrop__fade" />
    </div>
  );
}

/** Full-width integrations artwork as the page header background. */
export function IntegrationsHeroGraphic() {
  const { ref, shift, reducedMotion } = useSectionScrollShift(42);

  return (
    <div
      ref={ref}
      className="integ-hero-backdrop"
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        className="integ-hero-backdrop__media"
        style={{
          position: "absolute",
          inset: "-12% 0",
          transform: reducedMotion ? undefined : `translate3d(0, ${shift}px, 0) scale(1.08)`,
          willChange: "transform",
        }}
      >
        <Image
          src="/images/tidyflow-integrations-hero.jpg"
          alt="TidyFlow weekly turnover calendar connected with Guesty, Airbnb, Gusto, Google Calendar, QuickBooks, Sheets, Maps, and Xero"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div
        className="integ-hero-backdrop__scrim"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(6,10,27,0.88) 0%, rgba(6,10,27,0.72) 26%, rgba(6,10,27,0.38) 52%, rgba(2,6,23,0.9) 100%)",
        }}
      />
    </div>
  );
}

/** Muted looping MCP demo, framed for the header’s right column. */
export function McpHeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { ref, shift, reducedMotion } = useSectionScrollShift(16);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    if (reducedMotion) {
      video.pause();
      return;
    }

    const tryPlay = () => {
      void video.play().catch(() => {});
    };

    if (video.readyState >= 2) tryPlay();
    else video.addEventListener("loadeddata", tryPlay, { once: true });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) tryPlay();
        else video.pause();
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div ref={ref} className="mcp-hero-video">
      <div aria-hidden className="mcp-hero-video__glow" />
      <figure
        className="mcp-hero-video__frame"
        style={{
          transform: reducedMotion ? undefined : `translate3d(0, ${shift * -0.35}px, 0)`,
          overflow: "hidden",
          borderRadius: "1.6rem",
          border: "1px solid rgba(255,255,255,0.12)",
          background: "#000",
          boxShadow:
            "0 36px 90px -40px rgba(0,0,0,0.95), 0 0 0 1px rgba(245,163,15,0.12)",
        }}
      >
        <div className="relative aspect-video w-full bg-black">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src="/videos/tidyflow-mcp-chatgpt-claude.mp4"
            poster="/images/tidyflow-mcp-operations-hero.jpg"
            muted
            playsInline
            loop
            autoPlay={!reducedMotion}
            preload="auto"
            controls={false}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            aria-label="TidyFlow MCP demo showing ChatGPT and Claude helping manage cleaning operations"
          />
        </div>
        <div className="mcp-hero-video__caption">
          <p className="text-[11px] font-semibold tracking-wide text-white/90">
            ChatGPT and Claude, working from live TidyFlow jobs
          </p>
        </div>
      </figure>
    </div>
  );
}
