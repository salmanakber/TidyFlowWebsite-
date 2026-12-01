import React from "react";
import Image from "next/image";

interface LogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

export default function Logo({ className = "", size = 40, showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 select-none ${className}`}>
      <Image
        src="/logo-mark.png"
        alt="TidyFlow cleaning operations software"
        width={128}
        height={128}
        sizes={`${size}px`}
        quality={80}
        priority
        className="shrink-0 rounded-xl transition-transform hover:scale-105 duration-200 object-cover"
        style={{ width: size, height: size }}
      />

      {showText && (
        <div className="flex flex-col leading-none min-w-0">
          <span className="font-display font-bold text-base sm:text-lg tracking-tight text-slate-100">
            Tidy<span className="text-brand-amber">Flow</span>
          </span>
          <span className="hidden sm:block font-mono text-[9px] uppercase tracking-widest text-slate-400 font-medium mt-0.5">
            Operations Hub
          </span>
        </div>
      )}
    </div>
  );
}
