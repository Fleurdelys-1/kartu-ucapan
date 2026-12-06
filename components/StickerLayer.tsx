"use client";

import type { RefObject } from "react";
import { motion, useReducedMotion } from "framer-motion";

type StickerLayerProps = {
  stickers: string[];
  containerRef: RefObject<HTMLDivElement | null>;
};

const INITIAL_POSITIONS = [
  { top: "10%", right: "7%", rotate: 12 },
  { bottom: "14%", left: "6%", rotate: -10 },
  { bottom: "10%", right: "10%", rotate: 8 },
];

export default function StickerLayer({
  stickers,
  containerRef,
}: StickerLayerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-kawaii">
      {stickers.map((sticker, index) => {
        const pos = INITIAL_POSITIONS[index % INITIAL_POSITIONS.length];
        return (
          <motion.div
            key={`${sticker}-${index}`}
            drag
            dragConstraints={containerRef}
            dragElastic={0.18}
            dragMomentum={false}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.18 }}
            whileDrag={shouldReduceMotion ? undefined : { scale: 1.28, rotate: 0 }}
            onPointerDown={(e) => e.stopPropagation()}
            initial={{ rotate: pos.rotate }}
            style={{
              top: pos.top,
              bottom: pos.bottom,
              left: pos.left,
              right: pos.right,
            }}
            aria-label={`Stiker ${sticker} yang bisa digeser`}
            role="img"
            className="pointer-events-auto touch-none absolute min-w-[44px] min-h-[44px] flex items-center justify-center text-2xl sm:text-3xl cursor-grab active:cursor-grabbing select-none drop-shadow-sm"
          >
            {sticker}
          </motion.div>
        );
      })}
    </div>
  );
}
