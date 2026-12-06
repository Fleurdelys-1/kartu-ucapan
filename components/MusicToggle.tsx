"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type MusicToggleProps = {
  audioUrl: string;
};

export default function MusicToggle({ audioUrl }: MusicToggleProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userMutedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const audio = new Audio(audioUrl);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = "auto";
    audioRef.current = audio;

    const handleError = () => {
      setIsPlaying(false);
    };
    audio.addEventListener("error", handleError);

    const tryAutoPlay = async () => {
      if (userMutedRef.current) return;
      try {
        await audio.play();
        setIsPlaying(true);
        setHasError(false);
        removeUnlockListeners();
      } catch {
        // Browser memblokir autoplay sebelum ada interaksi: tunggu sentuhan/klik pertama
      }
    };

    const handleFirstInteraction = () => {
      void tryAutoPlay();
    };

    const removeUnlockListeners = () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("keydown", handleFirstInteraction);
    };

    // Coba putar otomatis saat halaman dibuka
    void tryAutoPlay();

    // Fallback: langsung putar pada klik/sentuhan pertama di mana saja
    window.addEventListener("pointerdown", handleFirstInteraction, {
      passive: true,
    });
    window.addEventListener("keydown", handleFirstInteraction, {
      passive: true,
    });

    return () => {
      removeUnlockListeners();
      audio.pause();
      audio.removeEventListener("error", handleError);
      audioRef.current = null;
    };
  }, [audioUrl]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      userMutedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    try {
      userMutedRef.current = false;
      setHasError(false);
      await audio.play();
      setIsPlaying(true);
    } catch {
      setHasError(true);
      setIsPlaying(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-40 flex flex-col items-end gap-1.5">
      <motion.button
        type="button"
        onClick={toggleMusic}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        aria-label={isPlaying ? "Matikan musik latar" : "Putar musik latar"}
        aria-pressed={isPlaying}
        className="min-w-[44px] min-h-[44px] px-3.5 py-2 rounded-pill bg-white/90 border-2 border-pastel-pink-deep/40 shadow-kawaii flex items-center gap-2 text-sm font-semibold text-ink-primary hover:bg-pastel-pink/40 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-pastel-pink-deep/50"
      >
        <span aria-hidden="true" className="text-base">
          {isPlaying ? "🎵" : "🔇"}
        </span>
        <span className="hidden sm:inline">
          {isPlaying ? "Musik Nyala" : "Putar Musik"}
        </span>
      </motion.button>

      {hasError && (
        <span
          role="status"
          className="text-[11px] bg-white/95 text-ink-secondary px-2.5 py-1 rounded-xl border border-pastel-peach-deep/40 shadow-sm max-w-[200px] text-right"
        >
          File audio belum diisi di{" "}
          <code className="font-mono text-[10px]">public/audio/bg-music.mp3</code>
        </span>
      )}
    </div>
  );
}
