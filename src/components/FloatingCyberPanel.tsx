import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  X,
  Home,
  ShieldCheck,
  Gauge,
  Wifi,
  Crosshair,
  Activity,
  ChevronRight,
} from 'lucide-react';
import type { BoosterToggles } from '../utils/boosterLogic';

interface FloatingCyberPanelProps {
  visible: boolean;
  toggles: BoosterToggles;
  onToggleFeature: (key: keyof BoosterToggles) => void;
  onExitToHome: () => void;
  onOpenSideHud?: () => void;
  inGame: boolean;
  sideHudOpen?: boolean;
}

const TOGGLE_ITEMS: {
  key: keyof BoosterToggles;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    key: 'gameEasy80',
    label: 'Game Easy 80%',
    desc: 'Fokus respons sentuh & assist profil 80%',
    icon: Crosshair,
  },
  {
    key: 'antiLag',
    label: 'Anti Lag',
    desc: 'Reduksi jitter & prioritas paket data',
    icon: Wifi,
  },
  {
    key: 'antiBanned',
    label: 'Anti Banned',
    desc: 'Proteksi isolasi sesi & integritas akun',
    icon: ShieldCheck,
  },
  {
    key: 'boostFps',
    label: 'Boost FPS',
    desc: 'Target frame rate tinggi hingga 120 FPS',
    icon: Gauge,
  },
  {
    key: 'fpsStabilizer',
    label: 'FPS Stabilizer',
    desc: 'Kunci frame-time agar minim drop FPS',
    icon: Activity,
  },
];

export const FloatingCyberPanel: React.FC<FloatingCyberPanelProps> = ({
  visible,
  toggles,
  onToggleFeature,
  onExitToHome,
  onOpenSideHud,
  inGame,
  sideHudOpen = false,
}) => {
  const [expanded, setExpanded] = useState(false);

  React.useEffect(() => {
    if (sideHudOpen) {
      setExpanded(false);
    }
  }, [sideHudOpen]);

  if (!visible) return null;

  const activeCount = Object.values(toggles).filter(Boolean).length;

  return (
    <div
      className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3"
      data-testid="floating-cyber-root"
    >
      <AnimatePresence mode="wait">
        {expanded ? (
          <motion.section
            key="expanded-panel"
            aria-label="Panel Mengambang XENRW"
            initial={{ opacity: 0, scale: 0.86, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="liquid-glass w-[320px] sm:w-[360px] rounded-2xl p-4 text-white"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <img
                  src="/src/assets/images/xenrw_cyber_emblem_1796633873230.jpg"
                  alt="XENRW"
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 rounded-full object-cover border border-white/20"
                />
                <div>
                  <p className="font-display text-sm font-bold leading-tight">
                    XENRW Overlay
                  </p>
                  <p className="font-mono text-[11px] text-zinc-400">
                    {activeCount}/5 modul aktif
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Perkecil panel mengambang"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/15 hover:text-white accent-ring"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Elongated rectangular feature list */}
            <div className="mt-3 space-y-2">
              {TOGGLE_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = toggles[item.key];
                return (
                  <button
                    key={item.key}
                    type="button"
                    role="switch"
                    aria-checked={active}
                    onClick={() => onToggleFeature(item.key)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-all accent-ring ${
                      active
                        ? 'border-[var(--xen-accent)] bg-white/10'
                        : 'border-white/8 bg-black/40 hover:bg-white/5'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10"
                        style={{
                          backgroundColor: active
                            ? 'var(--xen-accent-soft)'
                            : 'rgba(255,255,255,0.04)',
                          color: active ? 'var(--xen-accent-bright)' : '#a1a1aa',
                        }}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-white">
                          {item.label}
                        </p>
                        <p className="truncate text-[10px] text-zinc-400">
                          {item.desc}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors ${
                        active ? '' : 'bg-zinc-700'
                      }`}
                      style={
                        active
                          ? { backgroundColor: 'var(--xen-accent)' }
                          : undefined
                      }
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                          active ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Footer actions */}
            <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2">
              <button
                type="button"
                onClick={onExitToHome}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/12 accent-ring"
              >
                <Home className="h-3.5 w-3.5" aria-hidden="true" />
                Layar Utama
              </button>
              {inGame && onOpenSideHud && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenSideHud();
                    setExpanded(false);
                  }}
                  className="accent-btn flex flex-1 items-center justify-center gap-1 rounded-xl px-3 py-2 text-xs font-semibold text-white accent-ring"
                >
                  Side HUD
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.section>
        ) : (
          <motion.button
            key="floating-orb"
            type="button"
            drag
            dragMomentum={false}
            dragConstraints={{ top: -520, left: -300, right: 0, bottom: 0 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 400, damping: 24 }}
            onClick={() => setExpanded(true)}
            aria-label="Buka Panel Mengambang XENRW"
            className="group relative flex h-14 w-14 items-center justify-center rounded-full border-2 bg-black/80 shadow-2xl backdrop-blur-xl accent-ring"
            style={{
              borderColor: 'var(--xen-accent)',
              boxShadow: '0 0 28px var(--xen-accent-glow)',
            }}
          >
            <img
              src="/src/assets/images/xenrw_cyber_emblem_1796633873230.jpg"
              alt="Logo XENRW"
              referrerPolicy="no-referrer"
              className="h-11 w-11 rounded-full object-cover"
            />
            {activeCount > 0 && (
              <span
                className="font-mono absolute -top-1 -right-1 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[10px] font-bold text-white"
                style={{ backgroundColor: 'var(--xen-accent)' }}
              >
                {activeCount}
              </span>
            )}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
