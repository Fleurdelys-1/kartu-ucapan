"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import MagnetButton from "./MagnetButton";

type Particle = {
  id: number;
  x: number;
  y: number;
  emoji: string;
  rotate: number;
};

const PARTICLE_EMOJIS = ["💖", "⭐", "✨", "🌸", "💛"];

type SupportButtonProps = {
  count: number;
  onCheer: () => void;
};

export default function SupportButton({ count, onCheer }: SupportButtonProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const shouldReduceMotion = useReducedMotion();

  const handleClick = () => {
    onCheer();

    if (shouldReduceMotion) return;

    const batchId = Date.now();
    const newParticles: Particle[] = Array.from({ length: 7 }, (_, i) => {
      const angle = (i / 7) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
      const distance = 42 + Math.random() * 28;
      return {
        id: batchId + i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 16,
        emoji: PARTICLE_EMOJIS[i % PARTICLE_EMOJIS.length],
        rotate: Math.round((Math.random() - 0.5) * 50),
      };
    });

    setParticles((prev) => [...prev.slice(-14), ...newParticles]);

    window.setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !newParticles.some((np) => np.id === p.id))
      );
    }, 750);
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <MagnetButton>
        <motion.button
          type="button"
          onClick={handleClick}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
          aria-label={`Kirim semangat untuk Kak Afifah. Total semangat terkirim: ${count}`}
          className="relative z-10 min-w-[44px] min-h-[44px] px-5 py-2.5 rounded-pill bg-pastel-pink-deep text-white font-semibold text-sm sm:text-base shadow-button active:translate-y-0.5 transition-all hover:brightness-105 flex items-center gap-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
        >
          <span aria-hidden="true" className="text-lg">
            💖
          </span>
          <span>Kirim Semangat</span>
          <span className="ml-1 px-2 py-0.5 rounded-pill bg-white/90 text-pink-700 text-xs font-bold tabular-nums">
            {count}
          </span>
        </motion.button>
      </MagnetButton>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible"
      >
        <AnimatePresence>
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              initial={{ opacity: 1, scale: 0.5, x: 0, y: 0, rotate: 0 }}
              animate={{
                opacity: 0,
                scale: 1.2,
                x: particle.x,
                y: particle.y,
                rotate: particle.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="absolute text-base sm:text-lg select-none"
            >
              {particle.emoji}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
