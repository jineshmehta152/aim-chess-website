"use client";

import React, { useState } from "react";
import { IS_FESTIVE_SEASON } from "@/lib/festive-config";
import { useSiteSettings } from "@/context/site-settings-context";
import NewYearCountdown from "./new-year-countdown";
import { FestiveChessIcon } from "./festive-homepage-banner";
import {
  Trophy,
  Sparkles,
  CheckCircle2,
  Send,
  MessageCircle,
  Calendar,
  Award,
  Globe2,
  Loader2,
} from "lucide-react";

export default function NewYearChallengeSection() {
  const { getWhatsAppUrl } = useSiteSettings();

  const [formData, setFormData] = useState({
    childName: "",
    age: "",
    parentName: "",
    phone: "",
    email: "",
    level: "Beginner",
    mode: "Online (Global)",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!IS_FESTIVE_SEASON) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.childName.trim() || !formData.phone.trim()) {
      setErrorMsg("Please enter the student's name and WhatsApp/mobile number.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parentName: formData.parentName || formData.childName,
          childName: formData.childName,
          guests: formData.age || "Not specified",
          phone: formData.phone,
          email: formData.email,
          package: formData.level,
          coachingMode: formData.mode,
          eventType: "New Year 2027 Chess Challenge Registration",
          message: `Registered for AIM New Year 2027 Chess Challenge. Category: ${formData.level}, Format: ${formData.mode}.`,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Could not submit registration.");
      }

      setIsSubmitted(true);
    } catch (err: any) {
      setErrorMsg(
        err?.message ||
          "Something went wrong. You can also confirm instantly via WhatsApp below!"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappText = `Hello AIM Chess Academy! I want to register ${
    formData.childName || "my child"
  } (Age: ${formData.age || "-"}) for the New Year 2027 Chess Challenge. Category: ${
    formData.level
  }, Format: ${formData.mode}. Parent: ${formData.parentName || "-"}, Phone: ${
    formData.phone || "-"
  }.`;

  return (
    <section
      id="new-year-challenge"
      className="relative py-16 sm:py-24 bg-gradient-to-br from-[#042047] via-[#092c5c] to-[#041935] text-white overflow-hidden"
    >
      {/* Ambient Festive Glows */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#00aeef]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#ffe80a]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Launch Info + Countdown */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffe80a] text-[#042047] text-xs font-black uppercase tracking-wider border-2 border-[#042047] shadow-[3px_3px_0px_0px_#00aeef]">
              <Sparkles className="w-3.5 h-3.5 text-rose-600" />
              <span>Launching Now · New Year 2027 Special</span>
            </div>

            <div className="flex items-start gap-3">
              <div className="hidden sm:flex shrink-0 bg-white/10 p-2 rounded-2xl border border-white/25 mt-1">
                <FestiveChessIcon className="w-10 h-10" />
              </div>
              <h2 className="text-3xl xs:text-4xl sm:text-5xl font-black tracking-tight leading-[1.08]">
                AIM New Year{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffe80a] via-[#fcd116] to-[#00aeef]">
                  2027 Chess Challenge
                </span>
              </h2>
            </div>

            <p className="text-sky-100 text-sm sm:text-base font-medium leading-relaxed">
              Kickstart 2027 with sharp tactics and festive fun! Join our special New Year Chess Challenge featuring puzzle sprints, friendly rapid rounds, official AIM E-Certificates, and exciting winner prizes.
            </p>

            {/* Live New Year 2027 Countdown */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-4 sm:p-5 border border-white/20 shadow-lg">
              <NewYearCountdown variant="card" />
            </div>

            {/* Challenge Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-bold">
              <div className="flex items-center gap-2.5 bg-white/10 px-4 py-3 rounded-2xl border border-white/20">
                <Trophy className="w-5 h-5 text-[#ffe80a] shrink-0" />
                <span>Trophies, Medals &amp; E-Certificates</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 px-4 py-3 rounded-2xl border border-white/20">
                <Globe2 className="w-5 h-5 text-[#00aeef] shrink-0" />
                <span>Online (Global) &amp; Offline Centres</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 px-4 py-3 rounded-2xl border border-white/20">
                <Award className="w-5 h-5 text-[#ffe80a] shrink-0" />
                <span>Beginner, Intermediate &amp; Pro Pools</span>
              </div>
              <div className="flex items-center gap-2.5 bg-white/10 px-4 py-3 rounded-2xl border border-white/20">
                <Calendar className="w-5 h-5 text-[#00aeef] shrink-0" />
                <span>Open to AIM &amp; New Young Players</span>
              </div>
            </div>
          </div>

          {/* Right Column: Registration Card */}
          <div className="lg:col-span-6">
            <div className="bg-white text-[#042047] rounded-3xl p-6 sm:p-8 border-2 border-[#042047] shadow-[8px_8px_0px_0px_#ffe80a]">
              {isSubmitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center border-2 border-emerald-500">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl font-black text-[#042047]">
                    Registration Received! 🎉♟️
                  </h3>
                  <p className="text-sm text-slate-600 font-medium max-w-md mx-auto">
                    Thank you! <strong>{formData.childName}</strong> is registered for the{" "}
                    <strong>AIM New Year 2027 Chess Challenge</strong>. Our team will share the schedule and joining details on WhatsApp shortly.
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={getWhatsAppUrl(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-black text-sm px-6 py-3 rounded-full border-2 border-[#042047] shadow-[3px_3px_0px_0px_#042047] transition-transform hover:scale-105"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Confirm on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          childName: "",
                          age: "",
                          parentName: "",
                          phone: "",
                          email: "",
                          level: "Beginner",
                          mode: "Online (Global)",
                        });
                      }}
                      className="text-xs font-bold text-[#0c71c3] hover:underline cursor-pointer"
                    >
                      Register another student
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-200 pb-3">
                    <span className="text-[11px] font-black uppercase tracking-wider text-rose-700">
                      Limited Holiday Slots
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-[#042047] mt-0.5">
                      Register for the 2027 Challenge
                    </h3>
                  </div>

                  {errorMsg && (
                    <div className="bg-rose-50 border border-rose-300 text-rose-800 text-xs font-bold px-3.5 py-2.5 rounded-xl">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-black text-[#042047] mb-1">
                        Student&apos;s Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.childName}
                        onChange={(e) =>
                          setFormData({ ...formData, childName: e.target.value })
                        }
                        placeholder="e.g., Aarav Sen"
                        className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-[#00aeef] focus:outline-none text-sm font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-[#042047] mb-1">
                        Age *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.age}
                        onChange={(e) =>
                          setFormData({ ...formData, age: e.target.value })
                        }
                        placeholder="e.g., 9 yrs"
                        className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-[#00aeef] focus:outline-none text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-black text-[#042047] mb-1">
                        Parent / Guardian Name
                      </label>
                      <input
                        type="text"
                        value={formData.parentName}
                        onChange={(e) =>
                          setFormData({ ...formData, parentName: e.target.value })
                        }
                        placeholder="Parent's name"
                        className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-[#00aeef] focus:outline-none text-sm font-medium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-[#042047] mb-1">
                        WhatsApp / Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-[#00aeef] focus:outline-none text-sm font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-xs font-black text-[#042047] mb-1">
                        Skill Category
                      </label>
                      <select
                        value={formData.level}
                        onChange={(e) =>
                          setFormData({ ...formData, level: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-[#00aeef] focus:outline-none text-sm font-bold bg-white"
                      >
                        <option value="Beginner">Beginner (Learning Rules)</option>
                        <option value="Intermediate">Intermediate (Club / Tactics)</option>
                        <option value="Advanced / Tournament">Advanced / Tournament</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-black text-[#042047] mb-1">
                        Participation Mode
                      </label>
                      <select
                        value={formData.mode}
                        onChange={(e) =>
                          setFormData({ ...formData, mode: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-[#00aeef] focus:outline-none text-sm font-bold bg-white"
                      >
                        <option value="Online (Global)">Online (Global)</option>
                        <option value="Offline (Barasat / Centres)">
                          Offline (Barasat / Centres)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-[#042047] mb-1">
                      Email Address (for E-Certificate)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="parent@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border-2 border-slate-200 focus:border-[#00aeef] focus:outline-none text-sm font-medium"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 bg-[#ffe80a] hover:bg-[#fed100] disabled:opacity-70 text-[#042047] font-black text-sm sm:text-base px-6 py-3.5 rounded-full border-2 border-[#042047] shadow-[4px_4px_0px_0px_#042047] transition-all hover:translate-x-0.5 hover:translate-y-0.5 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Join 2027 Chess Challenge</span>
                        </>
                      )}
                    </button>

                    <a
                      href={getWhatsAppUrl(whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-black text-xs sm:text-sm px-5 py-3.5 rounded-full border-2 border-emerald-600 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-600" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
