"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CARD_COLOR_MAP, type TimelineEvent } from "@/data/messages";

type TeamTimelineProps = {
  events: TimelineEvent[];
};

export default function TeamTimeline({ events }: TeamTimelineProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-label="Timeline perjalanan tim bersama Kak Afifah"
      className="w-full max-w-3xl mx-auto"
    >
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-pill bg-white/85 border border-pastel-lavender-deep/40 text-xs font-semibold text-ink-secondary shadow-sm">
          <span aria-hidden="true">🧵</span>
          <span>Jejak Langkah Kami</span>
        </span>
        <h2 className="mt-2 text-xl sm:text-2xl font-bold text-ink-primary">
          Perjalanan Kita Bareng Kak Afifah
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-ink-secondary">
          Setiap momen terikat rapi di tali kenangan tim ✨
        </p>
      </div>

      <div className="relative">
        {/* Tali penghubung melengkung di tengah (desktop) / kiri (mobile) */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 120 800"
          preserveAspectRatio="none"
          initial={shouldReduceMotion ? { opacity: 1 } : { scaleY: 0, opacity: 0.4 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="pointer-events-none hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-24 h-full z-0 origin-top"
        >
          <path
            d="M 60 10 Q 105 110, 60 210 T 60 410 T 60 610 T 60 790"
            fill="none"
            stroke="#C9A27E"
            strokeWidth="3.5"
            strokeDasharray="8 6"
            strokeLinecap="round"
          />
        </motion.svg>

        {/* Tali penghubung vertikal untuk layar HP */}
        <div
          aria-hidden="true"
          className="md:hidden absolute left-5 top-4 bottom-4 w-0.5 border-l-[3px] border-dashed border-[#C9A27E]/80 z-0"
        />

        <div className="space-y-10 sm:space-y-12 relative z-10">
          {events.map((event, idx) => {
            const style = CARD_COLOR_MAP[event.color] ?? CARD_COLOR_MAP.pink;
            const isEven = idx % 2 === 0;
            const baseTilt = shouldReduceMotion ? 0 : event.tilt ?? (isEven ? -2.2 : 2.2);

            return (
              <motion.div
                key={event.id}
                initial={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 24 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.08,
                  ease: "easeOut",
                }}
                className={`relative pl-10 sm:pl-12 md:pl-0 flex flex-col md:flex-row items-center gap-5 md:gap-10 ${
                  isEven ? "" : "md:flex-row-reverse"
                }`}
              >
                {/* Simpul tali di HP */}
                <div
                  aria-hidden="true"
                  className="md:hidden absolute left-2 top-6 w-7 h-7 rounded-full bg-white border-2 border-[#C9A27E] shadow-sm flex items-center justify-center text-xs"
                >
                  {event.emoji}
                </div>

                {/* Simpul tali di tengah (desktop) */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border-2 border-[#C9A27E] shadow-md items-center justify-center text-lg z-20"
                >
                  {event.emoji}
                </div>

                {/* ================= SISI POLAROID MENGGANTUNG ================= */}
                <div className="w-full md:w-1/2 flex justify-center">
                  <motion.div
                    style={{ rotate: baseTilt }}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : { rotate: [baseTilt, -baseTilt, baseTilt * 0.5], scale: 1.04 }
                    }
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="relative origin-top w-48 sm:w-56 bg-white rounded-2xl p-3 pb-4 shadow-card border-2 border-pastel-cream-warm cursor-pointer"
                  >
                    {/* Jepitan kayu / klip di tali */}
                    <div
                      aria-hidden="true"
                      className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-5 h-7 rounded-sm bg-[#D4A373] border border-[#A97C50] shadow-sm flex flex-col items-center justify-center"
                    >
                      <div className="w-3 h-0.5 bg-[#8C5E3C] rounded-full" />
                    </div>

                    {/* Foto atau placeholder polaroid */}
                    <div className="w-full h-36 sm:h-40 rounded-xl bg-pastel-cream border border-pastel-pink/40 overflow-hidden flex items-center justify-center">
                      {event.photoUrl ? (
                        <img
                          src={event.photoUrl}
                          alt={event.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center justify-center gap-1.5 select-none">
                          <span aria-hidden="true" className="text-4xl">
                            {event.emoji}
                          </span>
                          <span className="text-[10px] font-semibold text-ink-secondary/80 bg-white/80 px-2.5 py-0.5 rounded-pill">
                            Slot Foto Momen
                          </span>
                        </div>
                      )}
                    </div>

                    <p className="mt-2.5 text-center font-hand text-xl font-bold text-ink-primary leading-none">
                      {event.phase}
                    </p>
                  </motion.div>
                </div>

                {/* ================= SISI CATATAN PENJELASAN ================= */}
                <div className="w-full md:w-1/2">
                  <div
                    className={`paper-texture relative rounded-kawaii border-2 ${style.bg} ${style.border} shadow-kawaii p-5 text-left`}
                  >
                    {/* Washi tape kecil */}
                    <div
                      aria-hidden="true"
                      className={`washi-tape absolute -top-2.5 right-6 w-16 h-5 rounded-sm rotate-3 ${style.tape}`}
                    />
                    <span
                      className={`inline-block px-3 py-0.5 rounded-pill text-[11px] font-bold ${style.badge}`}
                    >
                      {event.phase}
                    </span>
                    <h3 className="mt-2 text-base sm:text-lg font-bold text-ink-primary">
                      {event.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-ink-secondary leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
