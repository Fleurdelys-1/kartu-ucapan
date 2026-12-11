"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CARD_COLOR_MAP } from "@/data/messages";

type BentoItem = {
  id: string;
  tag: string;
  title: string;
  description: string;
  emoji: string;
  color: "pink" | "peach" | "lavender" | "mint" | "cream";
  spanClass: string;
  spotlightColor: string;
};

const BENTO_ITEMS: BentoItem[] = [
  {
    id: "bento-1",
    tag: "Paling Diingat",
    title: "Kalimat Andalan Setiap Coaching Session",
    description:
      "\"Aku percaya kalian pasti bisa kok\" — Kalimat yang bikin kami tidak takut salah dan berani mencoba lagi.",
    emoji: "",
    color: "pink",
    spanClass: "md:col-span-2",
    spotlightColor: "rgba(244, 143, 177, 0.28)",
  },
  {
    id: "bento-2",
    tag: "Superpower",
    title: "Support System Kami",
    description:
      "Kak Afifah bukan cuma coach, tapi bestie yang selalu support kami apa adanya dan percaya kami bisa, bahkan saat kami sendiri ragu.",
    emoji: "",
    color: "lavender",
    spanClass: "md:col-span-1",
    spotlightColor: "rgba(179, 157, 219, 0.3)",
  },
  {
    id: "bento-3",
    tag: "Mood Booster",
    title: "Pembawaan yang Asik",
    description:
      "Coaching Session sepadat apa pun terasa lebih ringan dengan pembawaan Kak Afifah yang asik dan santai. Obrolan serius jadi nyaman, suasana jadi hidup, dan capeknya hilang tanpa terasa. Makasih sudah bikin setiap coaching session jadi hal yang kami tunggu-tunggu, Kak Afifah.",
    emoji: "",
    color: "peach",
    spanClass: "md:col-span-1",
    spotlightColor: "rgba(255, 171, 118, 0.3)",
  },
  {
    id: "bento-4",
    tag: "Perhatian",
    title: "Selalu Nanyain \"Gimana event hari ini, seru gak? Ada yang terkendala gak?\"",
    description:
      "Setelah event AFL selesai, Kak Afifah selalu menyempatkan diri bertanya bagaimana jalannya acara dan apa yang bikin kami kesulitan. Bukan cuma soal hasil, tapi juga soal kami yang menjalaninya. Terima kasih sudah selalu peduli dan siap membantu, Kak Afifah.",
    emoji: "",
    color: "mint",
    spanClass: "md:col-span-2",
    spotlightColor: "rgba(118, 215, 168, 0.28)",
  },
];

function BentoCard({ item, index }: { item: BentoItem; index: number }) {
  const shouldReduceMotion = useReducedMotion();
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const style = CARD_COLOR_MAP[item.color] ?? CARD_COLOR_MAP.pink;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.38,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: "easeOut",
      }}
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      className={`paper-texture relative overflow-hidden rounded-kawaii border-2 ${style.bg} ${style.border} shadow-kawaii p-3.5 sm:p-6 flex flex-col justify-start ${item.spanClass}`}
    >
      {/* Efek spotlight Magic Bento mengikuti kursor */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, ${item.spotlightColor} 0%, transparent 62%)`,
          }}
        />
      )}

      <div className="relative z-10 flex items-center justify-between gap-1.5 sm:gap-2">
        <span
          className={`px-2.5 sm:px-3 py-0.5 rounded-pill text-[10px] sm:text-[11px] font-bold shadow-sm truncate ${style.badge}`}
        >
          {item.tag}
        </span>
        <span aria-hidden="true" className="text-xl sm:text-3xl shrink-0">
          {item.emoji}
        </span>
      </div>

      <div className="relative z-10 mt-3 sm:mt-4">
        <h3 className="text-sm sm:text-lg font-bold text-ink-primary leading-snug">
          {item.title}
        </h3>
        <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-sm text-ink-secondary leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function MagicBento() {
  return (
    <section
      aria-label="Magic Bento Apresiasi untuk Kak Afifah"
      className="w-full max-w-3xl mx-auto"
    >
      <div className="text-center mb-6">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill bg-white/85 border border-pastel-pink-deep/40 text-xs font-semibold text-ink-secondary shadow-sm">
          <span aria-hidden="true"></span>
          <span>Hal-Hal Kecil yang Bikin Kangen</span>
        </span>
        <h2 className="mt-2 text-xl sm:text-2xl font-bold text-ink-primary">
          Kenapa Kak Afifah Spesial Buat Kami
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        {BENTO_ITEMS.map((item, idx) => (
          <BentoCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
