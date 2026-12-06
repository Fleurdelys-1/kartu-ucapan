"use client";

import type { ReactNode } from "react";

type StarBorderProps = {
  children: ReactNode;
  className?: string;
};

export default function StarBorder({
  children,
  className = "",
}: StarBorderProps) {
  return (
    <div
      className={`relative p-[3px] rounded-kawaii overflow-hidden shadow-card ${className}`}
    >
      {/* Cahaya pastel berputar lembut di tepi kartu */}
      <div
        aria-hidden="true"
        className="star-border-glow pointer-events-none absolute -inset-[80%] bg-[conic-gradient(from_0deg,transparent_0deg,#F48FB1_60deg,#FFAB76_120deg,transparent_180deg,#B39DDB_240deg,#76D7A8_300deg,transparent_360deg)] opacity-85"
      />
      <div className="relative z-10 rounded-[calc(1.75rem-3px)] bg-pastel-cream-warm/95 paper-texture">
        {children}
      </div>
    </div>
  );
}
