import type { CountryNode, RegionName } from '../data/countries';

export interface BoosterToggles {
  gameEasy80: boolean;
  antiLag: boolean;
  antiBanned: boolean;
  boostFps: boolean;
  fpsStabilizer: boolean;
}

export interface MatchConfig {
  playerId: string;
  serverId: string;
  roomId: string;
  rankId: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof MatchConfig, string>>;
}

export interface TelemetrySnapshot {
  fps: number;
  targetFps: number;
  gpuLoad: number;
  cpuLoad: number;
  tempCelsius: number;
  ramPercent: number;
  pingMs: number;
  jitterMs: number;
  frameStabilityPercent: number;
}

export function validateMatchConfig(config: MatchConfig): ValidationResult {
  const errors: Partial<Record<keyof MatchConfig, string>> = {};
  const cleanId = config.playerId.trim();
  const cleanServer = config.serverId.trim();
  const cleanRoom = config.roomId.trim();

  if (!cleanId) {
    errors.playerId = 'ID Player wajib diisi.';
  } else if (!/^\d{5,12}$/.test(cleanId)) {
    errors.playerId = 'ID Player harus berupa 5–12 digit angka.';
  }

  if (!cleanServer) {
    errors.serverId = 'ID Server wajib diisi.';
  } else if (!/^\d{3,6}$/.test(cleanServer)) {
    errors.serverId = 'ID Server harus berupa 3–6 digit angka.';
  }

  if (!cleanRoom) {
    errors.roomId = 'ID Room wajib diisi.';
  } else if (!/^[A-Za-z0-9_-]{3,16}$/.test(cleanRoom)) {
    errors.roomId = 'ID Room harus 3–16 karakter alfanumerik.';
  }

  if (!config.rankId) {
    errors.rankId = 'Pilih rank MLBB terlebih dahulu.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function filterCountries(
  countries: CountryNode[],
  query: string,
  region: RegionName
): CountryNode[] {
  const normalized = query.trim().toLowerCase();
  return countries.filter((country) => {
    const matchesRegion = region === 'Semua' || country.region === region;
    if (!matchesRegion) return false;
    if (!normalized) return true;
    return (
      country.name.toLowerCase().includes(normalized) ||
      country.city.toLowerCase().includes(normalized) ||
      country.code.toLowerCase().includes(normalized)
    );
  });
}

export function computeEffectivePing(
  country: CountryNode,
  vpnConnected: boolean,
  networkOptimized: boolean,
  antiLagEnabled: boolean
): number {
  let ping = country.basePing;
  if (vpnConnected) {
    ping = Math.max(8, Math.round(ping * 0.88));
  }
  if (networkOptimized) {
    ping = Math.max(6, Math.round(ping * 0.82));
  }
  if (antiLagEnabled) {
    ping = Math.max(5, ping - 3);
  }
  return ping;
}

export function computeTelemetry(params: {
  toggles: BoosterToggles;
  vpnConnected: boolean;
  networkOptimized: boolean;
  selectedCountry: CountryNode;
  tickOffset?: number;
}): TelemetrySnapshot {
  const { toggles, vpnConnected, networkOptimized, selectedCountry, tickOffset = 0 } = params;
  const targetFps = toggles.boostFps ? 120 : 60;
  const wave = Math.sin(tickOffset * 0.85);

  const stabilityBase = toggles.fpsStabilizer ? 99.2 : 91.5;
  const jitterPenalty = toggles.fpsStabilizer ? Math.abs(wave) * 0.6 : Math.abs(wave) * 5.2;
  const fps = Math.min(
    targetFps,
    Math.max(30, Math.round(targetFps - (toggles.fpsStabilizer ? 0.5 : 3.5) + wave * (toggles.fpsStabilizer ? 0.8 : 4)))
  );

  const gpuLoad = Math.min(
    96,
    Math.max(24, Math.round((toggles.boostFps ? 68 : 48) + wave * 4))
  );
  const cpuLoad = Math.min(
    92,
    Math.max(18, Math.round((toggles.gameEasy80 ? 54 : 42) + wave * 3))
  );
  const tempCelsius = Number(
    (
      (toggles.boostFps ? 39.4 : 36.2) -
      (toggles.antiLag ? 0.8 : 0) +
      wave * 0.3
    ).toFixed(1)
  );
  const ramPercent = Math.round((toggles.antiLag ? 52 : 64) + wave * 1.5);
  const pingMs = computeEffectivePing(
    selectedCountry,
    vpnConnected,
    networkOptimized,
    toggles.antiLag
  );
  const jitterMs = networkOptimized ? 1 : toggles.antiLag ? 2 : 6;

  return {
    fps,
    targetFps,
    gpuLoad,
    cpuLoad,
    tempCelsius,
    ramPercent,
    pingMs,
    jitterMs,
    frameStabilityPercent: Number((stabilityBase - jitterPenalty).toFixed(1)),
  };
}

export function formatStorageSize(bytes: number): string {
  if (bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function generateVirtualIp(country: CountryNode, seed = 42): string {
  const lastOctet = ((country.code.charCodeAt(0) + country.code.charCodeAt(1) + seed) % 210) + 18;
  return `${country.virtualIpPrefix}.${lastOctet}`;
}
