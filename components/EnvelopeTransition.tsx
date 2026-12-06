"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type EnvelopeTransitionProps = {
  onComplete: () => void;
};

type FlowerBurstItem = {
  src: string;
  top: string;
  left: string;
  size: string;
  delay: number;
  rotate: number;
};

const CURTAIN_FLOWERS: FlowerBurstItem[] = [
  { src: "/images/flowers/tulip.png", top: "12%", left: "15%", size: "w-36 sm:w-48", delay: 0, rotate: -12 },
  { src: "/images/flowers/sunflower.png", top: "15%", left: "78%", size: "w-40 sm:w-52", delay: 0.05, rotate: 14 },
  { src: "/images/flowers/cherry.png", top: "48%", left: "22%", size: "w-44 sm:w-56", delay: 0.08, rotate: 8 },
  { src: "/images/flowers/rose.png", top: "45%", left: "50%", size: "w-52 sm:w-64", delay: 0.03, rotate: -6 },
  { src: "/images/flowers/lavender.png", top: "52%", left: "80%", size: "w-40 sm:w-52", delay: 0.1, rotate: 16 },
  { src: "/images/flowers/daisy.png", top: "82%", left: "24%", size: "w-40 sm:w-52", delay: 0.07, rotate: -10 },
  { src: "/images/flowers/tulip.png", top: "80%", left: "72%", size: "w-44 sm:w-56", delay: 0.12, rotate: 12 },
];

export default function EnvelopeTransition({
  onComplete,
}: EnvelopeTransitionProps) {
  const [phase, setPhase] = useState<"loading" | "curtain" | "opening">("loading");
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const quick = window.setTimeout(onComplete, 450);
      return () => window.clearTimeout(quick);
    }

    const curtainTimer = window.setTimeout(() => {
      setPhase("curtain");
    }, 950);

    const openTimer = window.setTimeout(() => {
      setPhase("opening");
    }, 1550);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 1950);

    return () => {
      window.clearTimeout(curtainTimer);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, shouldReduceMotion]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat kartu ucapan dan transisi bunga"
      className="fixed inset-0 z-50 flex items-center justify-center bg-pastel-cream overflow-hidden"
    >
      {/* Fase 1: Animasi Loading */}
      {phase === "loading" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center text-center px-6 max-w-sm w-full"
        >
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : { rotate: 360, scale: [1, 1.12, 1] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    rotate: { duration: 2.2, repeat: Infinity, ease: "linear" },
                    scale: { duration: 1.1, repeat: Infinity, ease: "easeInOut" },
                  }
            }
            className="w-20 h-20 rounded-full bg-white shadow-card border-2 border-pastel-pink-deep/40 flex items-center justify-center p-2 mb-5"
          >
            <img
              src="/images/flowers/cherry.png"
              alt=""
              className="w-full h-full object-contain"
            />
          </motion.div>

          <p className="text-base sm:text-lg font-bold text-ink-primary">
            Menyiapkan kejutan untuk Kak Afifah...
          </p>
          <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
            Merangkai pesan &amp; bunga dari tim 🌸
          </p>

          {/* Progress bar pastel */}
          <div className="mt-5 w-full h-3.5 rounded-pill bg-pastel-pink/45 border border-pastel-pink-deep/30 overflow-hidden p-0.5">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
              className="h-full rounded-pill bg-gradient-to-r from-pastel-pink-deep via-pastel-peach-deep to-pastel-lavender-deep"
            />
          </div>
        </motion.div>
      )}

      {/* Fase 2 & 3: Tirai Bunga Menutup Layar lalu Membuka */}
      {(phase === "curtain" || phase === "opening") && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: phase === "opening" ? 0 : 1 }}
          transition={{ duration: 0.42, ease: "easeInOut" }}
          className="fixed inset-0 bg-gradient-to-br from-pastel-pink via-pastel-cream to-pastel-lavender flex items-center justify-center overflow-hidden"
        >
          {CURTAIN_FLOWERS.map((flower, idx) => (
            <motion.img
              key={idx}
              src={flower.src}
              alt=""
              style={{ top: flower.top, left: flower.left }}
              initial={{
                opacity: 0,
                x: "-50%",
                y: "-50%",
                scale: 0.2,
                rotate: flower.rotate - 20,
              }}
              animate={
                phase === "opening"
                  ? {
                      opacity: 0,
                      x: "-50%",
                      y: "-50%",
                      scale: 2.2,
                      rotate: flower.rotate + 18,
                    }
                  : {
                      opacity: 1,
                      x: "-50%",
                      y: "-50%",
                      scale: 1.55,
                      rotate: flower.rotate,
                    }
              }
              transition={{
                duration: 0.55,
                delay: phase === "opening" ? 0 : flower.delay,
                type: "spring",
                stiffness: 160,
                damping: 16,
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 ${flower.size} object-contain pointer-events-none select-none drop-shadow-lg`}
            />
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: phase === "opening" ? 0 : 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="relative z-10 px-6 py-3 rounded-pill bg-white/90 shadow-card border-2 border-pastel-pink-deep/50"
          >
            <span className="font-hand text-2xl sm:text-3xl font-bold text-ink-primary">
              Untuk Kak Afifah 🌸✨
            </span>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
