"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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

type AboutTab = "about" | "strengths" | "funfacts";

export default function OpeningIntro({
  coachName,
  teamName,
  coachPhotoUrl,
  profile,
  onContinue,
}: OpeningIntroProps) {
  const [activeTab, setActiveTab] = useState<AboutTab>("about");
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="w-full max-w-5xl mx-auto px-2 sm:px-4 space-y-16 sm:space-y-24"
    >
      {/* ================= HERO SECTION (GAYA PORTFOLIO 2 KOLOM) ================= */}
      <section
        aria-label={`Profil utama ${coachName}`}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center pt-4"
      >
        {/* Kolom Kiri: Nama Besar, Deskripsi, & Tombol Aksi */}
        <div className="lg:col-span-7 text-left space-y-5">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-pill bg-pastel-mint/85 border-2 border-pastel-mint-deep/50 text-xs font-bold text-emerald-900 shadow-sm">
            <span aria-hidden="true">🟢</span>
            <span>{teamName}</span>
          </span>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-ink-primary leading-[1.05]">
            <span className="inline-block bg-pastel-peach/90 px-2.5 py-0.5 rounded-xl border-2 border-pastel-peach-deep/60 mr-1 shadow-sm">
              K
            </span>
            <SplitBlurText text={`AK ${coachName.replace(/^Kak\s+/i, "").toUpperCase()}`} delayStep={0.07} />
          </h1>

          <p className="text-sm sm:text-base font-bold tracking-wide uppercase text-pink-600">
            Coach AFL Kesayangan • Pembawa Semangat Tim
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-ink-secondary max-w-xl">
            {profile.bio}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <MagnetButton>
              <button
                type="button"
                onClick={onContinue}
                className="min-w-[44px] min-h-[44px] px-6 py-3 rounded-pill bg-pastel-pink-deep text-white font-semibold text-sm sm:text-base shadow-button hover:brightness-105 active:translate-y-0.5 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
              >
                Buka Amplop Ucapan 💌 →
              </button>
            </MagnetButton>

            <a
              href="#tentang-coach"
              className="min-w-[44px] min-h-[44px] px-5 py-3 rounded-pill bg-white/90 border-2 border-pastel-pink-deep/45 text-ink-primary font-semibold text-sm sm:text-base shadow-sm hover:bg-pastel-pink/30 transition-colors inline-flex items-center focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
            >
              Kenalan Dulu ↓
            </a>
          </div>
        </div>

        {/* Kolom Kanan: Lanyard ID Card Menggantung + Stiker Mengambang */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center min-h-[340px] sm:min-h-[380px]">
          {/* Stiker badge melayang di sekitar lanyard */}
          <span
            aria-hidden="true"
            className="absolute top-6 left-2 sm:left-4 px-3 py-1 rounded-xl bg-pastel-peach border-2 border-pastel-peach-deep/60 text-xs font-bold text-ink-primary shadow-sm -rotate-6 z-20"
          >
            COACH AFL 🏆
          </span>
          <span
            aria-hidden="true"
            className="absolute top-10 right-2 sm:right-4 px-3 py-1 rounded-xl bg-white border-2 border-pastel-lavender-deep/50 text-xs font-bold text-ink-primary shadow-sm rotate-6 z-20"
          >
            PALING SABAR 💖
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-8 left-2 sm:left-4 px-3 py-1 rounded-xl bg-pastel-lavender border-2 border-pastel-lavender-deep/60 text-xs font-bold text-ink-primary shadow-sm rotate-3 z-20"
          >
            PENUH SEMANGAT 📣
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-6 right-2 sm:right-4 px-3 py-1 rounded-xl bg-pastel-mint border-2 border-pastel-mint-deep/60 text-xs font-bold text-ink-primary shadow-sm -rotate-3 z-20"
          >
            TAWA NULAR 😆
          </span>

          {/* Tali lanyard & klip */}
          <motion.div
            animate={shouldReduceMotion ? undefined : { rotate: [-1.8, 1.8, -1.8] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
            }
            className="origin-top flex flex-col items-center"
          >
            <div
              aria-hidden="true"
              className="w-7 h-20 sm:h-24 bg-pastel-pink-deep/90 rounded-b-lg border-x-2 border-pink-300 flex flex-col items-center justify-around py-2 shadow-sm"
            >
              <span className="text-[10px] text-white">★</span>
              <span className="text-[10px] text-white">★</span>
            </div>
            <div
              aria-hidden="true"
              className="w-5 h-4 rounded-full border-4 border-ink-secondary/70 -mt-1 bg-white"
            />

            {/* Kartu ID Foto Coach */}
            <div className="w-52 sm:w-56 rounded-kawaii bg-white p-3.5 pb-4 shadow-card border-4 border-pastel-pink-deep/45 -mt-1">
              <div className="w-full h-48 sm:h-52 rounded-2xl bg-gradient-to-br from-pastel-pink/45 via-pastel-cream to-pastel-lavender/45 border border-pastel-pink/40 overflow-hidden flex items-center justify-center">
                {coachPhotoUrl ? (
                  <img
                    src={coachPhotoUrl}
                    alt={`Foto ${coachName}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 px-3 select-none text-center">
                    <span aria-hidden="true" className="text-5xl">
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
                  Head Coach • {teamName}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT COACH SECTION (DENGAN TABS) ================= */}
      <section
        id="tentang-coach"
        aria-label={`Tentang ${coachName}`}
        className="scroll-mt-8 rounded-kawaii bg-white/85 border-4 border-pastel-lavender-deep/45 shadow-card p-6 sm:p-10 paper-texture"
      >
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-ink-primary">
            TENTANG {coachName.toUpperCase()}.
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
            Kenalan lebih dekat dengan sosok di balik semangat tim kami ✨
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Bingkai Foto Kiri */}
          <div className="md:col-span-5 flex justify-center">
            <div className="w-full max-w-[260px] bg-white rounded-2xl p-3 pb-4 shadow-card border-2 border-pastel-pink-deep/40 -rotate-1">
              <div className="w-full h-56 rounded-xl bg-pastel-cream border border-pastel-pink/40 overflow-hidden flex items-center justify-center">
                {coachPhotoUrl ? (
                  <img
                    src={coachPhotoUrl}
                    alt={`Foto ${coachName}`}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-center px-4 select-none">
                    <span aria-hidden="true" className="text-5xl">
                      📸✨
                    </span>
                    <span className="text-xs font-medium text-ink-secondary">
                      Taruh foto {coachName} di{" "}
                      <code className="font-mono text-[10px]">public/images/</code>
                    </span>
                  </div>
                )}
              </div>
              <div className="mt-3 text-center">
                <p className="text-base font-bold text-ink-primary">{coachName}</p>
                <span className="inline-block mt-1 px-3 py-0.5 rounded-pill bg-pastel-pink/65 text-[11px] font-bold text-pink-800">
                  COACH AFL FAVORIT
                </span>
              </div>
            </div>
          </div>

          {/* Konten Tab Kanan */}
          <div className="md:col-span-7 space-y-5">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Detail profil coach">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "about"}
                onClick={() => setActiveTab("about")}
                className={`min-w-[44px] min-h-[44px] px-4 py-2 rounded-pill text-xs sm:text-sm font-bold transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50 ${
                  activeTab === "about"
                    ? "bg-pastel-peach border-2 border-pastel-peach-deep text-ink-primary shadow-sm"
                    : "bg-white border-2 border-pastel-cream-warm text-ink-secondary hover:bg-pastel-cream"
                }`}
              >
                👤 TENTANG
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "strengths"}
                onClick={() => setActiveTab("strengths")}
                className={`min-w-[44px] min-h-[44px] px-4 py-2 rounded-pill text-xs sm:text-sm font-bold transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50 ${
                  activeTab === "strengths"
                    ? "bg-pastel-lavender border-2 border-pastel-lavender-deep text-ink-primary shadow-sm"
                    : "bg-white border-2 border-pastel-cream-warm text-ink-secondary hover:bg-pastel-cream"
                }`}
              >
                🏆 KEUNGGULAN
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "funfacts"}
                onClick={() => setActiveTab("funfacts")}
                className={`min-w-[44px] min-h-[44px] px-4 py-2 rounded-pill text-xs sm:text-sm font-bold transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50 ${
                  activeTab === "funfacts"
                    ? "bg-pastel-mint border-2 border-pastel-mint-deep text-ink-primary shadow-sm"
                    : "bg-white border-2 border-pastel-cream-warm text-ink-secondary hover:bg-pastel-cream"
                }`}
              >
                ✨ FAKTA LUCU
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeTab === "about" && (
                <motion.div
                  key="tab-about"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3 text-sm sm:text-base text-ink-secondary leading-relaxed"
                >
                  <p>
                    Kenalin, ini{" "}
                    <span className="font-bold text-ink-primary bg-pastel-peach/60 px-1.5 rounded">
                      {coachName}
                    </span>
                    —coach yang selalu sabar membimbing kami dari yang awalnya
                    masih kaku sampai bisa kompak di lapangan.
                  </p>
                  <p>
                    Buat kami, latihan bareng Kak Afifah nggak pernah sekadar
                    ngejar teknik dan fisik, tapi juga tempat belajar saling
                    dukung, percaya diri, dan ketawa bareng setelah capek lari.
                  </p>
                </motion.div>
              )}

              {activeTab === "strengths" && (
                <motion.ul
                  key="tab-strengths"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2.5 text-sm sm:text-base text-ink-secondary"
                >
                  {profile.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 bg-pastel-cream/90 px-4 py-2.5 rounded-2xl border border-pastel-pink/30"
                    >
                      <span aria-hidden="true">🌟</span>
                      <span className="font-medium text-ink-primary">{item}</span>
                    </li>
                  ))}
                </motion.ul>
              )}

              {activeTab === "funfacts" && (
                <motion.div
                  key="tab-funfacts"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2.5 text-sm sm:text-base text-ink-secondary"
                >
                  <p className="bg-pastel-mint/45 px-4 py-3 rounded-2xl border border-pastel-mint-deep/30">
                    📣 Suara peluit Kak Afifah otomatis bikin tim langsung tegak
                    walau lagi ngos-ngosan.
                  </p>
                  <p className="bg-pastel-pink/40 px-4 py-3 rounded-2xl border border-pastel-pink-deep/30">
                    🧋 Tegas pas latihan, tapi paling sering ngingetin kami buat
                    minum &amp; makan habis latihan!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-2">
              <MagnetButton>
                <button
                  type="button"
                  onClick={onContinue}
                  className="min-w-[44px] min-h-[44px] px-6 py-3 rounded-pill bg-pastel-pink-deep text-white font-semibold text-sm sm:text-base shadow-button hover:brightness-105 active:translate-y-0.5 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
                >
                  Sekarang Buka Amplopnya Yuk 💌
                </button>
              </MagnetButton>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
