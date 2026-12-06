"use client";

import { motion, useReducedMotion } from "framer-motion";

type DockItem = {
  id: string;
  href: string;
  emoji: string;
  label: string;
};

const DOCK_ITEMS: DockItem[] = [
  { id: "dock-kartu", href: "#kartu", emoji: "💌", label: "Kartu" },
  { id: "dock-stats", href: "#statistik", emoji: "📊", label: "Statistik" },
  { id: "dock-polaroid", href: "#polaroid", emoji: "📸", label: "Polaroid" },
  { id: "dock-timeline", href: "#timeline", emoji: "🕰️", label: "Timeline" },
  { id: "dock-buket", href: "#buket", emoji: "💐", label: "Buket" },
];

export default function FloatingDock() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.nav
      aria-label="Navigasi cepat bagian halaman"
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-2.5 py-2 rounded-pill bg-white/90 backdrop-blur-md border-2 border-pastel-pink-deep/45 shadow-card flex items-center gap-1 sm:gap-2"
    >
      {DOCK_ITEMS.map((item) => (
        <motion.a
          key={item.id}
          href={item.href}
          aria-label={`Lompat ke bagian ${item.label}`}
          whileHover={shouldReduceMotion ? undefined : { y: -4, scale: 1.12 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
          className="min-w-[44px] min-h-[44px] px-2.5 sm:px-3 py-1.5 rounded-pill hover:bg-pastel-pink/45 flex flex-col sm:flex-row items-center justify-center gap-0.5 sm:gap-1.5 text-ink-primary transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
        >
          <span aria-hidden="true" className="text-lg leading-none">
            {item.emoji}
          </span>
          <span className="text-[10px] sm:text-xs font-semibold leading-none">
            {item.label}
          </span>
        </motion.a>
      ))}
    </motion.nav>
  );
}
