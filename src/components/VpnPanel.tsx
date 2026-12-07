import React, { useMemo, useState } from 'react';
import { Globe2, Search, Shield, Activity, Power } from 'lucide-react';
import {
  WORLD_COUNTRIES,
  type CountryNode,
  type RegionName,
} from '../data/countries';
import {
  computeEffectivePing,
  filterCountries,
  generateVirtualIp,
} from '../utils/boosterLogic';

interface VpnPanelProps {
  selectedCountry: CountryNode;
  onSelectCountry: (country: CountryNode) => void;
  vpnConnected: boolean;
  onToggleVpn: () => void;
  networkOptimized: boolean;
  antiLagEnabled: boolean;
  realMeasuredMs: number | null;
  onRunLatencyTest: () => void;
  testingLatency: boolean;
}

const REGIONS: RegionName[] = [
  'Semua',
  'Asia',
  'Timur Tengah',
  'Eropa',
  'Amerika',
  'Oseania',
  'Afrika',
];

export const VpnPanel: React.FC<VpnPanelProps> = ({
  selectedCountry,
  onSelectCountry,
  vpnConnected,
  onToggleVpn,
  networkOptimized,
  antiLagEnabled,
  realMeasuredMs,
  onRunLatencyTest,
  testingLatency,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState<RegionName>('Semua');

  const filteredCountries = useMemo(
    () => filterCountries(WORLD_COUNTRIES, searchQuery, activeRegion),
    [searchQuery, activeRegion]
  );

  const effectivePing = computeEffectivePing(
    selectedCountry,
    vpnConnected,
    networkOptimized,
    antiLagEnabled
  );

  const virtualIp = generateVirtualIp(selectedCountry);

  return (
    <div className="space-y-6">
      {/* Active VPN Tunnel Card */}
      <section className="liquid-glass rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-black/60 text-3xl">
              {selectedCountry.flag}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display text-xl font-bold text-white">
                  {selectedCountry.name}
                </h2>
                <span className="text-xs text-zinc-400">
                  · {selectedCountry.city} ({selectedCountry.region})
                </span>
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="font-mono">
                  Tunnel IP: <strong className="text-zinc-200">{vpnConnected ? virtualIp : 'Tidak aktif'}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">
                  Estimasi Ping: <strong className="text-emerald-400">{effectivePing} ms</strong>
                </span>
                {realMeasuredMs !== null && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">
                      Uji Browser: <strong className="text-white">{realMeasuredMs} ms</strong>
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRunLatencyTest}
              disabled={testingLatency}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 accent-ring"
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              {testingLatency ? 'Mengukur...' : 'Uji Latensi'}
            </button>

            <button
              type="button"
              onClick={onToggleVpn}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-all whitespace-nowrap shrink-0 accent-ring ${
                vpnConnected
                  ? 'bg-emerald-600 hover:bg-emerald-500'
                  : 'accent-btn'
              }`}
            >
              <Power className="h-4 w-4" aria-hidden="true" />
              {vpnConnected ? 'Putuskan VPN' : 'Hubungkan VPN'}
            </button>
          </div>
        </div>
      </section>

      {/* Country Directory Card */}
      <section className="liquid-glass rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Globe2
                className="h-4 w-4"
                style={{ color: 'var(--xen-accent-bright)' }}
                aria-hidden="true"
              />
              Server Seluruh Negara ({WORLD_COUNTRIES.length} Negara)
            </h3>
            <p className="text-xs text-zinc-400 mt-0.5">
              Pilih server routing global untuk meminimalkan lag dan menstabilkan rute koneksi.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Cari negara atau kota"
              placeholder="Cari negara, kota, kode..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-white/12 bg-black/50 pl-9 pr-3.5 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[var(--xen-accent)] focus:outline-none"
            />
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div
          className="mt-4 flex items-center gap-1.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Filter Benua"
        >
          {REGIONS.map((region) => {
            const active = activeRegion === region;
            return (
              <button
                key={region}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveRegion(region)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 accent-ring ${
                  active
                    ? 'text-white'
                    : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-zinc-200'
                }`}
                style={
                  active
                    ? { backgroundColor: 'var(--xen-accent)' }
                    : undefined
                }
              >
                {region}
              </button>
            );
          })}
        </div>

        {/* Countries Grid */}
        {filteredCountries.length === 0 ? (
          <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-8 text-center">
            <p className="text-sm text-zinc-300">
              Tidak ada negara yang cocok dengan pencarian "{searchQuery}".
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveRegion('Semua');
              }}
              className="mt-3 rounded-lg bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/15"
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="mt-4 grid max-h-[420px] grid-cols-1 gap-2.5 overflow-y-auto pr-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCountries.map((country) => {
              const isSelected = country.code === selectedCountry.code;
              const nodePing = computeEffectivePing(
                country,
                vpnConnected && isSelected,
                networkOptimized,
                antiLagEnabled
              );
              return (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => onSelectCountry(country)}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all accent-ring ${
                    isSelected
                      ? 'border-[var(--xen-accent)] bg-white/10'
                      : 'border-white/8 bg-black/35 hover:border-white/20 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xl shrink-0" aria-hidden="true">
                      {country.flag}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white">
                        {country.name}
                      </p>
                      <p className="truncate text-[11px] text-zinc-400">
                        {country.city} · {country.code}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={`font-mono text-xs font-semibold ${
                        nodePing < 55
                          ? 'text-emerald-400'
                          : nodePing < 120
                          ? 'text-amber-400'
                          : 'text-zinc-400'
                      }`}
                    >
                      {nodePing} ms
                    </span>
                    {isSelected && vpnConnected && (
                      <Shield
                        className="h-3.5 w-3.5 text-emerald-400"
                        aria-label="Aktif"
                      />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
