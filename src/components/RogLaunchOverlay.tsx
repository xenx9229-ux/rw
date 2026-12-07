import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import type { InstalledGame } from '../data/ranksAndThemes';

interface RogLaunchOverlayProps {
  game: InstalledGame;
  targetFps: number;
  onComplete: () => void;
}

export const RogLaunchOverlay: React.FC<RogLaunchOverlayProps> = ({
  game,
  targetFps,
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const onCompleteRef = React.useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 85);

    const timer = window.setTimeout(() => {
      onCompleteRef.current();
    }, 2000);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      data-testid="rog-launch-overlay"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#040406] p-6"
    >
      {/* Expanding geometric ROG cyber shockwaves */}
      <motion.div
        initial={{ scale: 0.4, opacity: 0.9 }}
        animate={{ scale: 2.3, opacity: 0 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
        className="pointer-events-none absolute h-72 w-72 rounded-full border-2"
        style={{ borderColor: 'var(--xen-accent)' }}
      />
      <motion.div
        initial={{ scale: 0.3, opacity: 0.7 }}
        animate={{ scale: 1.8, opacity: 0 }}
        transition={{ duration: 1.5, delay: 0.4, repeat: Infinity, ease: 'easeOut' }}
        className="pointer-events-none absolute h-72 w-72 rotate-45 border"
        style={{ borderColor: 'var(--xen-accent-bright)' }}
      />

      {/* Side wing blades */}
      <motion.div
        initial={{ x: -180, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        className="pointer-events-none absolute left-0 top-1/2 h-24 w-1/4 -translate-y-1/2 -skew-x-12 opacity-30"
        style={{
          background: `linear-gradient(90deg, transparent, var(--xen-accent))`,
        }}
      />
      <motion.div
        initial={{ x: 180, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 20 }}
        className="pointer-events-none absolute right-0 top-1/2 h-24 w-1/4 -translate-y-1/2 skew-x-12 opacity-30"
        style={{
          background: `linear-gradient(270deg, transparent, var(--xen-accent))`,
        }}
      />

      {/* Center Core */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 flex flex-col items-center text-center max-w-md w-full"
      >
        <div
          className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-3xl border-2 bg-black shadow-2xl"
          style={{
            borderColor: 'var(--xen-accent)',
            boxShadow: '0 0 42px var(--xen-accent-glow)',
          }}
        >
          <img
            src={game.iconUrl || '/src/assets/images/xenrw_cyber_emblem_1796633873230.jpg'}
            alt={game.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <p
          className="font-mono mt-6 text-xs font-bold tracking-widest uppercase"
          style={{ color: 'var(--xen-accent-bright)' }}
        >
          XENRW HYPER ENGINE
        </p>
        <h2 className="font-display mt-1.5 text-2xl sm:text-3xl font-extrabold text-white">
          Mengakselerasi {game.name}
        </h2>
        <p className="font-mono mt-2 text-xs text-zinc-400">
          Kunci Performa {targetFps} FPS · Optimasi Jaringan &amp; GPU Turbo
        </p>

        {/* Progress Bar */}
        <div className="mt-6 w-full max-w-xs">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full transition-all duration-100"
              style={{
                width: `${progress}%`,
                backgroundColor: 'var(--xen-accent)',
              }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-zinc-400">
            <span>Kalibrasi GPU &amp; Latensi</span>
            <span>{progress}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onComplete}
          className="mt-6 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/15 hover:text-white"
        >
          Masuk Sekarang
        </button>
      </motion.div>
    </div>
  );
};
