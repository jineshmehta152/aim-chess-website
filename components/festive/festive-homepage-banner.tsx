"use client";

import React, { useState } from "react";
import { IS_FESTIVE_SEASON } from "@/lib/festive-config";
import NewYearCountdown from "./new-year-countdown";
import { ArrowRight, X, Gift } from "lucide-react";

/** Custom festive chess king wearing a Santa hat */
export function FestiveChessIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Chess King Base */}
      <rect x="18" y="50" width="28" height="6" rx="3" fill="#ffe80a" stroke="#042047" strokeWidth="2.5" />
      <path
        d="M22 50 L25 32 L39 32 L42 50 Z"
        fill="#ffffff"
        stroke="#042047"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="30" rx="10" ry="4" fill="#00aeef" stroke="#042047" strokeWidth="2.5" />
      {/* King Head */}
      <circle cx="32" cy="22" r="7" fill="#ffffff" stroke="#042047" strokeWidth="2.5" />
      {/* Santa Hat */}
      <path
        d="M23 19 C24 9, 36 5, 44 12 L40 20 Z"
        fill="#e11d48"
        stroke="#042047"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="21.5" y="17.5" width="21" height="5" rx="2.5" fill="#ffffff" stroke="#042047" strokeWidth="2" />
      <circle cx="45" cy="12" r="3.2" fill="#ffffff" stroke="#042047" strokeWidth="2" />
    </svg>
  );
}

export default function FestiveHomepageBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (!IS_FESTIVE_SEASON || dismissed) return null;

  const scrollToChallenge = () => {
    const el = document.getElementById("new-year-challenge");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative z-30 bg-gradient-to-r from-[#7f1d1d] via-[#991b1b] to-[#042047] text-white border-b-2 border-[#ffe80a]/70 shadow-md">
      <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-4">
          {/* Left: Festive Chess Icon + Greeting */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="shrink-0 bg-white/15 rounded-xl p-1 border border-white/25 shadow-sm">
              <FestiveChessIcon className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-black tracking-tight leading-snug text-white">
                <span className="text-[#ffe80a]">🎄 Merry Christmas &amp; Happy New Year 2027!</span>{" "}
                <span className="hidden sm:inline font-semibold text-rose-100">
                  Wishing our AIM Chess champions joy, brilliance &amp; winning moves.
                </span>
              </p>
            </div>
          </div>

          {/* Right: Countdown + Challenge CTA + Dismiss */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            <NewYearCountdown variant="compact" />

            <button
              type="button"
              onClick={scrollToChallenge}
              className="inline-flex items-center gap-1.5 bg-[#ffe80a] hover:bg-[#fed100] text-[#042047] font-black text-[11px] sm:text-xs px-3 sm:px-3.5 py-1.5 rounded-full border-2 border-[#042047] shadow-[2px_2px_0px_0px_#042047] transition-transform hover:scale-105 cursor-pointer shrink-0"
            >
              <Gift className="w-3.5 h-3.5 text-rose-600" />
              <span>2027 Challenge</span>
              <ArrowRight className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss festive banner"
              className="p-1 rounded-full text-white/70 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
