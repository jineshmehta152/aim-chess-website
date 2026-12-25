"use client";

import React, { useEffect, useState } from "react";
import { NEW_YEAR_TARGET_ISO } from "@/lib/festive-config";
import { Sparkles, PartyPopper } from "lucide-react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isReached: boolean;
}

function calculateTimeLeft(): TimeLeft {
  const target = new Date(NEW_YEAR_TARGET_ISO).getTime();
  const now = Date.now();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isReached: true };
  }

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isReached: false,
  };
}

interface NewYearCountdownProps {
  variant?: "compact" | "card";
}

export default function NewYearCountdown({ variant = "card" }: NewYearCountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return (
      <div className={variant === "compact" ? "h-8 w-44 bg-white/10 rounded-full animate-pulse" : "h-20 w-full bg-white/10 rounded-2xl animate-pulse"} />
    );
  }

  if (timeLeft.isReached) {
    return (
      <div className="inline-flex items-center gap-2 bg-[#ffe80a] text-[#042047] font-black px-4 py-2 rounded-2xl border-2 border-[#042047] shadow-[3px_3px_0px_0px_#042047]">
        <PartyPopper className="w-4 h-4 text-rose-600" />
        <span className="text-xs sm:text-sm">Happy New Year 2027! 🎉♟️</span>
      </div>
    );
  }

  const units = [
    { label: "Days", value: String(timeLeft.days).padStart(2, "0") },
    { label: "Hrs", value: String(timeLeft.hours).padStart(2, "0") },
    { label: "Min", value: String(timeLeft.minutes).padStart(2, "0") },
    { label: "Sec", value: String(timeLeft.seconds).padStart(2, "0") },
  ];

  if (variant === "compact") {
    return (
      <div className="inline-flex items-center gap-1.5 sm:gap-2" aria-label="Countdown to New Year 2027">
        <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#ffe80a] mr-1">
          <Sparkles className="w-3.5 h-3.5" />
          2027 in:
        </span>
        {units.map((u) => (
          <div
            key={u.label}
            className="flex items-baseline gap-0.5 bg-[#042047]/80 border border-white/25 px-2 py-1 rounded-lg text-white shadow-sm"
          >
            <span className="font-mono font-black text-xs sm:text-sm text-[#ffe80a] tabular-nums">
              {u.value}
            </span>
            <span className="text-[9px] sm:text-[10px] font-bold text-sky-200 uppercase">
              {u.label[0]}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-2.5">
        <Sparkles className="w-4 h-4 text-[#ffe80a]" />
        <span className="text-xs font-black uppercase tracking-widest text-[#ffe80a]">
          Countdown to New Year 2027
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {units.map((u) => (
          <div
            key={u.label}
            className="bg-white/10 backdrop-blur-md border-2 border-white/25 rounded-2xl py-2.5 sm:py-3 px-2 text-center shadow-inner"
          >
            <div className="font-mono font-black text-xl sm:text-2xl lg:text-3xl text-[#ffe80a] tabular-nums leading-none">
              {u.value}
            </div>
            <div className="text-[10px] sm:text-xs font-bold text-sky-100 uppercase tracking-wider mt-1">
              {u.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
