"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { IS_FESTIVE_SEASON } from "@/lib/festive-config";
import { FestiveChessIcon } from "./festive-homepage-banner";
import {
  Trophy,
  Sparkles,
  Calendar,
  Award,
  ArrowRight,
  X,
  Star,
  Heart,
} from "lucide-react";

interface FestiveMoment {
  id: number;
  image: string;
  title: string;
  badge: string;
  caption: string;
}

const FESTIVE_MOMENTS: FestiveMoment[] = [
  {
    id: 1,
    image: "/images/festive/christmas-poster-batches.jpg",
    title: "Little Champions, Big Smiles!",
    badge: "Dec 2026 · 5:00 PM & 6:20 PM Batches",
    caption:
      "Wednesday evening batches celebrated Christmas 2026 with festive chess games, creative art, and joyful memories.",
  },
  {
    id: 2,
    image: "/images/festive/christmas-group-coach.jpg",
    title: "Classroom Chess & Holiday Cheer",
    badge: "Barasat Centre · Coach & Students",
    caption:
      "Coach & young prodigies gathered around the board for our special December 2026 Christmas chess session.",
  },
  {
    id: 3,
    image: "/images/festive/christmas-poster-joy.jpg",
    title: "Moments of Joy, Creativity & Togetherness",
    badge: "Christmas Celebration 2026",
    caption:
      "Students dressed in festive red & Santa hats brought unstoppable energy and teamwork to the academy.",
  },
  {
    id: 4,
    image: "/images/festive/christmas-santa-group.jpg",
    title: "Santa Squad Ready for Checkmates",
    badge: "Junior Champions · Dec 2026",
    caption:
      "Our junior batch stars posing together after their festive practice matches and holiday activities.",
  },
];

const DECEMBER_HIGHLIGHTS = [
  {
    icon: Trophy,
    title: "Year-End Batch Champions",
    metric: "100% Participation",
    desc: "Students across Barasat, Bhatrapally, Nagerbazar & Global Online batches completed December tactical challenges.",
    accent: "bg-[#ffe80a] text-[#042047]",
  },
  {
    icon: Star,
    title: "Christmas Chess & Art Showcase",
    metric: "5:00 PM & 6:20 PM",
    desc: "Young minds combined chess creativity with festive drawing & storytelling during our Wednesday Celebration.",
    accent: "bg-rose-100 text-rose-800",
  },
  {
    icon: Award,
    title: "2026 → 2027 Rising Stars",
    metric: "FIDE & Scholastic Ready",
    desc: "Graduating December cohorts are stepping into 2027 with stronger endgames, puzzle accuracy & tournament confidence.",
    accent: "bg-sky-100 text-[#042047]",
  },
];

export default function FestiveDecemberSection() {
  const [lightboxImage, setLightboxImage] = useState<FestiveMoment | null>(null);

  if (!IS_FESTIVE_SEASON) return null;

  return (
    <section
      id="festive-december"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-rose-50/70 via-white to-sky-50/50 text-[#042047] overflow-hidden border-y border-rose-200/70"
    >
      {/* Subtle festive background glows */}
      <div className="absolute -top-24 -right-24 w-80 h-80 bg-rose-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#ffe80a]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#991b1b] text-white text-xs font-black uppercase tracking-wider border-2 border-[#042047] shadow-[3px_3px_0px_0px_#ffe80a]">
              <Sparkles className="w-3.5 h-3.5 text-[#ffe80a]" />
              <span>Festive December 2026 · Student Highlights</span>
            </div>

            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-5xl font-black text-[#042047] tracking-tight leading-tight">
              Christmas Celebration &amp;{" "}
              <span className="bg-[#ffe80a] text-[#042047] px-3 py-0.5 rounded-2xl inline-block border-2 border-[#042047] shadow-[3px_3px_0px_0px_#042047]">
                December Achievers
              </span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
              Celebrating our little champions&apos; joy, creativity, and year-end chess progress from our December 2026 Christmas Celebration at AIM Chess Academy.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <div className="hidden sm:flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border-2 border-[#042047] shadow-[3px_3px_0px_0px_#042047]">
              <FestiveChessIcon className="w-7 h-7" />
              <div className="text-left">
                <div className="text-[11px] font-black uppercase text-rose-700">December 2026</div>
                <div className="text-xs font-bold text-[#042047]">Holiday Special</div>
              </div>
            </div>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 bg-[#042047] hover:bg-[#092c5c] text-white font-black text-xs sm:text-sm px-5 py-3 rounded-full border-2 border-[#042047] shadow-[3px_3px_0px_0px_#00aeef] transition-transform hover:scale-105"
            >
              <span>All Student Achievements</span>
              <ArrowRight className="w-4 h-4 text-[#ffe80a]" />
            </Link>
          </div>
        </div>

        {/* 3 Festive December Achievement Highlight Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10 sm:mb-12">
          {DECEMBER_HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white rounded-3xl p-6 border-2 border-[#042047] shadow-[5px_5px_0px_0px_#042047] hover:-translate-y-1 transition-transform"
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#042047] text-[#ffe80a] flex items-center justify-center border-2 border-[#042047]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-[11px] font-black uppercase tracking-wider px-3 py-1 rounded-full border border-[#042047]/20 ${item.accent}`}
                  >
                    {item.metric}
                  </span>
                </div>
                <h3 className="text-lg font-black text-[#042047] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Photo Showcase Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FESTIVE_MOMENTS.map((moment) => (
            <button
              key={moment.id}
              type="button"
              onClick={() => setLightboxImage(moment)}
              className="group text-left bg-white rounded-3xl overflow-hidden border-2 border-[#042047] shadow-[5px_5px_0px_0px_#042047] hover:shadow-[7px_7px_0px_0px_#991b1b] hover:-translate-y-1 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative w-full aspect-[4/3] bg-slate-100 overflow-hidden">
                <Image
                  src={moment.image}
                  alt={moment.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 left-3 bg-[#991b1b]/95 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border border-[#ffe80a]/70 shadow-sm">
                  {moment.badge}
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-black text-base text-[#042047] group-hover:text-[#991b1b] transition-colors">
                    {moment.title}
                  </h4>
                  <p className="text-xs text-slate-600 font-medium mt-1.5 leading-relaxed">
                    {moment.caption}
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-[#0c71c3]">
                  <span className="inline-flex items-center gap-1">
                    <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                    AIM Christmas 2026
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    View Photo
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-[#042047]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative bg-white rounded-3xl max-w-3xl w-full overflow-hidden border-2 border-[#042047] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-[#042047] text-white hover:bg-rose-700 flex items-center justify-center border-2 border-white shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative w-full aspect-[4/3] bg-slate-900">
              <Image
                src={lightboxImage.image}
                alt={lightboxImage.title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
            <div className="p-5 bg-white">
              <span className="inline-block text-[11px] font-black uppercase tracking-wider text-rose-700 mb-1">
                {lightboxImage.badge}
              </span>
              <h3 className="text-xl font-black text-[#042047]">{lightboxImage.title}</h3>
              <p className="text-sm text-slate-600 font-medium mt-1">{lightboxImage.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
