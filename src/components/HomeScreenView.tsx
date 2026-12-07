import React, { useState } from 'react';
import { Plus, Play, ArrowLeft, Smartphone, X, Gamepad2 } from 'lucide-react';
import type { InstalledGame } from '../data/ranksAndThemes';

interface HomeScreenViewProps {
  games: InstalledGame[];
  onAddMlbb: () => void;
  onAddCustomGame: (name: string, category: string, targetFps: number) => void;
  onLaunchGame: (game: InstalledGame) => void;
  onBackToConsole: () => void;
  floatingVisible: boolean;
}

export const HomeScreenView: React.FC<HomeScreenViewProps> = ({
  games,
  onAddMlbb,
  onAddCustomGame,
  onLaunchGame,
  onBackToConsole,
  floatingVisible,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [gameName, setGameName] = useState('');
  const [gameCategory, setGameCategory] = useState('MOBA / Action');
  const [targetFps, setTargetFps] = useState(120);

  const hasMlbb = games.some((g) => g.id === 'mlbb');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = gameName.trim();
    if (!trimmed) return;
    onAddCustomGame(trimmed, gameCategory, targetFps);
    setGameName('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Launcher Top Context Bar */}
      <section className="liquid-glass rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15"
              style={{ backgroundColor: 'var(--xen-accent-soft)' }}
            >
              <Smartphone
                className="h-5 w-5"
                style={{ color: 'var(--xen-accent-bright)' }}
                aria-hidden="true"
              />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Layar Utama Perangkat
              </h2>
              <p className="text-xs text-zinc-400">
                {floatingVisible
                  ? 'Orb XENRW tetap menembus dan aktif di layar utama saat Anda memilih game.'
                  : 'Aktifkan Inject atau Orb Mengambang agar panel tetap menembus layar utama.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!hasMlbb && (
              <button
                type="button"
                onClick={onAddMlbb}
                className="accent-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0 accent-ring"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Tambah MLBB
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/15 whitespace-nowrap shrink-0 accent-ring"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah Game
            </button>

            <button
              type="button"
              onClick={onBackToConsole}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/40 px-3.5 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 accent-ring"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Kembali ke Console
            </button>
          </div>
        </div>
      </section>

      {/* Simulated Device Home Screen Canvas */}
      <section
        aria-label="Grid Aplikasi Layar Utama"
        className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#07070b] p-6 sm:p-8 cyber-grid-bg"
      >
        {/* Ambient radial glow */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: 'var(--xen-accent)' }}
        />

        {/* Simulated Phone/Tablet Status Header */}
        <div className="relative flex items-center justify-between text-xs text-zinc-400 pb-6 border-b border-white/10">
          <span className="font-mono font-semibold text-zinc-200">
            {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <span className="font-mono">
            {games.length} Game Terpasang · XENRW Launcher
          </span>
        </div>

        {/* App Icons Grid */}
        <div className="relative mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {/* XENRW App Shortcut */}
          <button
            type="button"
            onClick={onBackToConsole}
            className="liquid-glass-subtle group flex flex-col items-center gap-3 rounded-2xl p-5 text-center transition-transform hover:-translate-y-0.5 accent-ring"
          >
            <img
              src="/src/assets/images/xenrw_cyber_emblem_1796633873230.jpg"
              alt="XENRW App"
              referrerPolicy="no-referrer"
              className="h-16 w-16 rounded-2xl object-cover border border-white/15"
            />
            <div>
              <p className="font-display text-sm font-bold text-white">XENRW</p>
              <p className="text-[11px] text-zinc-400">Buka Console</p>
            </div>
          </button>

          {/* Installed Games */}
          {games.map((game) => (
            <div
              key={game.id}
              className="liquid-glass-subtle flex flex-col justify-between gap-4 rounded-2xl p-5 transition-colors hover:border-white/20"
            >
              <div className="flex flex-col items-center text-center gap-3">
                {game.iconUrl ? (
                  <img
                    src={game.iconUrl}
                    alt={game.name}
                    referrerPolicy="no-referrer"
                    className="h-16 w-16 rounded-2xl object-cover border border-white/20"
                  />
                ) : (
                  <div
                    className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 font-display text-lg font-extrabold text-white"
                    style={{ backgroundColor: 'var(--xen-accent-soft)' }}
                  >
                    {game.shortCode}
                  </div>
                )}

                <div className="min-w-0 w-full">
                  <p className="truncate font-display text-sm font-bold text-white">
                    {game.name}
                  </p>
                  <p className="text-[11px] text-zinc-400">
                    {game.category} · {game.targetFps} FPS
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onLaunchGame(game)}
                className="accent-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-white accent-ring"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                Mainkan
              </button>
            </div>
          ))}

          {/* Add MLBB or Custom Game Slot */}
          {!hasMlbb ? (
            <button
              type="button"
              onClick={onAddMlbb}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-5 text-center transition-colors hover:border-[var(--xen-accent)] hover:bg-white/[0.05] accent-ring"
            >
              <div
                className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15"
                style={{ backgroundColor: 'var(--xen-accent-soft)' }}
              >
                <Plus
                  className="h-7 w-7"
                  style={{ color: 'var(--xen-accent-bright)' }}
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  + Tambah MLBB
                </p>
                <p className="text-[11px] text-zinc-400">
                  Tambahkan Mobile Legends
                </p>
              </div>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-5 text-center transition-colors hover:border-white/40 hover:bg-white/[0.05] accent-ring"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                <Gamepad2 className="h-7 w-7 text-zinc-300" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-sm font-bold text-white">
                  + Tambah Game
                </p>
                <p className="text-[11px] text-zinc-400">
                  Dari layar utama
                </p>
              </div>
            </button>
          )}
        </div>
      </section>

      {/* Modal Tambah Game */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-game-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="liquid-glass w-full max-w-md rounded-2xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <h3 id="add-game-title" className="font-display text-lg font-bold text-white">
                Tambahkan Game ke Layar Utama
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Tutup modal"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="custom-game-name"
                  className="block text-xs font-medium text-zinc-300 mb-1.5"
                >
                  Nama Game
                </label>
                <input
                  id="custom-game-name"
                  type="text"
                  required
                  placeholder="Contoh: Genshin Impact"
                  value={gameName}
                  onChange={(e) => setGameName(e.target.value)}
                  className="w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[var(--xen-accent)] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="custom-game-cat"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Kategori
                  </label>
                  <input
                    id="custom-game-cat"
                    type="text"
                    value={gameCategory}
                    onChange={(e) => setGameCategory(e.target.value)}
                    className="w-full rounded-xl border border-white/12 bg-black/50 px-3.5 py-2.5 text-sm text-white focus:border-[var(--xen-accent)] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="custom-game-fps"
                    className="block text-xs font-medium text-zinc-300 mb-1.5"
                  >
                    Target FPS
                  </label>
                  <select
                    id="custom-game-fps"
                    value={targetFps}
                    onChange={(e) => setTargetFps(Number(e.target.value))}
                    className="w-full rounded-xl border border-white/12 bg-black/70 px-3.5 py-2.5 text-sm text-white focus:border-[var(--xen-accent)] focus:outline-none"
                  >
                    <option value={60}>60 FPS</option>
                    <option value={90}>90 FPS</option>
                    <option value={120}>120 FPS</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-xl border border-white/12 px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/10"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="accent-btn rounded-xl px-5 py-2 text-xs font-bold text-white"
                >
                  Tambahkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
