"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
import {
  ASCII_FLOWERS,
  CARD_COLOR_MAP,
  type Message,
} from "@/data/messages";
import StickerLayer from "./StickerLayer";

type MessageCardProps = {
  message: Message;
  currentIndex: number;
  totalCount: number;
  onPrev: () => void;
  onNext: () => void;
};

const TILT_ANGLES = [-1.4, 1.1, -0.9, 1.5, -1.2, 0.8, -1.0];

export default function MessageCard({
  message,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
}: MessageCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const colorStyle =
    CARD_COLOR_MAP[message.cardColor] ?? CARD_COLOR_MAP.pink;
  const flowerSpec = ASCII_FLOWERS[message.flower];
  const tilt = shouldReduceMotion
    ? 0
    : TILT_ANGLES[currentIndex % TILT_ANGLES.length];

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      setIsFlipped(false);
      onNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      setIsFlipped(false);
      onPrev();
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto flex flex-col items-center">
      {/* Indikator nomor kartu */}
      <div className="mb-3 flex items-center gap-2 text-xs sm:text-sm font-medium text-ink-secondary">
        <span>
          Kartu {currentIndex + 1} dari {totalCount}
        </span>
        <span aria-hidden="true">•</span>
        <span className="text-xs opacity-85">
          Geser kartu atau ketuk tombol balik
        </span>
      </div>

      {/* Area kartu dengan swipe + 3D flip */}
      <div className="relative w-full perspective-1000">
        <AnimatePresence mode="wait">
          <motion.div
            key={message.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={handleDragEnd}
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.96, rotate: tilt }
            }
            animate={
              shouldReduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0, scale: 1, rotate: tilt }
            }
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -14, scale: 0.96 }
            }
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="w-full"
          >
            <motion.div
              ref={cardRef}
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.15 }
                  : { type: "spring", stiffness: 220, damping: 22 }
              }
              className="relative w-full min-h-[340px] sm:min-h-[390px] preserve-3d"
            >
              {/* ================= SISI DEPAN KARTU ================= */}
              <div
                className={`backface-hidden paper-texture relative w-full min-h-[340px] sm:min-h-[390px] rounded-kawaii border-4 ${colorStyle.bg} ${colorStyle.border} shadow-card p-4 sm:p-8 flex flex-col justify-between`}
              >
                {/* Washi tape di sudut atas */}
                <div
                  aria-hidden="true"
                  className={`washi-tape absolute -top-3 left-6 w-20 h-6 rounded-sm -rotate-6 ${colorStyle.tape}`}
                />
                <div
                  aria-hidden="true"
                  className={`washi-tape absolute -top-3 right-6 w-20 h-6 rounded-sm rotate-6 ${colorStyle.tape}`}
                />

                {/* Stiker yang bisa digeser */}
                <StickerLayer
                  stickers={message.stickers}
                  containerRef={cardRef}
                />

                {/* Header kartu: nama pengirim & slot polaroid mini */}
                <div className="relative z-10 flex items-start justify-between gap-3 pt-2">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill text-xs font-semibold shadow-sm ${colorStyle.badge}`}
                    >
                      <span aria-hidden="true">🌷</span>
                      <span>{flowerSpec.label}</span>
                    </span>
                    <h2 className="mt-2.5 text-xl sm:text-2xl font-bold text-ink-primary">
                      Dari {message.name}
                    </h2>
                  </div>

                  {/* Slot foto polaroid masing-masing anggota */}
                  <div className="shrink-0 w-16 h-20 sm:w-24 sm:h-28 bg-white rounded-xl p-1 sm:p-1.5 pb-1.5 sm:pb-2 shadow-md rotate-3 border border-pink-100 flex flex-col items-center justify-between">
                    {message.photoUrl ? (
                      <img
                        src={message.photoUrl}
                        alt={`Foto ${message.name}`}
                        className="w-full h-14 sm:h-20 object-cover rounded-lg"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="w-full h-14 sm:h-20 rounded-lg bg-pastel-cream flex flex-col items-center justify-center gap-0.5"
                      >
                        <span className="text-xl sm:text-2xl">📸</span>
                        <span className="text-[8px] font-semibold text-ink-secondary/75">
                          Slot Foto
                        </span>
                      </div>
                    )}
                    <span className="text-[9px] sm:text-[10px] font-hand font-bold text-ink-secondary leading-none truncate max-w-full">
                      {message.name.split(" ")[0]}
                    </span>
                  </div>
                </div>

                {/* Isi pesan tulisan tangan */}
                <div className="relative z-10 my-3 sm:my-4 bg-white/65 backdrop-blur-[2px] rounded-2xl p-3.5 sm:p-5 border border-white/80 shadow-inner">
                  <p className="font-hand text-xl sm:text-[26px] leading-snug text-ink-primary">
                    &ldquo;{message.message}&rdquo;
                  </p>
                </div>

                {/* Footer petunjuk & tombol flip */}
                <div className="relative z-10 flex items-center justify-between gap-2 pt-1">
                  <span className="text-xs text-ink-secondary font-medium">
                    ✨ Coba geser stikernya!
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsFlipped(true)}
                    aria-label="Balik kartu untuk melihat tanda tangan pengirim"
                    className="min-w-[44px] min-h-[44px] px-4 py-2 rounded-pill bg-white/90 hover:bg-white text-ink-primary font-semibold text-xs sm:text-sm shadow-sm border border-pink-200 transition-transform active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
                  >
                    Balik Kartu 🔄
                  </button>
                </div>
              </div>

              {/* ================= SISI BELAKANG KARTU ================= */}
              <div
                style={{ transform: "rotateY(180deg)" }}
                className={`backface-hidden paper-texture absolute inset-0 w-full h-full rounded-kawaii border-4 ${colorStyle.bg} ${colorStyle.border} shadow-card p-6 sm:p-8 flex flex-col items-center justify-between text-center`}
              >
                <div
                  aria-hidden="true"
                  className={`washi-tape absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm ${colorStyle.tape}`}
                />

                <div className="pt-3 text-xs font-semibold uppercase tracking-wider text-ink-secondary">
                  Catatan Kecil di Balik Kartu
                </div>

                <div className="flex flex-col items-center gap-3 my-auto">
                  <span aria-hidden="true" className="text-5xl sm:text-6xl">
                    {message.stickers[0] ?? "💖"}
                  </span>
                  <p className="font-hand text-3xl sm:text-4xl font-bold text-ink-primary">
                    ~ {message.name} ~
                  </p>
                  <p className="text-sm text-ink-secondary max-w-xs">
                    Terima kasih sudah jadi coach yang paling sabar dan seru,
                    Kak Afifah!
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsFlipped(false)}
                  aria-label="Kembali ke sisi depan kartu"
                  className="min-w-[44px] min-h-[44px] px-5 py-2.5 rounded-pill bg-white/90 hover:bg-white text-ink-primary font-semibold text-sm shadow-sm border border-pink-200 transition-transform active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
                >
                  Lihat Pesan Lagi 💌
                </button>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Tombol navigasi panah + dots */}
      <div className="mt-5 flex items-center justify-between w-full max-w-md gap-2">
        <button
          type="button"
          onClick={() => {
            setIsFlipped(false);
            onPrev();
          }}
          aria-label="Kartu sebelumnya"
          className="min-w-[44px] min-h-[44px] px-3.5 sm:px-4 py-2 rounded-pill bg-white/90 border-2 border-pastel-pink-deep/40 shadow-sm font-semibold text-xs sm:text-sm text-ink-primary hover:bg-pastel-pink/40 active:scale-95 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
        >
          ← <span className="hidden xs:inline sm:inline">Sebelumnya</span>
        </button>

        <div className="flex items-center gap-1 sm:gap-1.5" aria-hidden="true">
          {Array.from({ length: totalCount }, (_, idx) => (
            <span
              key={idx}
              className={`h-2 sm:h-2.5 rounded-full transition-all ${
                idx === currentIndex
                  ? "w-5 sm:w-6 bg-pastel-pink-deep"
                  : "w-2 sm:w-2.5 bg-pastel-pink-deep/35"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setIsFlipped(false);
            onNext();
          }}
          aria-label="Kartu berikutnya"
          className="min-w-[44px] min-h-[44px] px-3.5 sm:px-4 py-2 rounded-pill bg-white/90 border-2 border-pastel-pink-deep/40 shadow-sm font-semibold text-xs sm:text-sm text-ink-primary hover:bg-pastel-pink/40 active:scale-95 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
        >
          <span className="hidden xs:inline sm:inline">Berikutnya</span> →
        </button>
      </div>
    </div>
  );
}
