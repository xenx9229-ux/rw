import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  Cpu,
  Thermometer,
  Gauge,
  Camera,
  Video,
  Square,
  Trash2,
  Wifi,
  ShieldCheck,
  LogOut,
} from 'lucide-react';
import type { InstalledGame } from '../data/ranksAndThemes';
import type { TelemetrySnapshot } from '../utils/boosterLogic';
import { getDeviceHardwareInfo } from '../utils/deviceTools';

interface InGameHudViewProps {
  game: InstalledGame;
  telemetry: TelemetrySnapshot;
  accentColor: string;
  sideHudOpen: boolean;
  onToggleSideHud: (open: boolean) => void;
  onExitGame: () => void;
  onTakeScreenshot: () => void;
  isRecording: boolean;
  recordingSeconds: number;
  onToggleRecord: () => void;
  onClearCache: () => void;
  onOptimizeNetwork: () => void;
  onRunAntivirus: () => void;
  antivirusStatus: 'idle' | 'scanning' | 'clean';
  networkOptimized: boolean;
  cacheClearedMb: number | null;
  playerId: string;
  serverId: string;
  rankLabel: string;
}

export const InGameHudView: React.FC<InGameHudViewProps> = ({
  game,
  telemetry,
  accentColor,
  sideHudOpen,
  onToggleSideHud,
  onExitGame,
  onTakeScreenshot,
  isRecording,
  recordingSeconds,
  onToggleRecord,
  onClearCache,
  onOptimizeNetwork,
  onRunAntivirus,
  antivirusStatus,
  networkOptimized,
  cacheClearedMb,
  playerId,
  serverId,
  rankLabel,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const dragStartY = useRef<number | null>(null);
  const [deviceInfo] = useState(() => getDeviceHardwareInfo());

  // Dynamic tactical radar / battle arena background canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let t = 0;

    const renderFrame = () => {
      t += 0.02;
      const w = canvas.width;
      const h = canvas.height;

      ctx.fillStyle = '#050508';
      ctx.fillRect(0, 0, w, h);

      // Arena grid
      ctx.strokeStyle = 'rgba(255,255,255,0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Tactical radar rings
      const cx = w / 2;
      const cy = h / 2;
      [90, 170, 250].forEach((r, idx) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 1 ? accentColor : 'rgba(255,255,255,0.12)';
        ctx.globalAlpha = idx === 1 ? 0.35 : 0.6;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // Rotating radar sweep line
      const angle = t * 1.1;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * 250, cy + Math.sin(angle) * 250);
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Orbiting telemetry nodes
      for (let i = 0; i < 6; i++) {
        const a = t * 0.6 + (i * Math.PI) / 3;
        const dist = 125 + Math.sin(t + i) * 35;
        const px = cx + Math.cos(a) * dist;
        const py = cy + Math.sin(a) * dist;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 === 0 ? accentColor : '#38bdf8';
        ctx.fill();
      }

      animId = window.requestAnimationFrame(renderFrame);
    };

    animId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(animId);
  }, [accentColor]);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartY.current === null) return;
    const deltaY = e.clientY - dragStartY.current;
    dragStartY.current = null;
    if (deltaY > 25) {
      onToggleSideHud(true);
    } else if (deltaY < -25) {
      onToggleSideHud(false);
    }
  };

  return (
    <div
      data-testid="ingame-hud-view"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="relative h-[calc(100vh-4rem)] min-h-[560px] w-full overflow-hidden rounded-3xl border border-white/12 bg-[#040407]"
    >
      {/* Live Tactical Canvas */}
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        className="h-full w-full object-cover"
      />

      {/* Top Swipe-Down Handle ("Geser atas ke bawah") */}
      <div className="absolute top-3 left-1/2 z-30 -translate-x-1/2">
        <button
          type="button"
          onClick={() => onToggleSideHud(!sideHudOpen)}
          aria-expanded={sideHudOpen}
          className="liquid-glass flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition-transform hover:scale-105 accent-ring"
        >
          {sideHudOpen ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              Tutup Side HUD ROG
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              Geser ke Bawah · Buka Side HUD
            </>
          )}
        </button>
      </div>

      {/* Center Minimal In-Game Header Overlay */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 z-10 flex justify-center px-4">
        <div className="liquid-glass-subtle rounded-2xl px-5 py-3 text-center">
          <p className="font-display text-sm font-bold text-white">
            {game.name} · Mode Kompetitif Aktif
          </p>
          <p className="font-mono text-[11px] text-zinc-400 mt-0.5">
            ID {playerId || '—'} ({serverId || '—'}) · {rankLabel} · {telemetry.fps} FPS · {telemetry.pingMs} ms
          </p>
        </div>
      </div>

      {/* LEFT SIDE HUD: GPU, FPS, Suhu HP & Semua Keterangan HP */}
      <AnimatePresence>
        {sideHudOpen && (
          <motion.aside
            key="left-side-hud"
            aria-label="Telemetri Perangkat Kiri"
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="liquid-glass absolute left-3 top-14 bottom-16 z-20 w-64 sm:w-72 overflow-y-auto rounded-2xl p-4 text-white"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="font-display text-sm font-bold text-white">
                Telemetri &amp; Keterangan HP
              </h3>
              <span
                className="font-mono text-xs font-bold"
                style={{ color: 'var(--xen-accent-bright)' }}
              >
                {telemetry.fps} FPS
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-white/10 bg-black/45 p-2.5">
                <p className="flex items-center gap-1 text-[11px] text-zinc-400">
                  <Gauge className="h-3 w-3" aria-hidden="true" />
                  FPS Live
                </p>
                <p className="font-mono mt-1 text-lg font-bold text-white">
                  {telemetry.fps}
                  <span className="text-xs font-normal text-zinc-400">/{telemetry.targetFps}</span>
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/45 p-2.5">
                <p className="flex items-center gap-1 text-[11px] text-zinc-400">
                  <Cpu className="h-3 w-3" aria-hidden="true" />
                  GPU Load
                </p>
                <p className="font-mono mt-1 text-lg font-bold text-white">
                  {telemetry.gpuLoad}%
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/45 p-2.5">
                <p className="flex items-center gap-1 text-[11px] text-zinc-400">
                  <Thermometer className="h-3 w-3" aria-hidden="true" />
                  Suhu HP
                </p>
                <p className="font-mono mt-1 text-lg font-bold text-amber-400">
                  {telemetry.tempCelsius}°C
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/45 p-2.5">
                <p className="text-[11px] text-zinc-400">CPU / RAM</p>
                <p className="font-mono mt-1 text-sm font-bold text-white">
                  {telemetry.cpuLoad}% · {telemetry.ramPercent}%
                </p>
              </div>
            </div>

            {/* Hardware Specs */}
            <div className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs">
              <p className="font-semibold text-zinc-300">Keterangan Perangkat</p>
              <div className="flex justify-between text-zinc-400">
                <span>CPU Cores</span>
                <span className="font-mono text-zinc-200">{deviceInfo.cores} Core</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>RAM Sistem</span>
                <span className="font-mono text-zinc-200">{deviceInfo.memoryGb} GB</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Resolusi Layar</span>
                <span className="font-mono text-zinc-200">{deviceInfo.resolution}</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Refresh Rate</span>
                <span className="font-mono text-zinc-200">{deviceInfo.refreshHz} Hz</span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Stabilitas Frame</span>
                <span className="font-mono text-emerald-400">
                  {telemetry.frameStabilityPercent}%
                </span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Ping / Jitter</span>
                <span className="font-mono text-emerald-400">
                  {telemetry.pingMs} ms / {telemetry.jitterMs} ms
                </span>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* RIGHT SIDE HUD: Screenshot, Screen Record, Cache, Optimasi Jaringan, Anti-Virus */}
      <AnimatePresence>
        {sideHudOpen && (
          <motion.aside
            key="right-side-hud"
            aria-label="Alat Cepat Kanan"
            initial={{ x: 320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 320, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="liquid-glass absolute right-3 top-14 bottom-16 z-20 w-60 sm:w-64 overflow-y-auto rounded-2xl p-4 text-white flex flex-col justify-between gap-3"
          >
            <div className="space-y-2.5">
              <div className="pb-2.5 border-b border-white/10">
                <h3 className="font-display text-sm font-bold text-white">
                  Alat Taktis Cepat
                </h3>
                <p className="text-[11px] text-zinc-400">
                  Akses instan tanpa keluar game
                </p>
              </div>

              <button
                type="button"
                onClick={onTakeScreenshot}
                className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-black/45 px-3 py-2.5 text-xs font-semibold text-white hover:bg-white/10 accent-ring"
              >
                <Camera className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                Screenshot
              </button>

              <button
                type="button"
                onClick={onToggleRecord}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-semibold text-white accent-ring ${
                  isRecording
                    ? 'border-rose-500 bg-rose-600/30'
                    : 'border-white/10 bg-black/45 hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {isRecording ? (
                    <Square className="h-4 w-4 fill-current text-rose-400" aria-hidden="true" />
                  ) : (
                    <Video className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                  )}
                  {isRecording ? 'Stop Record' : 'Screen Record'}
                </span>
                {isRecording && (
                  <span className="font-mono text-[11px] text-rose-300">
                    {recordingSeconds}d
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onClearCache}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/45 px-3 py-2.5 text-xs font-semibold text-white hover:bg-white/10 accent-ring"
              >
                <span className="flex items-center gap-2.5">
                  <Trash2 className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                  Bersihkan Cache
                </span>
                {cacheClearedMb !== null && (
                  <span className="font-mono text-[10px] text-emerald-400">
                    {cacheClearedMb}MB
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onOptimizeNetwork}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/45 px-3 py-2.5 text-xs font-semibold text-white hover:bg-white/10 accent-ring"
              >
                <span className="flex items-center gap-2.5">
                  <Wifi className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                  Optimasi Jaringan
                </span>
                {networkOptimized && (
                  <span className="font-mono text-[10px] text-emerald-400">ON</span>
                )}
              </button>

              <button
                type="button"
                onClick={onRunAntivirus}
                className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-black/45 px-3 py-2.5 text-xs font-semibold text-white hover:bg-white/10 accent-ring"
              >
                <span className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 text-zinc-300" aria-hidden="true" />
                  Anti-Virus
                </span>
                <span className="font-mono text-[10px] text-zinc-400">
                  {antivirusStatus === 'clean'
                    ? 'Aman'
                    : antivirusStatus === 'scanning'
                    ? '...'
                    : 'Scan'}
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={onExitGame}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-600/20 px-3 py-2.5 text-xs font-semibold text-rose-200 hover:bg-rose-600/35 accent-ring"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              Keluar dari Game
            </button>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};
