"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { CoachProfile } from "@/data/messages";
import MagnetButton from "./MagnetButton";
import SplitBlurText from "./SplitBlurText";

type OpeningIntroProps = {
  coachName: string;
  teamName: string;
  coachPhotoUrl: string | null;
  profile: CoachProfile;
  onContinue: () => void;
};

const COACH_BADGES = [
  { label: "COACH AFL ", bg: "bg-pastel-peach border-pastel-peach-deep/60", desktopPos: "top-4 left-2", rot: "-rotate-6" },
  { label: "SUPPORTIVE ", bg: "bg-white border-pastel-lavender-deep/50", desktopPos: "top-12 right-2", rot: "rotate-6" },
  { label: "PENUH SEMANGAT ", bg: "bg-pastel-lavender border-pastel-lavender-deep/60", desktopPos: "bottom-1 left-2", rot: "rotate-3" },
  { label: "TAWA NULAR ", bg: "bg-pastel-mint border-pastel-mint-deep/60", desktopPos: "bottom-1 right-2", rot: "-rotate-3" },
];

export default function OpeningIntro({
  coachName,
  teamName,
  coachPhotoUrl,
  profile,
  onContinue,
}: OpeningIntroProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-5xl mx-auto px-1 sm:px-4"
    >
      {/* ================= HERO SECTION (RESPONSIVE MOBILE + DESKTOP) ================= */}
      <section
        aria-label={`Profil utama ${coachName}`}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center pt-2 sm:pt-4"
      >
        {/* Kolom Kiri: Nama Besar, Deskripsi, & Tombol Aksi */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-4 sm:space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-pastel-mint/85 border-2 border-pastel-mint-deep/50 text-xs font-bold text-emerald-900 shadow-sm">
            <span aria-hidden="true">🟢</span>
            <span>{teamName}</span>
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink-primary leading-[1.15] flex flex-col items-center lg:items-start">
            <span className="inline-flex items-center flex-wrap justify-center lg:justify-start">
              <span className="inline-block bg-pastel-peach/90 px-2 py-0.5 rounded-xl border-2 border-pastel-peach-deep/60 mr-0.5 shadow-sm">
                A
              </span>
              <SplitBlurText text="nnisa Nadhiratu" delayStep={0.07} />
            </span>
            <SplitBlurText text="Afifah" delayStep={0.14} />
          </h1>

          <p className="text-xs sm:text-base font-bold tracking-wide uppercase text-pink-600">
            Coach AIESEC Future Leaders • Pembimbing Kami Bertumbuh
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-ink-secondary max-w-xl mx-auto lg:mx-0">
            {profile.bio}
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <MagnetButton>
              <button
                type="button"
                onClick={onContinue}
                className="min-w-[44px] min-h-[44px] px-6 sm:px-7 py-3 sm:py-3.5 rounded-pill bg-pastel-pink-deep text-white font-semibold text-sm sm:text-base shadow-button hover:brightness-105 active:translate-y-0.5 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
              >
                Buka Amplop Ucapan 💌 →
              </button>
            </MagnetButton>
          </div>
        </div>

        {/* Kolom Kanan: Lanyard ID Card Menggantung + Stiker */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center lg:min-h-[420px] lg:px-4 lg:pb-12">
          {/* Stiker badge melayang hanya di layar besar (lg) agar tidak bertumpuk di HP */}
          {COACH_BADGES.map((badge) => (
            <span
              key={badge.label}
              aria-hidden="true"
              className={`hidden lg:inline-block absolute ${badge.desktopPos} px-3 py-1 rounded-xl border-2 text-xs font-bold text-ink-primary shadow-sm ${badge.bg} ${badge.rot} z-10`}
            >
              {badge.label}
            </span>
          ))}

          {/* Tali lanyard & klip */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: [-1.8, 1.8, -1.8] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
            className="relative z-20 origin-top flex flex-col items-center"
          >
            <div
              aria-hidden="true"
              className="w-6 sm:w-7 h-14 sm:h-24 bg-pastel-pink-deep/90 rounded-b-lg border-x-2 border-pink-300 flex flex-col items-center justify-around py-1.5 shadow-sm"
            >
              <span className="text-[10px] text-white">★</span>
              <span className="text-[10px] text-white">★</span>
            </div>
            <div
              aria-hidden="true"
              className="w-5 h-4 rounded-full border-4 border-ink-secondary/70 -mt-1 bg-white"
            />

            {/* Kartu ID Foto Coach */}
            <div className="w-48 sm:w-56 rounded-kawaii bg-white p-3 sm:p-3.5 pb-4 shadow-card border-4 border-pastel-pink-deep/45 -mt-1">
              <div className="w-full h-44 sm:h-52 rounded-2xl bg-gradient-to-br from-pastel-pink/45 via-pastel-cream to-pastel-lavender/45 border border-pastel-pink/40 overflow-hidden flex items-center justify-center">
                {coachPhotoUrl ? (
                  <img
                    src={coachPhotoUrl}
                    alt={`Foto ${coachName}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 px-3 select-none text-center">
                    <span aria-hidden="true" className="text-4xl sm:text-5xl">
                      👩‍🏫🏆
                    </span>
                    <span className="text-[11px] font-semibold text-ink-secondary bg-white/85 px-3 py-1 rounded-pill shadow-sm">
                      Slot Foto {coachName}
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-3 text-center">
                <p className="font-hand text-2xl font-bold text-ink-primary leading-none">
                  {coachName}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-pink-600">
                  Coach • {teamName}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stiker badge rapi berbaris di bawah kartu untuk HP/tablet */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:hidden">
            {COACH_BADGES.map((badge) => (
              <span
                key={badge.label}
                className={`px-3 py-1 rounded-xl border-2 text-[11px] font-bold text-ink-primary shadow-sm ${badge.bg}`}
              >
                {badge.label}
              </span>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
