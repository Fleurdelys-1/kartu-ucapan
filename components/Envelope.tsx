"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import MagnetButton from "./MagnetButton";

type EnvelopeProps = {
  coachName: string;
  teamName: string;
  onOpenComplete: () => void;
};

export default function Envelope({
  coachName,
  teamName,
  onOpenComplete,
}: EnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);

    if (!shouldReduceMotion) {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.58 },
        colors: ["#FFD6E0", "#FFE2C8", "#E6DCFF", "#D5F5E3", "#F48FB1"],
      });
    }

    const delay = shouldReduceMotion ? 150 : 750;
    window.setTimeout(() => {
      onOpenComplete();
    }, delay);
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.06, y: -24 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="flex flex-col items-center justify-center text-center px-4 py-8 w-full max-w-md mx-auto"
    >
      <div className="mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-pill bg-white/80 border-2 border-pastel-lavender-deep/40 shadow-sm text-xs sm:text-sm font-medium text-ink-secondary">
        <span aria-hidden="true">🏆</span>
        <span>{teamName}</span>
        <span aria-hidden="true">✨</span>
      </div>

      <motion.button
        type="button"
        onClick={handleOpen}
        disabled={isOpening}
        aria-label={`Buka amplop ucapan untuk ${coachName}`}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.03, rotate: -1 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
        animate={
          isOpening
            ? shouldReduceMotion
              ? { opacity: 0.7 }
              : { scale: [1, 1.08, 0.98, 1.04], y: [0, -10, 0] }
            : shouldReduceMotion
              ? undefined
              : { y: [0, -6, 0] }
        }
        transition={
          isOpening
            ? { duration: 0.65, ease: "easeInOut" }
            : { duration: 3, repeat: Infinity, ease: "easeInOut" }
        }
        className="group relative w-72 sm:w-80 h-52 sm:h-56 rounded-kawaii bg-pastel-cream-warm border-4 border-pastel-pink-deep/60 shadow-card p-6 flex flex-col items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/60 overflow-hidden"
      >
        {/* Flap segitiga amplop atas */}
        <motion.div
          aria-hidden="true"
          animate={
            isOpening && !shouldReduceMotion
              ? { rotateX: 165, y: -12, opacity: 0.7 }
              : { rotateX: 0, y: 0, opacity: 1 }
          }
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="absolute top-0 left-0 right-0 h-24 bg-pastel-pink/80 border-b-2 border-pastel-pink-deep/40 origin-top"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          }}
        />

        {/* Sticker dekoratif sudut */}
        <span
          aria-hidden="true"
          className="absolute top-3 left-4 text-xl -rotate-12 select-none"
        >
          🌸
        </span>
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-4 text-xl rotate-12 select-none"
        >
          📣
        </span>

        {/* Segel hati di tengah */}
        <motion.div
          aria-hidden="true"
          animate={
            isOpening && !shouldReduceMotion
              ? { scale: [1, 1.35, 0], rotate: 18 }
              : { scale: 1 }
          }
          transition={{ duration: 0.4 }}
          className="relative z-10 w-12 h-12 rounded-full bg-pastel-pink-deep text-white flex items-center justify-center text-2xl shadow-md mb-3 border-2 border-white"
        >
          💌
        </motion.div>

        <h1 className="relative z-10 text-2xl sm:text-3xl font-bold text-ink-primary tracking-tight">
          Untuk {coachName}
        </h1>
        <p className="relative z-10 mt-1.5 text-sm font-medium text-ink-secondary">
          Dari kami yang sering bikin Kakak gemas 😆
        </p>
      </motion.button>

      <motion.div
        animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="mt-6"
      >
        <MagnetButton>
          <button
            type="button"
            onClick={handleOpen}
            disabled={isOpening}
            className="min-w-[44px] min-h-[44px] px-7 py-3 rounded-pill bg-pastel-pink-deep text-white font-semibold text-base shadow-button active:translate-y-1 transition-all hover:brightness-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
          >
            {isOpening ? "Membuka amplop... ✨" : "Ketuk untuk membuka 💌"}
          </button>
        </MagnetButton>
      </motion.div>
    </motion.div>
  );
}
