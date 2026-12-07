import React from 'react';
import { Palette, ShieldCheck, Globe2 } from 'lucide-react';
import type { AppTheme } from '../data/ranksAndThemes';
import { APP_THEMES } from '../data/ranksAndThemes';
import type { CountryNode } from '../data/countries';

interface HeroBannerProps {
  currentTheme: AppTheme;
  onSelectTheme: (theme: AppTheme) => void;
  injected: boolean;
  vpnConnected: boolean;
  selectedCountry: CountryNode;
  onToggleFloatingPanel: () => void;
  floatingVisible: boolean;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  currentTheme,
  onSelectTheme,
  injected,
  vpnConnected,
  selectedCountry,
  onToggleFloatingPanel,
  floatingVisible,
}) => {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0f]">
      {/* Generated cyber hardware banner with fallback */}
      <div className="relative min-h-[256px] sm:min-h-[260px] w-full overflow-hidden flex flex-col justify-between p-5 sm:p-8">
        <img
          src="/src/assets/images/xenrw_cyber_banner_1796633874460.jpg"
          alt="Banner Cyber Core XENRW"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07070a] via-[#07070a]/70 to-black/35" />
        <div
          className="absolute inset-0 opacity-35 mix-blend-screen pointer-events-none"
          style={{
            background: `radial-gradient(circle at 80% 25%, var(--xen-accent-glow), transparent 60%)`,
          }}
        />

        <div className="relative z-10 flex flex-col justify-between gap-6 flex-1">
          {/* Top row inside banner: Emblem & Quick Theme Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-black/60 backdrop-blur-md">
                <img
                  src="/src/assets/images/xenrw_cyber_emblem_1796633873230.jpg"
                  alt="Logo Cyber XENRW"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  XENRW
                </h1>
                <p className="text-xs text-zinc-300">
                  Cyber Game Space · Optimasi Jaringan &amp; Stabilizer
                </p>
              </div>
            </div>

            {/* Theme Color Switcher */}
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/55 px-3 py-1.5 backdrop-blur-md">
              <Palette className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
              <span className="text-xs text-zinc-300 hidden sm:inline">Tema</span>
              <div className="flex items-center gap-1.5" role="group" aria-label="Pilih Tema Warna">
                {APP_THEMES.map((theme) => {
                  const active = theme.id === currentTheme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onSelectTheme(theme)}
                      title={theme.name}
                      aria-label={`Pilih tema ${theme.name}`}
                      aria-pressed={active}
                      className={`h-5 w-5 rounded-full border transition-transform ${
                        active
                          ? 'scale-110 border-white ring-2 ring-white/30'
                          : 'border-white/25 hover:scale-105'
                      }`}
                      style={{ backgroundColor: theme.accent }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom row inside banner: clean unboxed metadata + Floating Panel toggle */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-zinc-300">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <ShieldCheck
                    className="h-3.5 w-3.5"
                    style={{ color: 'var(--xen-accent-bright)' }}
                    aria-hidden="true"
                  />
                  {injected ? 'Engine Aktif' : 'Siap Aktivasi'}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Globe2 className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                  {selectedCountry.flag} {selectedCountry.name} ({vpnConnected ? 'VPN Terhubung' : 'Siaga'})
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono text-zinc-300">Liquid Glass UI</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onToggleFloatingPanel}
              className="rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 accent-ring"
            >
              {floatingVisible ? 'Sembunyikan Orb Mengambang' : 'Tampilkan Orb Mengambang'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
