"use client";

import { useReducedMotion } from "framer-motion";

type FloatingItem = {
  id: string;
  symbol: string;
  top: string;
  left: string;
  size: string;
};

const FLOATING_ITEMS: FloatingItem[] = [
  { id: "bg-1", symbol: "⭐", top: "10%", left: "6%", size: "text-xl sm:text-2xl" },
  { id: "bg-2", symbol: "☁️", top: "16%", left: "84%", size: "text-2xl sm:text-3xl" },
  { id: "bg-3", symbol: "✨", top: "42%", left: "8%", size: "text-lg sm:text-xl" },
  { id: "bg-4", symbol: "💖", top: "68%", left: "88%", size: "text-lg sm:text-xl" },
  { id: "bg-5", symbol: "🏆", top: "86%", left: "10%", size: "text-xl" },
];

export default function BackgroundDecor() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {FLOATING_ITEMS.map((item, idx) => (
        <span
          key={item.id}
          className={`absolute opacity-40 ${item.size} ${
            shouldReduceMotion ? "" : idx % 2 === 0 ? "animate-bounce" : "animate-pulse"
          }`}
          style={{
            top: item.top,
            left: item.left,
            animationDuration: `${4 + idx * 0.8}s`,
          }}
        >
          {item.symbol}
        </span>
      ))}
    </div>
  );
}
