"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import type { MemoryItem } from "@/data/messages";

type MemoryBoardProps = {
  memories: MemoryItem[];
};

type PolaroidCardProps = {
  memory: MemoryItem;
  index: number;
  isRevealed: boolean;
  onToggle: (id: string) => void;
};

function PolaroidCard({
  memory,
  index,
  isRevealed,
  onToggle,
}: PolaroidCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const baseTilt = shouldReduceMotion ? 0 : memory.tilt;

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springRotateX = useSpring(rotateX, { stiffness: 220, damping: 20 });
  const springRotateY = useSpring(rotateY, { stiffness: 220, damping: 20 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 14);
    rotateY.set((px - 0.5) * 14);
    setGlarePos({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setGlarePos((prev) => ({ ...prev, active: false }));
  };

  return (
    <div className="perspective-1000">
      <motion.button
        ref={cardRef}
        type="button"
        onClick={() => onToggle(memory.id)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-expanded={isRevealed}
        aria-label={`Polaroid ${memory.title}. Ketuk untuk membuka catatan rahasia.`}
        style={
          shouldReduceMotion
            ? undefined
            : {
                rotateX: springRotateX,
                rotateY: springRotateY,
                transformStyle: "preserve-3d",
              }
        }
        initial={
          shouldReduceMotion
            ? { opacity: 0 }
            : { opacity: 0, y: 20, rotate: baseTilt }
        }
        whileInView={{ opacity: 1, y: 0, rotate: baseTilt }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.4,
          delay: shouldReduceMotion ? 0 : index * 0.08,
          ease: "easeOut",
        }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.03, rotate: 0 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
        className="relative w-full group text-left bg-white rounded-2xl p-4 pb-5 shadow-card border-2 border-pastel-cream-warm cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50 overflow-visible"
      >
        {/* Efek glare lembut saat hover */}
        {!shouldReduceMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200 z-10"
            style={{
              opacity: glarePos.active ? 0.5 : 0,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.85) 0%, transparent 58%)`,
            }}
          />
        )}

        {/* Washi tape di atas polaroid */}
        <div
          aria-hidden="true"
          className={`washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm z-20 ${memory.tapeColor}`}
        />

        {/* Area foto / ilustrasi */}
        <div className="w-full h-36 sm:h-40 rounded-xl bg-pastel-cream border border-pastel-pink/40 overflow-hidden flex items-center justify-center relative">
          {memory.photoUrl ? (
            <img
              src={memory.photoUrl}
              alt={memory.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center gap-1.5 select-none">
              <span aria-hidden="true" className="text-5xl">
                {memory.emoji}
              </span>
              <span className="text-[11px] font-medium text-ink-secondary/80 bg-white/75 px-2.5 py-0.5 rounded-pill">
                Slot Foto Kenangan
              </span>
            </div>
          )}

          <span
            aria-hidden="true"
            className="absolute bottom-2 right-2 text-xs bg-white/90 px-2 py-0.5 rounded-pill shadow-sm text-ink-secondary font-semibold"
          >
            {isRevealed ? "Tutup 👆" : "Intip 💌"}
          </span>
        </div>

        {/* Caption tulisan tangan */}
        <div className="mt-3 relative z-10">
          <h3 className="font-hand text-2xl font-bold text-ink-primary leading-tight">
            {memory.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-ink-secondary leading-snug">
            {memory.caption}
          </p>
        </div>

        {/* Catatan rahasia saat diklik */}
        <AnimatePresence>
          {isRevealed && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, marginTop: 0 }
              }
              animate={{ opacity: 1, height: "auto", marginTop: 10 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, height: 0, marginTop: 0 }
              }
              transition={{ duration: 0.25 }}
              className="overflow-hidden relative z-10"
            >
              <div className="rounded-xl bg-pastel-pink/40 border border-pastel-pink-deep/30 px-3 py-2 text-xs font-medium text-ink-primary">
                {memory.secretNote}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}

export default function MemoryBoard({ memories }: MemoryBoardProps) {
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      aria-label="Papan kenangan polaroid"
      className="w-full max-w-2xl mx-auto"
    >
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill bg-white/80 border border-pastel-pink-deep/40 text-xs font-semibold text-ink-secondary shadow-sm">
          <span aria-hidden="true">📸</span>
          <span>Album Scrapbook</span>
        </span>
        <h2 className="mt-2 text-xl sm:text-2xl font-bold text-ink-primary">
          Papan Kenangan Polaroid
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
          Gerakkan kursor di atas polaroid &amp; ketuk untuk melihat catatan rahasia ✨
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 px-2">
        {memories.map((memory, idx) => (
          <PolaroidCard
            key={memory.id}
            memory={memory}
            index={idx}
            isRevealed={revealedIds.includes(memory.id)}
            onToggle={toggleReveal}
          />
        ))}
      </div>
    </section>
  );
}
