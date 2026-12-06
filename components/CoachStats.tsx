"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CARD_COLOR_MAP, type CoachStat } from "@/data/messages";

type CoachStatsProps = {
  stats: CoachStat[];
};

export default function CoachStats({ stats }: CoachStatsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Statistik lucu Kak Afifah"
      className="w-full max-w-2xl mx-auto"
    >
      <div className="text-center mb-5">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill bg-white/80 border border-pastel-peach-deep/40 text-xs font-semibold text-ink-secondary shadow-sm">
          <span aria-hidden="true">📊</span>
          <span>Catatan Resmi Tim</span>
        </span>
        <h2 className="mt-2 text-xl sm:text-2xl font-bold text-ink-primary">
          Statistik Rahasia Kak Afifah
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {stats.map((stat, idx) => {
          const style = CARD_COLOR_MAP[stat.color] ?? CARD_COLOR_MAP.pink;
          return (
            <motion.div
              key={stat.id}
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 0.96 }
              }
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: shouldReduceMotion ? 0 : idx * 0.08,
                ease: "easeOut",
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.02 }}
              className={`paper-texture rounded-kawaii border-2 ${style.bg} ${style.border} shadow-kawaii p-5 flex items-center gap-4`}
            >
              <div
                aria-hidden="true"
                className="shrink-0 w-14 h-14 rounded-2xl bg-white/85 shadow-sm flex items-center justify-center text-3xl"
              >
                {stat.emoji}
              </div>
              <div className="min-w-0">
                <div className="text-2xl sm:text-3xl font-bold text-ink-primary leading-tight">
                  {stat.value}
                </div>
                <p className="mt-0.5 text-xs sm:text-sm text-ink-secondary font-medium leading-snug">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
