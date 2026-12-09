"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CARD_COLOR_MAP, type GalleryPhoto } from "@/data/messages";

type MasonryGalleryProps = {
  photos: GalleryPhoto[];
};

export default function MasonryGallery({ photos }: MasonryGalleryProps) {
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Galeri foto kenangan bersama tim"
      className="w-full max-w-3xl mx-auto"
    >
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill bg-white/85 border border-pastel-peach-deep/40 text-xs font-semibold text-ink-secondary shadow-sm">
          <span aria-hidden="true">🖼️</span>
          <span>Kolase Foto Tim</span>
        </span>
        <h2 className="mt-2 text-xl sm:text-2xl font-bold text-ink-primary">
          Galeri Kenangan Bersama
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
          Ketuk foto mana saja untuk melihat lebih dekat ✨
        </p>
      </div>

      {/* Masonry multi-kolom ringan berbasis CSS */}
      <div className="columns-2 sm:columns-3 gap-4 space-y-4">
        {photos.map((photo, idx) => {
          const style = CARD_COLOR_MAP[photo.color] ?? CARD_COLOR_MAP.pink;

          return (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelected(photo)}
              aria-label={`Lihat foto ${photo.title}`}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : idx * 0.05,
                ease: "easeOut",
              }}
              whileHover={
                shouldReduceMotion ? undefined : { scale: 1.03, y: -3 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className={`break-inside-avoid w-full text-left rounded-2xl border-2 ${style.bg} ${style.border} shadow-kawaii p-2.5 pb-3 cursor-pointer group focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50`}
            >
              <div
                className={`w-full ${photo.heightClass} rounded-xl bg-white/80 overflow-hidden flex items-center justify-center relative`}
              >
                {photo.photoUrl ? (
                  <img
                    src={photo.photoUrl}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-1.5 px-2 text-center select-none">
                    <span aria-hidden="true" className="text-4xl">
                      {photo.emoji}
                    </span>
                    <span className="text-[10px] font-semibold text-ink-secondary/80 bg-pastel-cream px-2.5 py-0.5 rounded-pill">
                      Slot Foto
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-2 px-1">
                <p className="text-xs sm:text-sm font-bold text-ink-primary leading-snug">
                  {photo.title}
                </p>
                <p className="mt-0.5 text-[11px] text-ink-secondary line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.9, y: 14 }
              }
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-kawaii bg-white p-4 sm:p-5 shadow-card border-4 border-pastel-pink-deep/50 text-center"
            >
              <div className="w-full h-64 sm:h-72 rounded-2xl bg-pastel-cream overflow-hidden flex items-center justify-center border border-pastel-pink/40">
                {selected.photoUrl ? (
                  <img
                    src={selected.photoUrl}
                    alt={selected.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 select-none">
                    <span aria-hidden="true" className="text-6xl">
                      {selected.emoji}
                    </span>
                    <span className="text-xs font-semibold text-ink-secondary bg-white px-3 py-1 rounded-pill shadow-sm">
                      Taruh foto di public/images/
                    </span>
                  </div>
                )}
              </div>

              <h3 className="mt-4 font-hand text-2xl sm:text-3xl font-bold text-ink-primary">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm text-ink-secondary">
                {selected.caption}
              </p>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="mt-5 min-w-[44px] min-h-[44px] px-6 py-2 rounded-pill bg-pastel-pink-deep text-white font-semibold text-sm shadow-sm hover:brightness-105 active:scale-95 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
              >
                Tutup ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
