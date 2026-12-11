"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CARD_COLOR_MAP, type GalleryPhoto } from "@/data/messages";

type MasonryGalleryProps = {
  photos: GalleryPhoto[];
};

const RANDOM_HEIGHTS = [
  "h-40 sm:h-48",
  "h-56 sm:h-72",
  "h-44 sm:h-56",
  "h-64 sm:h-80",
  "h-48 sm:h-60",
  "h-36 sm:h-44",
];

type RandomizedPhoto = GalleryPhoto & {
  randomHeightClass: string;
};

export default function MasonryGallery({ photos }: MasonryGalleryProps) {
  const [selected, setSelected] = useState<GalleryPhoto | null>(null);
  const [items, setItems] = useState<RandomizedPhoto[]>(() =>
    photos.map((p) => ({ ...p, randomHeightClass: p.heightClass }))
  );
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const shuffled = [...photos];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setItems(
      shuffled.map((photo) => ({
        ...photo,
        randomHeightClass:
          RANDOM_HEIGHTS[Math.floor(Math.random() * RANDOM_HEIGHTS.length)],
      }))
    );
  }, [photos]);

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

      {/* Pinterest-style Masonry tanpa bingkai: langsung foto dengan ukuran acak */}
      <div className="columns-2 sm:columns-3 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
        {items.map((photo, idx) => {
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
                shouldReduceMotion ? undefined : { scale: 1.025, y: -2 }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              className={`break-inside-avoid block w-full ${photo.randomHeightClass} rounded-2xl overflow-hidden shadow-kawaii cursor-pointer group relative focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/60`}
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
                <div
                  className={`w-full h-full ${style.bg} flex flex-col items-center justify-center gap-1.5 px-2 text-center select-none`}
                >
                  <span aria-hidden="true" className="text-4xl">
                    {photo.emoji}
                  </span>
                  <span className="text-[11px] font-semibold text-ink-secondary/85 bg-white/75 px-2.5 py-0.5 rounded-pill">
                    {photo.title}
                  </span>
                </div>
              )}

              {/* Overlay judul halus saat hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 via-black/20 to-transparent p-3 text-left"
              >
                <p className="text-xs font-semibold text-white truncate">
                  {photo.title}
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
            className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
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
