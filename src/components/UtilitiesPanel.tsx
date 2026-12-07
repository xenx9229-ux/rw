import React from 'react';
import {
  ShieldCheck,
  Trash2,
  Wifi,
  Camera,
  Video,
  Square,
  Download,
  Palette,
  CheckCircle2,
} from 'lucide-react';
import { APP_THEMES, type AppTheme } from '../data/ranksAndThemes';
import type { MediaCaptureItem } from '../utils/deviceTools';

interface UtilitiesPanelProps {
  currentTheme: AppTheme;
  onSelectTheme: (theme: AppTheme) => void;
  antivirusStatus: 'idle' | 'scanning' | 'clean';
  antivirusProgress: number;
  onRunAntivirus: () => void;
  cacheClearedMb: number | null;
  onClearCache: () => void;
  networkOptimized: boolean;
  onOptimizeNetwork: () => void;
  isRecording: boolean;
  recordingSeconds: number;
  onToggleRecord: () => void;
  onTakeScreenshot: () => void;
  captures: MediaCaptureItem[];
}

export const UtilitiesPanel: React.FC<UtilitiesPanelProps> = ({
  currentTheme,
  onSelectTheme,
  antivirusStatus,
  antivirusProgress,
  onRunAntivirus,
  cacheClearedMb,
  onClearCache,
  networkOptimized,
  onOptimizeNetwork,
  isRecording,
  recordingSeconds,
  onToggleRecord,
  onTakeScreenshot,
  captures,
}) => {
  return (
    <div className="space-y-6">
      {/* Top 3 System Tools */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {/* Anti-Virus */}
        <section className="liquid-glass rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck
                  className="h-4 w-4"
                  style={{ color: 'var(--xen-accent-bright)' }}
                  aria-hidden="true"
                />
                Anti-Virus &amp; Keamanan
              </h2>
              <span className="font-mono text-xs text-zinc-400">
                {antivirusStatus === 'clean'
                  ? 'Aman'
                  : antivirusStatus === 'scanning'
                  ? `${antivirusProgress}%`
                  : 'Siap'}
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              Memeriksa integritas modul launcher, paket jaringan, dan perlindungan sesi bermain.
            </p>
            {antivirusStatus === 'scanning' && (
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full transition-all duration-150"
                  style={{
                    width: `${antivirusProgress}%`,
                    backgroundColor: 'var(--xen-accent)',
                  }}
                />
              </div>
            )}
            {antivirusStatus === 'clean' && (
              <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                0 ancaman ditemukan · Sistem terlindungi
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onRunAntivirus}
            disabled={antivirusStatus === 'scanning'}
            className="accent-btn w-full rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-all disabled:opacity-60 accent-ring"
          >
            {antivirusStatus === 'scanning' ? 'Memindai Sistem...' : 'Pindai Anti-Virus'}
          </button>
        </section>

        {/* Cache Cleaner */}
        <section className="liquid-glass rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-white flex items-center gap-2">
                <Trash2
                  className="h-4 w-4"
                  style={{ color: 'var(--xen-accent-bright)' }}
                  aria-hidden="true"
                />
                Bersihkan Cache
              </h2>
              {cacheClearedMb !== null && (
                <span className="font-mono text-xs text-emerald-400">
                  +{cacheClearedMb} MB
                </span>
              )}
            </div>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              Membersihkan buffer sementara, cache browser, dan residu sesi agar frame rate tetap lancar.
            </p>
            {cacheClearedMb !== null && (
              <p className="mt-3 text-xs text-emerald-400 font-medium">
                Berhasil membebaskan {cacheClearedMb} MB ruang cache.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClearCache}
            className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/15 accent-ring"
          >
            Bersihkan Cache Sekarang
          </button>
        </section>

        {/* Network Optimizer */}
        <section className="liquid-glass rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-white flex items-center gap-2">
                <Wifi
                  className="h-4 w-4"
                  style={{ color: 'var(--xen-accent-bright)' }}
                  aria-hidden="true"
                />
                Optimasi Jaringan
              </h2>
              <span className="font-mono text-xs text-zinc-400">
                {networkOptimized ? 'Optimal' : 'Standar'}
              </span>
            </div>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              Mengurangi jitter dan memprioritaskan paket game kompetitif agar ping tetap rendah.
            </p>
            {networkOptimized && (
              <p className="mt-3 text-xs text-emerald-400 font-medium">
                DNS Gaming &amp; Anti-Jitter Packet Lock aktif.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onOptimizeNetwork}
            className={`w-full rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors accent-ring ${
              networkOptimized
                ? 'bg-emerald-600 hover:bg-emerald-500'
                : 'border border-white/15 bg-white/10 hover:bg-white/15'
            }`}
          >
            {networkOptimized ? 'Jaringan Teroptimasi' : 'Optimasi Jaringan'}
          </button>
        </section>
      </div>

      {/* Theme Customizer & Media Capture Studio */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Theme Selector */}
        <section className="liquid-glass rounded-2xl p-5 sm:p-6">
          <h3 className="font-display text-base font-bold text-white flex items-center gap-2">
            <Palette
              className="h-4 w-4"
              style={{ color: 'var(--xen-accent-bright)' }}
              aria-hidden="true"
            />
            Ubah Tema Warna Aplikasi
          </h3>
          <p className="mt-1 text-xs text-zinc-400">
            Sesuaikan aksen warna cyber dan pencahayaan liquid glass di seluruh panel.
          </p>

          <div className="mt-4 space-y-2.5">
            {APP_THEMES.map((theme) => {
              const active = theme.id === currentTheme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onSelectTheme(theme)}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-all accent-ring ${
                    active
                      ? 'border-white/40 bg-white/10'
                      : 'border-white/8 bg-black/35 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="h-5 w-5 rounded-full border border-white/30"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <span className="text-xs font-semibold text-white">
                      {theme.name}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-zinc-400">
                    {active ? 'Dipakai' : 'Pilih'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Screenshot & Screen Record Studio */}
        <section className="liquid-glass rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-base font-bold text-white">
              Screenshot &amp; Screen Record
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Ambil tangkapan layar telemetri atau rekam sesi gameplay secara langsung.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onTakeScreenshot}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/15 accent-ring"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                Ambil Screenshot
              </button>

              <button
                type="button"
                onClick={onToggleRecord}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors accent-ring ${
                  isRecording
                    ? 'bg-rose-600 hover:bg-rose-500'
                    : 'accent-btn'
                }`}
              >
                {isRecording ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    Stop Record ({recordingSeconds}d)
                  </>
                ) : (
                  <>
                    <Video className="h-4 w-4" aria-hidden="true" />
                    Mulai Screen Record
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Captures List */}
          <div className="mt-5 border-t border-white/10 pt-4">
            <h4 className="text-xs font-semibold text-zinc-300 mb-2.5">
              Hasil Tangkapan ({captures.length})
            </h4>
            {captures.length === 0 ? (
              <p className="text-xs text-zinc-500">
                Belum ada screenshot atau rekaman tersimpan.
              </p>
            ) : (
              <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                {captures.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/8 bg-black/40 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-white">
                        {item.title}
                      </p>
                      <p className="font-mono text-[11px] text-zinc-400">
                        {item.type === 'screenshot' ? 'PNG' : 'WEBM'} · {item.sizeLabel} · {item.createdAt}
                      </p>
                    </div>
                    <a
                      href={item.url}
                      download={`${item.title.replace(/\s+/g, '_').toLowerCase()}.${
                        item.type === 'screenshot' ? 'png' : 'webm'
                      }`}
                      className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1.5 text-[11px] font-medium text-white hover:bg-white/20 shrink-0"
                    >
                      <Download className="h-3 w-3" aria-hidden="true" />
                      Unduh
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
