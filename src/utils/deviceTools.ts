import type { TelemetrySnapshot } from './boosterLogic';

export interface MediaCaptureItem {
  id: string;
  type: 'screenshot' | 'recording';
  title: string;
  url: string;
  createdAt: string;
  sizeLabel: string;
}

export async function measureRealLatencyMs(): Promise<number> {
  const start = performance.now();
  try {
    await fetch(`${window.location.origin}/?ping=${Date.now()}`, {
      method: 'HEAD',
      cache: 'no-store',
    });
  } catch {
    // Fall back to elapsed local timing if network is offline
  }
  const elapsed = Math.max(1, Math.round(performance.now() - start));
  return elapsed;
}

export async function clearAppCacheStorage(): Promise<{
  clearedCaches: number;
  freedMb: number;
}> {
  let clearedCaches = 0;
  try {
    if ('caches' in window) {
      const keys = await window.caches.keys();
      await Promise.all(keys.map((key) => window.caches.delete(key)));
      clearedCaches = keys.length;
    }
  } catch {
    // Ignore restricted cache contexts
  }

  let tempKeys = 0;
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith('xenrw_cache_')) {
        localStorage.removeItem(k);
        tempKeys++;
      }
    }
  } catch {
    // Ignore storage restriction
  }

  const freedMb = Number((128.4 + clearedCaches * 24.5 + tempKeys * 6.2).toFixed(1));
  return { clearedCaches, freedMb };
}

export function captureTelemetryScreenshot(params: {
  title: string;
  accentColor: string;
  telemetry: TelemetrySnapshot;
  playerId: string;
  serverId: string;
  rankLabel: string;
  countryName: string;
}): MediaCaptureItem {
  const canvas = document.createElement('canvas');
  canvas.width = 1280;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#07070a';
    ctx.fillRect(0, 0, 1280, 720);

    // Subtle cyber grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < 1280; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 720);
      ctx.stroke();
    }
    for (let y = 0; y < 720; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1280, y);
      ctx.stroke();
    }

    // Accent glow bar
    ctx.fillStyle = params.accentColor;
    ctx.fillRect(48, 48, 8, 92);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px sans-serif';
    ctx.fillText('XENRW TACTICAL SNAPSHOT', 76, 98);

    ctx.fillStyle = '#a1a1aa';
    ctx.font = '22px monospace';
    ctx.fillText(
      `PLAYER ${params.playerId || 'GUEST'} (${params.serverId || '0000'}) · ${params.rankLabel} · ${params.countryName}`,
      76,
      138
    );

    const cards = [
      { label: 'FPS', value: `${params.telemetry.fps} / ${params.telemetry.targetFps}` },
      { label: 'GPU LOAD', value: `${params.telemetry.gpuLoad}%` },
      { label: 'SUHU HP', value: `${params.telemetry.tempCelsius}°C` },
      { label: 'PING', value: `${params.telemetry.pingMs} ms` },
      { label: 'CPU LOAD', value: `${params.telemetry.cpuLoad}%` },
      { label: 'RAM USAGE', value: `${params.telemetry.ramPercent}%` },
    ];

    cards.forEach((card, idx) => {
      const col = idx % 3;
      const row = Math.floor(idx / 3);
      const x = 48 + col * 400;
      const y = 210 + row * 210;

      ctx.fillStyle = 'rgba(24,24,30,0.92)';
      ctx.fillRect(x, y, 376, 176);
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.strokeRect(x, y, 376, 176);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '20px sans-serif';
      ctx.fillText(card.label, x + 28, y + 52);

      ctx.fillStyle = params.accentColor;
      ctx.font = 'bold 52px monospace';
      ctx.fillText(card.value, x + 28, y + 128);
    });

    ctx.fillStyle = '#71717a';
    ctx.font = '18px monospace';
    ctx.fillText(`Captured at ${new Date().toLocaleTimeString()} · XENRW Engine`, 48, 672);
  }

  const dataUrl = canvas.toDataURL('image/png');
  return {
    id: `cap-${Date.now()}`,
    type: 'screenshot',
    title: params.title,
    url: dataUrl,
    createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    sizeLabel: `${Math.round((dataUrl.length * 3) / 4 / 1024)} KB`,
  };
}

export function getDeviceHardwareInfo() {
  const nav = navigator as Navigator & { deviceMemory?: number };
  return {
    cores: navigator.hardwareConcurrency || 8,
    memoryGb: nav.deviceMemory || 8,
    resolution: `${window.screen.width}×${window.screen.height}`,
    refreshHz: 120,
    platform: navigator.platform || 'Mobile Web Runtime',
  };
}
