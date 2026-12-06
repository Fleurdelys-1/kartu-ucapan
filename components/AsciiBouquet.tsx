"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import confetti from "canvas-confetti";
import { ASCII_FLOWERS, type FlowerType, type Message } from "@/data/messages";
import { BOUQUET_SLOTS } from "@/data/asciiBouquetArt";

type AsciiBouquetProps = {
  messages: Message[];
  openedIds: string[];
};

type FlowerSparkle = {
  id: number;
  flowerId: string;
};

const FLOWER_IMAGE_MAP: Record<FlowerType, string> = {
  tulip: "/images/flowers/tulip.png",
  sunflower: "/images/flowers/sunflower.png",
  lavender: "/images/flowers/lavender.png",
  daisy: "/images/flowers/daisy.png",
  cherry: "/images/flowers/cherry.png",
  rose: "/images/flowers/rose.png",
  lily: "/images/flowers/lily.png",
};

type LayeredPngFlowerProps = {
  message: Message;
  slotIndex: number;
  onFlowerClick: (flowerId: string) => void;
  hasSparkle: boolean;
};

function LayeredPngFlower({
  message,
  slotIndex,
  onFlowerClick,
  hasSparkle,
}: LayeredPngFlowerProps) {
  const shouldReduceMotion = useReducedMotion();
  const spec = ASCII_FLOWERS[message.flower];
  const slot = BOUQUET_SLOTS[slotIndex % BOUQUET_SLOTS.length];
  const imgSrc = FLOWER_IMAGE_MAP[message.flower];

  return (
    <motion.button
      type="button"
      onClick={() => onFlowerClick(message.id)}
      aria-label={`${spec.label} dari ${message.name}. Ketuk untuk memunculkan kilau!`}
      style={{
        left: `${slot.leftPercent}%`,
        top: `${slot.topPercent}%`,
        zIndex: slot.zIndex,
      }}
      initial={
        shouldReduceMotion
          ? { opacity: 0, x: "-50%", y: "-50%", scale: slot.scale }
          : { opacity: 0, x: "-50%", y: "-30%", scale: slot.scale * 0.45 }
      }
      animate={
        shouldReduceMotion
          ? {
              opacity: 1,
              x: "-50%",
              y: "-50%",
              scale: slot.scale,
              rotate: slot.rotate,
            }
          : {
              opacity: 1,
              x: "-50%",
              y: "-50%",
              scale: slot.scale,
              rotate: [slot.rotate - 2.5, slot.rotate + 2.5, slot.rotate - 2.5],
            }
      }
      transition={
        shouldReduceMotion
          ? { duration: 0.2 }
          : {
              opacity: { duration: 0.35 },
              scale: { duration: 0.55, type: "spring", stiffness: 190, damping: 14 },
              rotate: {
                duration: 3.8 + (slotIndex % 3) * 0.6,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }
      }
      whileHover={shouldReduceMotion ? undefined : { scale: slot.scale * 1.1 }}
      whileTap={shouldReduceMotion ? undefined : { scale: slot.scale * 0.93 }}
      className="absolute -translate-x-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] w-28 h-28 sm:w-36 sm:h-36 p-1 rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/60 cursor-pointer group"
    >
      {/* Efek kilau saat bunga diklik */}
      <AnimatePresence>
        {hasSparkle && !shouldReduceMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 1, y: 0, scale: 0.7 }}
            animate={{ opacity: 0, y: -30, scale: 1.35 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 text-lg z-50"
          >
            ✨🌸✨
          </motion.span>
        )}
      </AnimatePresence>

      <img
        src={imgSrc}
        alt={spec.label}
        className="w-full h-full object-contain select-none pointer-events-none drop-shadow-md"
      />

      {/* Label nama pengirim saat hover/focus */}
      <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-pill bg-white/95 text-ink-primary text-[11px] font-semibold shadow-sm border border-pastel-pink-deep/40">
        {message.name.split(" ")[0]}
      </span>
    </motion.button>
  );
}

export default function AsciiBouquet({
  messages,
  openedIds,
}: AsciiBouquetProps) {
  const shouldReduceMotion = useReducedMotion();
  const [sparkle, setSparkle] = useState<FlowerSparkle | null>(null);
  const hasCelebratedRef = useRef<boolean>(false);

  const openedMessages = messages.filter((m) => openedIds.includes(m.id));
  const isComplete =
    messages.length > 0 && openedMessages.length === messages.length;

  useEffect(() => {
    if (isComplete && !hasCelebratedRef.current) {
      hasCelebratedRef.current = true;
      if (!shouldReduceMotion) {
        confetti({
          particleCount: 95,
          spread: 85,
          origin: { y: 0.72 },
          colors: ["#FFD6E0", "#FFE2C8", "#E6DCFF", "#D5F5E3", "#FFAB76"],
        });
      }
    } else if (!isComplete) {
      hasCelebratedRef.current = false;
    }
  }, [isComplete, shouldReduceMotion]);

  const handleFlowerClick = (flowerId: string) => {
    setSparkle({ id: Date.now(), flowerId });
  };

  return (
    <motion.section
      aria-label="Buket bunga yang tumbuh untuk Kak Afifah"
      animate={
        isComplete && !shouldReduceMotion
          ? { scale: [1, 1.02, 1] }
          : { scale: 1 }
      }
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`w-full max-w-2xl mx-auto rounded-kawaii border-4 p-5 sm:p-6 text-center transition-all paper-texture ${
        isComplete
          ? "bg-white/95 border-pastel-pink-deep/70 shadow-[0_0_36px_rgba(244,143,177,0.4)]"
          : "bg-white/85 border-pastel-mint-deep/50 shadow-kawaii"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h3 className="text-base sm:text-lg font-bold text-ink-primary flex items-center gap-2">
          <span aria-hidden="true">💐</span>
          <span>Buket Bunga Untuk Kak Afifah</span>
        </h3>
        <span className="px-3 py-1 rounded-pill bg-pastel-mint/70 text-emerald-900 text-xs font-semibold">
          {openedMessages.length}/{messages.length} bunga mekar
        </span>
      </div>

      {/* Kanvas buket pastel */}
      <div className="relative mx-auto w-full max-w-[440px] h-[340px] sm:h-[400px] rounded-2xl bg-gradient-to-b from-pastel-cream to-pastel-pink/25 border-2 border-pastel-pink-deep/30 overflow-hidden shadow-inner">
        {openedMessages.length > 0 ? (
          openedMessages.map((msg, idx) => (
            <LayeredPngFlower
              key={msg.id}
              message={msg}
              slotIndex={idx}
              onFlowerClick={handleFlowerClick}
              hasSparkle={sparkle?.flowerId === msg.id}
            />
          ))
        ) : (
          <div className="absolute inset-x-0 top-1/3 text-center px-4">
            <p className="text-xs sm:text-sm text-ink-secondary font-medium">
              Buka kartu anggota untuk menumbuhkan bunga pertama! 🌱
            </p>
          </div>
        )}

        {/* Pembungkus kertas buket & pita di bagian bawah */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 z-[60] flex flex-col items-center"
        >
          <div className="w-36 sm:w-44 h-24 bg-pastel-peach/90 border-2 border-pastel-peach-deep/60 rounded-t-3xl shadow-md flex items-start justify-center pt-3">
            <span className="text-3xl drop-shadow-sm">🎀</span>
          </div>
        </div>
      </div>

      {isComplete ? (
        <motion.p
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 text-sm sm:text-base font-bold text-pink-700 bg-pastel-pink/55 px-4 py-2 rounded-pill inline-block"
        >
          🌸 Buket ini dibuat bersama-sama untuk Kak Afifah 🌸
        </motion.p>
      ) : (
        <p className="mt-3 text-xs text-ink-secondary">
          Ketuk tiap bunga yang sudah mekar untuk memunculkan kilau ✨
        </p>
      )}
    </motion.section>
  );
}
