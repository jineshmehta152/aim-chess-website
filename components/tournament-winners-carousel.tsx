"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { 
  Trophy, 
  Award, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  X, 
  MapPin, 
  Calendar,
  CheckCircle2,
  ArrowRight
} from "lucide-react";
import { TOURNAMENT_WINNERS, TournamentWinner } from "@/lib/tournament-winners-data";

interface Props {
  title?: string;
  subtitle?: string;
  badge?: string;
  showExploreLink?: boolean;
}

export default function TournamentWinnersCarousel({
  title = "AIM Monthly Tournament Champions",
  subtitle = "Celebrating our talented junior & senior batch tournament winners from Barasat, Bhatrapally & Nagerbazar centres.",
  badge = "HALL OF CHAMPIONS · NOVEMBER 2026",
  showExploreLink = true
}: Props) {
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener("scroll", checkScroll, { passive: true });
      window.addEventListener("resize", checkScroll);
    }
    return () => {
      if (el) el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      const scrollAmount = direction === "left" ? -clientWidth * 0.75 : clientWidth * 0.75;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (activeLightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setActiveLightboxIndex((prev) => (prev! === 0 ? TOURNAMENT_WINNERS.length - 1 : prev! - 1));
      } else if (e.key === "ArrowRight") {
        setActiveLightboxIndex((prev) => (prev! === TOURNAMENT_WINNERS.length - 1 ? 0 : prev! + 1));
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightboxIndex]);

  return (
    <section className="relative py-16 sm:py-24 bg-gradient-to-b from-white via-sky-50/40 to-white text-[#042047] overflow-hidden" id="tournament-winners-carousel">
      {/* Decorative Glows */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-[#ffe80a]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-[#00aeef]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Left-Right Arrows */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div className="space-y-2.5 max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#042047] text-[#ffe80a] text-xs font-black uppercase tracking-wider shadow-[3px_3px_0px_0px_#ffe80a] border-2 border-[#042047]">
              <Trophy className="w-3.5 h-3.5 fill-[#ffe80a]" />
              <span>{badge}</span>
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-4xl font-black text-[#042047] tracking-tight leading-tight">
              {title.split("Champions")[0]}
              <span className="bg-[#ffe80a] text-[#042047] px-3 py-0.5 rounded-2xl inline-block shadow-sm">
                Champions
              </span>
            </h2>

            <p className="text-slate-600 text-xs sm:text-base font-medium leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2.5 shrink-0 self-start md:self-end">
            <button
              onClick={() => handleScroll("left")}
              disabled={!canScrollLeft}
              className={`w-11 h-11 rounded-2xl border-2 border-[#042047] flex items-center justify-center transition-all ${
                canScrollLeft 
                  ? "bg-white text-[#042047] shadow-[3px_3px_0px_0px_#042047] hover:bg-[#ffe80a] hover:translate-x-0.5 hover:translate-y-0.5 cursor-pointer" 
                  : "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed"
              }`}
              aria-label="Previous winner"
            >
              <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
            </button>
            <button
              onClick={() => handleScroll("right")}
              disabled={!canScrollRight}
              className={`w-11 h-11 rounded-2xl border-2 border-[#042047] flex items-center justify-center transition-all ${
                canScrollRight 
                  ? "bg-white text-[#042047] shadow-[3px_3px_0px_0px_#042047] hover:bg-[#ffe80a] hover:translate-x-0.5 hover:translate-y-0.5 cursor-pointer" 
                  : "bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed"
              }`}
              aria-label="Next winner"
            >
              <ChevronRight className="w-5 h-5 stroke-[2.5]" />
            </button>

            {showExploreLink && (
              <Link
                href="/achievements"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-[#042047] text-white font-black text-xs uppercase tracking-wider hover:bg-[#00aeef] transition-colors ml-2"
              >
                <span>Full Hall of Fame</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </div>
        </div>

        {/* Scrollable Carousel Track */}
        <div 
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-[#00aeef]/30 scrollbar-track-transparent select-none -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8"
          style={{ scrollbarWidth: "thin" }}
        >
          {TOURNAMENT_WINNERS.map((winner, idx) => (
            <div
              key={winner.id}
              onClick={() => setActiveLightboxIndex(idx)}
              className="w-[280px] xs:w-[320px] sm:w-[350px] shrink-0 snap-start group cursor-pointer"
            >
              <div className="relative rounded-[28px] overflow-hidden border-[3px] border-[#042047] bg-white shadow-[6px_6px_0px_0px_#042047] group-hover:shadow-[2px_2px_0px_0px_#042047] group-hover:translate-x-1 group-hover:translate-y-1 transition-all duration-200 flex flex-col">
                
                {/* Poster Graphic Container (Exact 1:1 or 4:5 Poster Aspect Ratio) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-900">
                  <Image
                    src={winner.image}
                    alt={`${winner.name} - ${winner.rank}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 300px, 380px"
                    priority={idx < 4}
                  />

                  {/* Top Floating Badge */}
                  <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#042047]/90 backdrop-blur-md text-white text-[11px] font-black uppercase tracking-wider border border-white/20 shadow-md">
                    <Trophy className="w-3 h-3 text-[#ffe80a] fill-[#ffe80a]" />
                    <span>{winner.rank}</span>
                  </div>

                  {/* Center Tag Overlay on Bottom of Image */}
                  <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-[11px] font-bold text-white bg-[#042047]/85 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 text-[#ffe80a] shrink-0" />
                      <span className="truncate">{winner.center}</span>
                    </span>
                    <span className="text-[#ffe80a] shrink-0 font-black">{winner.batch}</span>
                  </div>
                </div>

                {/* Card Bottom Meta Bar */}
                <div className="p-4 bg-white space-y-1 text-left border-t-2 border-[#042047]">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-black text-[#042047] tracking-tight group-hover:text-[#0c71c3] transition-colors truncate">
                      {winner.name}
                    </h3>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider ${winner.badgeColor}`}>
                      {winner.rank}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 font-semibold truncate">
                    {winner.tournament} · {winner.month}
                  </p>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal for High-Resolution View */}
      {activeLightboxIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          onClick={() => setActiveLightboxIndex(null)}
        >
          <div 
            className="relative max-w-2xl w-full bg-[#042047] border-[3px] border-[#00aeef] rounded-[28px] overflow-hidden shadow-2xl p-3 sm:p-5 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveLightboxIndex(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors z-20 cursor-pointer"
              aria-label="Close image preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Lightbox Poster Image */}
            <div className="relative w-full aspect-[4/5] max-h-[75vh] rounded-2xl overflow-hidden border border-white/20 bg-black">
              <Image
                src={TOURNAMENT_WINNERS[activeLightboxIndex].image}
                alt={`${TOURNAMENT_WINNERS[activeLightboxIndex].name} - ${TOURNAMENT_WINNERS[activeLightboxIndex].rank}`}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Footer Details */}
            <div className="mt-3 sm:mt-4 text-center text-white space-y-0.5">
              <div className="text-base sm:text-lg font-black text-[#ffe80a]">
                {TOURNAMENT_WINNERS[activeLightboxIndex].name} — {TOURNAMENT_WINNERS[activeLightboxIndex].rank}
              </div>
              <div className="text-xs text-slate-300 font-medium">
                {TOURNAMENT_WINNERS[activeLightboxIndex].tournament} ({TOURNAMENT_WINNERS[activeLightboxIndex].month}) · {TOURNAMENT_WINNERS[activeLightboxIndex].center}
              </div>
            </div>

            {/* Prev / Next controls inside modal */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveLightboxIndex((prev) => (prev! === 0 ? TOURNAMENT_WINNERS.length - 1 : prev! - 1));
              }}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#042047]/80 hover:bg-[#042047] text-white border border-white/30 flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setActiveLightboxIndex((prev) => (prev! === TOURNAMENT_WINNERS.length - 1 ? 0 : prev! + 1));
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#042047]/80 hover:bg-[#042047] text-white border border-white/30 flex items-center justify-center transition-transform hover:scale-110 cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
