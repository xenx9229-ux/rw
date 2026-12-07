import React from 'react';
import {
  Terminal,
  Zap,
  Trash2,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { MLBB_RANKS } from '../data/ranksAndThemes';
import type { MatchConfig, ValidationResult } from '../utils/boosterLogic';

export interface TerminalEntry {
  id: string;
  time: string;
  level: 'info' | 'success' | 'warn';
  message: string;
}

interface MatchConfigPanelProps {
  config: MatchConfig;
  onChangeConfig: (next: MatchConfig) => void;
  validation: ValidationResult;
  showValidationErrors: boolean;
  isInjecting: boolean;
  injected: boolean;
  onInject: () => void;
  onFillDemo: () => void;
  onExitToHome: () => void;
  terminalLogs: TerminalEntry[];
  onClearLogs: () => void;
}

export const MatchConfigPanel: React.FC<MatchConfigPanelProps> = ({
  config,
  onChangeConfig,
  validation,
  showValidationErrors,
  isInjecting,
  injected,
  onInject,
  onFillDemo,
  onExitToHome,
  terminalLogs,
  onClearLogs,
}) => {
  const handleField = (field: keyof MatchConfig, value: string) => {
    onChangeConfig({ ...config, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Main Configuration Liquid Glass Card */}
      <section className="liquid-glass rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
          <div>
            <h2 className="font-display text-lg font-bold text-white">
              Konfigurasi Profil &amp; Room MLBB
            </h2>
            <p className="text-xs text-zinc-400 mt-0.5">
              Masukkan ID, ID Server, ID Room, dan Rank untuk sinkronisasi optimasi.
            </p>
          </div>
          <button
            type="button"
            onClick={onFillDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 accent-ring"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Isi Contoh Profil
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* ID Player */}
          <div>
            <label
              htmlFor="mlbb-player-id"
              className="block text-xs font-medium text-zinc-300 mb-1.5"
            >
              ID Player
            </label>
            <input
              id="mlbb-player-id"
              type="text"
              inputMode="numeric"
              placeholder="Contoh: 128495021"
              value={config.playerId}
              onChange={(e) => handleField('playerId', e.target.value)}
              className="font-mono w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[var(--xen-accent)] focus:outline-none"
            />
            {showValidationErrors && validation.errors.playerId && (
              <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                {validation.errors.playerId}
              </p>
            )}
          </div>

          {/* ID Server */}
          <div>
            <label
              htmlFor="mlbb-server-id"
              className="block text-xs font-medium text-zinc-300 mb-1.5"
            >
              ID Server
            </label>
            <input
              id="mlbb-server-id"
              type="text"
              inputMode="numeric"
              placeholder="Contoh: 2641"
              value={config.serverId}
              onChange={(e) => handleField('serverId', e.target.value)}
              className="font-mono w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[var(--xen-accent)] focus:outline-none"
            />
            {showValidationErrors && validation.errors.serverId && (
              <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                {validation.errors.serverId}
              </p>
            )}
          </div>

          {/* ID Room */}
          <div>
            <label
              htmlFor="mlbb-room-id"
              className="block text-xs font-medium text-zinc-300 mb-1.5"
            >
              ID Room
            </label>
            <input
              id="mlbb-room-id"
              type="text"
              placeholder="Contoh: RW884920"
              value={config.roomId}
              onChange={(e) => handleField('roomId', e.target.value)}
              className="font-mono w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-[var(--xen-accent)] focus:outline-none"
            />
            {showValidationErrors && validation.errors.roomId && (
              <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                {validation.errors.roomId}
              </p>
            )}
          </div>

          {/* Rank MLBB */}
          <div>
            <label
              htmlFor="mlbb-rank-select"
              className="block text-xs font-medium text-zinc-300 mb-1.5"
            >
              Rank MLBB
            </label>
            <select
              id="mlbb-rank-select"
              value={config.rankId}
              onChange={(e) => handleField('rankId', e.target.value)}
              className="w-full rounded-xl border border-white/12 bg-black/70 px-3.5 py-2.5 text-sm text-white focus:border-[var(--xen-accent)] focus:outline-none"
            >
              {MLBB_RANKS.map((rank) => (
                <option key={rank.id} value={rank.id} className="bg-[#0e0e12] text-white">
                  {rank.label}
                </option>
              ))}
            </select>
            {showValidationErrors && validation.errors.rankId && (
              <p className="mt-1 flex items-center gap-1 text-xs text-rose-400">
                <AlertCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
                {validation.errors.rankId}
              </p>
            )}
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs text-zinc-400">
            {injected ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                Profil terinject · Orb mengambang aktif di seluruh layar
              </span>
            ) : (
              <span>Klik Inject untuk mengaktifkan modul &amp; panel mengambang</span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExitToHome}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 accent-ring"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Keluar ke Layar Utama
            </button>

            <button
              type="button"
              onClick={onInject}
              disabled={isInjecting}
              className="accent-btn inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-white transition-all active:scale-[0.98] disabled:opacity-60 whitespace-nowrap shrink-0 accent-ring"
            >
              <Zap className="h-4 w-4" aria-hidden="true" />
              {isInjecting ? 'Sedang Inject...' : injected ? 'Re-Inject Engine' : 'INJECT'}
            </button>
          </div>
        </div>
      </section>

      {/* Process Terminal at Bottom */}
      <section
        aria-label="Terminal Proses"
        className="liquid-glass rounded-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/40">
          <div className="flex items-center gap-2">
            <Terminal
              className="h-4 w-4"
              style={{ color: 'var(--xen-accent-bright)' }}
              aria-hidden="true"
            />
            <h3 className="font-display text-sm font-semibold text-white">
              Terminal Proses
            </h3>
          </div>

          <button
            type="button"
            onClick={onClearLogs}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs text-zinc-400 transition-colors hover:bg-white/10 hover:text-white accent-ring"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Bersihkan Log
          </button>
        </div>

        <div
          data-testid="terminal-output"
          className="font-mono h-52 overflow-y-auto bg-[#040406]/90 p-4 text-xs leading-relaxed space-y-1.5"
        >
          {terminalLogs.length === 0 ? (
            <p className="text-zinc-500">
              Belum ada aktivitas. Tekan tombol INJECT atau jalankan utilitas untuk melihat log proses.
            </p>
          ) : (
            terminalLogs.map((entry) => (
              <div key={entry.id} className="flex items-start gap-2.5">
                <span className="text-zinc-600 shrink-0">[{entry.time}]</span>
                <span
                  className={
                    entry.level === 'success'
                      ? 'text-emerald-400'
                      : entry.level === 'warn'
                      ? 'text-amber-400'
                      : 'text-zinc-300'
                  }
                >
                  {entry.message}
                </span>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
