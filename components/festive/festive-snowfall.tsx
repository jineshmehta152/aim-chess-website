"use client";

import React from "react";
import { IS_FESTIVE_SEASON } from "@/lib/festive-config";

interface Flake {
  id: number;
  left: string;
  size: string;
  duration: string;
  delay: string;
  drift: string;
  opacity: number;
  symbol: string;
  color: string;
  hideOnMobile?: boolean;
}

const FLAKES: Flake[] = [
  { id: 1, left: "4%", size: "13px", duration: "15s", delay: "0s", drift: "22px", opacity: 0.55, symbol: "❄", color: "#bae6fd" },
  { id: 2, left: "11%", size: "15px", duration: "19s", delay: "2.5s", drift: "-18px", opacity: 0.4, symbol: "♔", color: "#ffe80a", hideOnMobile: true },
  { id: 3, left: "18%", size: "11px", duration: "14s", delay: "5s", drift: "26px", opacity: 0.6, symbol: "❄", color: "#ffffff" },
  { id: 4, left: "25%", size: "14px", duration: "21s", delay: "1s", drift: "-24px", opacity: 0.45, symbol: "✦", color: "#ffe80a", hideOnMobile: true },
  { id: 5, left: "33%", size: "12px", duration: "16s", delay: "7s", drift: "16px", opacity: 0.55, symbol: "❄", color: "#e0f2fe" },
  { id: 6, left: "41%", size: "15px", duration: "22s", delay: "3.5s", drift: "-20px", opacity: 0.35, symbol: "♘", color: "#00aeef", hideOnMobile: true },
  { id: 7, left: "49%", size: "11px", duration: "13s", delay: "8s", drift: "20px", opacity: 0.55, symbol: "❄", color: "#ffffff" },
  { id: 8, left: "57%", size: "14px", duration: "18s", delay: "1.5s", drift: "-15px", opacity: 0.4, symbol: "♕", color: "#ffe80a", hideOnMobile: true },
  { id: 9, left: "64%", size: "12px", duration: "17s", delay: "6s", drift: "25px", opacity: 0.6, symbol: "❄", color: "#bae6fd" },
  { id: 10, left: "72%", size: "13px", duration: "20s", delay: "4s", drift: "-22px", opacity: 0.45, symbol: "✦", color: "#ffe80a" },
  { id: 11, left: "80%", size: "15px", duration: "16s", delay: "9s", drift: "18px", opacity: 0.38, symbol: "♖", color: "#00aeef", hideOnMobile: true },
  { id: 12, left: "87%", size: "12px", duration: "14.5s", delay: "2s", drift: "-16px", opacity: 0.6, symbol: "❄", color: "#ffffff" },
  { id: 13, left: "94%", size: "13px", duration: "18.5s", delay: "5.5s", drift: "14px", opacity: 0.5, symbol: "❄", color: "#e0f2fe" },
  { id: 14, left: "29%", size: "10px", duration: "16.5s", delay: "11s", drift: "-12px", opacity: 0.45, symbol: "❄", color: "#ffffff", hideOnMobile: true },
  { id: 15, left: "68%", size: "10px", duration: "15.5s", delay: "10s", drift: "15px", opacity: 0.5, symbol: "❄", color: "#bae6fd", hideOnMobile: true },
];

export default function FestiveSnowfall() {
  if (!IS_FESTIVE_SEASON) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-40 select-none"
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className={`animate-festive-fall absolute -top-8 drop-shadow-[0_1px_3px_rgba(4,32,71,0.35)] ${
            flake.hideOnMobile ? "hidden sm:inline-block" : "inline-block"
          }`}
          style={
            {
              left: flake.left,
              fontSize: flake.size,
              color: flake.color,
              opacity: flake.opacity,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              "--snow-drift": flake.drift,
            } as React.CSSProperties
          }
        >
          {flake.symbol}
        </span>
      ))}
    </div>
  );
}
