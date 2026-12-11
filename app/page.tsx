"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  COACH_PROFILE,
  GALLERY_PHOTOS,
  MEMORIES,
  MESSAGES,
  TEAM_CONFIG,
  TEAM_TIMELINE,
} from "@/data/messages";
import BackgroundDecor from "@/components/BackgroundDecor";
import MusicToggle from "@/components/MusicToggle";
import OpeningIntro from "@/components/OpeningIntro";
import SplitBlurText from "@/components/SplitBlurText";
import ShinyText from "@/components/ShinyText";
import StarBorder from "@/components/StarBorder";

const Envelope = dynamic(() => import("@/components/Envelope"));
const EnvelopeTransition = dynamic(
  () => import("@/components/EnvelopeTransition")
);
const MessageCard = dynamic(() => import("@/components/MessageCard"));
const SupportButton = dynamic(() => import("@/components/SupportButton"));
const MagicBento = dynamic(() => import("@/components/MagicBento"));
const MemoryBoard = dynamic(() => import("@/components/MemoryBoard"));
const TeamTimeline = dynamic(() => import("@/components/TeamTimeline"));
const MasonryGallery = dynamic(() => import("@/components/MasonryGallery"));

type PageStage = "intro" | "envelope" | "transition" | "main";

export default function HomePage() {
  const [stage, setStage] = useState<PageStage>("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [cheerCount, setCheerCount] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const markCardOpened = useCallback((index: number) => {
    const target = MESSAGES[index];
    if (!target) return;
    setOpenedIds((prev) =>
      prev.includes(target.id) ? prev : [...prev, target.id]
    );
  }, []);

  const handleOpenEnvelope = () => {
    setStage("transition");
  };

  const handleTransitionComplete = useCallback(() => {
    setStage("main");
    setCurrentIndex(0);
    markCardOpened(0);
  }, [markCardOpened]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => {
      const nextIdx = (prev - 1 + MESSAGES.length) % MESSAGES.length;
      markCardOpened(nextIdx);
      return nextIdx;
    });
  }, [markCardOpened]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => {
      const nextIdx = (prev + 1) % MESSAGES.length;
      markCardOpened(nextIdx);
      return nextIdx;
    });
  }, [markCardOpened]);

  const handleReset = () => {
    setStage("intro");
    setCurrentIndex(0);
    setOpenedIds([]);
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (stage !== "main") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") {
        handlePrev();
      } else if (event.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [stage, handlePrev, handleNext]);

  const allCardsOpened =
    MESSAGES.length > 0 && openedIds.length === MESSAGES.length;

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center px-3.5 sm:px-6 pt-16 pb-14 sm:py-16 z-10 overflow-x-hidden">
      <BackgroundDecor />
      <MusicToggle audioUrl={TEAM_CONFIG.audioUrl} />
      {stage === "transition" && (
        <EnvelopeTransition onComplete={handleTransitionComplete} />
      )}

      <div className="relative z-10 w-full max-w-5xl mx-auto">
        <AnimatePresence mode="wait">
          {stage === "intro" && (
            <OpeningIntro
              key="opening-intro"
              coachName={TEAM_CONFIG.coachName}
              teamName={TEAM_CONFIG.teamName}
              coachPhotoUrl={TEAM_CONFIG.coachPhotoUrl}
              profile={COACH_PROFILE}
              onContinue={() => setStage("envelope")}
            />
          )}

          {stage === "envelope" && (
            <Envelope
              key="intro-envelope"
              coachName={TEAM_CONFIG.coachName}
              teamName={TEAM_CONFIG.teamName}
              onOpenComplete={handleOpenEnvelope}
            />
          )}

          {stage === "main" && (
            <motion.div
              key="cards-stage"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex flex-col items-center gap-10 sm:gap-12"
            >
              {/* Header mini */}
              <header className="text-center space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill bg-white/85 border border-pastel-pink-deep/40 text-xs font-semibold shadow-sm">
                  <span aria-hidden="true">🏆</span>
                  <ShinyText text={TEAM_CONFIG.teamName} />
                </span>
                <h1 className="text-2xl sm:text-3xl font-bold text-ink-primary">
                  <SplitBlurText text={`Terima Kasih, ${TEAM_CONFIG.coachName}! 💖`} />
                </h1>
                <p className="text-xs sm:text-sm font-medium text-ink-secondary/85 animate-pulse pt-1">
                  Scroll ke bawah untuk baca kenangan &amp; kartu ucapan kami ↓
                </p>
              </header>

              {/* Magic Bento Apresiasi */}
              <div id="bento" className="scroll-mt-6 w-full">
                <MagicBento />
              </div>

              {/* Papan Kenangan Polaroid */}
              <div id="polaroid" className="scroll-mt-6 w-full">
                <MemoryBoard memories={MEMORIES} />
              </div>

              {/* Timeline Mini Perjalanan Tim */}
              <div id="timeline" className="scroll-mt-6 w-full">
                <TeamTimeline events={TEAM_TIMELINE} />
              </div>

              {/* Kartu Ucapan Anggota Tim (di bagian paling bawah) */}
              <section
                id="kartu"
                aria-label="Kartu ucapan dari anggota tim"
                className="scroll-mt-6 w-full flex flex-col items-center gap-6 pt-2"
              >
                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill bg-white/85 border border-pastel-pink-deep/40 text-xs font-semibold text-ink-secondary shadow-sm">
                    <span aria-hidden="true">💌</span>
                    <span>Pesan Spesial Tim</span>
                  </span>
                  <h2 className="mt-2 text-xl sm:text-2xl font-bold text-ink-primary">
                    Kartu Ucapan Untuk {TEAM_CONFIG.coachName}
                  </h2>
                </div>

                <MessageCard
                  message={MESSAGES[currentIndex]}
                  currentIndex={currentIndex}
                  totalCount={MESSAGES.length}
                  onPrev={handlePrev}
                  onNext={handleNext}
                />

                <SupportButton
                  count={cheerCount}
                  onCheer={() => setCheerCount((c) => c + 1)}
                />
              </section>

              {/* Masonry Gallery di bawah kartu ucapan */}
              <div id="galeri" className="scroll-mt-6 w-full">
                <MasonryGallery photos={GALLERY_PHOTOS} />
              </div>

              {/* Pesan penutup (easter egg) dengan StarBorder & ShinyText */}
              <AnimatePresence>
                {allCardsOpened && (
                  <motion.section
                    aria-label="Pesan penutup dari seluruh tim"
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.94, y: 16 }
                    }
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }}
                    className="w-full max-w-2xl mx-auto"
                  >
                    <StarBorder>
                      <div className="p-6 sm:p-8 text-center">
                        <div aria-hidden="true" className="text-3xl mb-2">
                          🎉🏆💖
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold">
                          <ShinyText text={TEAM_CONFIG.closingTitle} />
                        </h2>
                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-ink-secondary max-w-xl mx-auto">
                          {TEAM_CONFIG.closingMessage}
                        </p>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="mt-6 min-w-[44px] min-h-[44px] px-6 py-2.5 rounded-pill bg-pastel-lavender-deep text-white font-semibold text-sm sm:text-base shadow-sm hover:brightness-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-lavender-deep/50"
                        >
                          Baca lagi dari awal 🔄
                        </button>
                      </div>
                    </StarBorder>
                  </motion.section>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
