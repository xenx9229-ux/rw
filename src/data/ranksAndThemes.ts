export interface MlbbRankOption {
  id: string;
  label: string;
  tier: string;
  accentHex: string;
}

export const MLBB_RANKS: MlbbRankOption[] = [
  { id: 'warrior-3', label: 'Warrior III', tier: 'Warrior', accentHex: '#94a3b8' },
  { id: 'warrior-2', label: 'Warrior II', tier: 'Warrior', accentHex: '#94a3b8' },
  { id: 'warrior-1', label: 'Warrior I', tier: 'Warrior', accentHex: '#cbd5e1' },
  { id: 'elite-3', label: 'Elite III', tier: 'Elite', accentHex: '#60a5fa' },
  { id: 'elite-2', label: 'Elite II', tier: 'Elite', accentHex: '#60a5fa' },
  { id: 'elite-1', label: 'Elite I', tier: 'Elite', accentHex: '#3b82f6' },
  { id: 'master-4', label: 'Master IV', tier: 'Master', accentHex: '#fbbf24' },
  { id: 'master-3', label: 'Master III', tier: 'Master', accentHex: '#fbbf24' },
  { id: 'master-2', label: 'Master II', tier: 'Master', accentHex: '#f59e0b' },
  { id: 'master-1', label: 'Master I', tier: 'Master', accentHex: '#f59e0b' },
  { id: 'grandmaster-5', label: 'Grandmaster V', tier: 'Grandmaster', accentHex: '#34d399' },
  { id: 'grandmaster-4', label: 'Grandmaster IV', tier: 'Grandmaster', accentHex: '#34d399' },
  { id: 'grandmaster-3', label: 'Grandmaster III', tier: 'Grandmaster', accentHex: '#10b981' },
  { id: 'grandmaster-2', label: 'Grandmaster II', tier: 'Grandmaster', accentHex: '#10b981' },
  { id: 'grandmaster-1', label: 'Grandmaster I', tier: 'Grandmaster', accentHex: '#059669' },
  { id: 'epic-5', label: 'Epic V', tier: 'Epic', accentHex: '#2dd4bf' },
  { id: 'epic-4', label: 'Epic IV', tier: 'Epic', accentHex: '#2dd4bf' },
  { id: 'epic-3', label: 'Epic III', tier: 'Epic', accentHex: '#14b8a6' },
  { id: 'epic-2', label: 'Epic II', tier: 'Epic', accentHex: '#14b8a6' },
  { id: 'epic-1', label: 'Epic I', tier: 'Epic', accentHex: '#0d9488' },
  { id: 'legend-5', label: 'Legend V', tier: 'Legend', accentHex: '#facc15' },
  { id: 'legend-4', label: 'Legend IV', tier: 'Legend', accentHex: '#facc15' },
  { id: 'legend-3', label: 'Legend III', tier: 'Legend', accentHex: '#eab308' },
  { id: 'legend-2', label: 'Legend II', tier: 'Legend', accentHex: '#eab308' },
  { id: 'legend-1', label: 'Legend I', tier: 'Legend', accentHex: '#ca8a04' },
  { id: 'mythic', label: 'Mythic (0–24 Bintang)', tier: 'Mythic', accentHex: '#c084fc' },
  { id: 'mythical-honor', label: 'Mythical Honor (25–49 Bintang)', tier: 'Mythic Honor', accentHex: '#38bdf8' },
  { id: 'mythical-glory', label: 'Mythical Glory (50–99 Bintang)', tier: 'Mythical Glory', accentHex: '#f43f5e' },
  { id: 'mythical-immortal', label: 'Mythical Immortal (100+ Bintang)', tier: 'Immortal', accentHex: '#fb7185' },
];

export interface AppTheme {
  id: string;
  name: string;
  accent: string;
  accentBright: string;
  accentRgb: string;
  accentSoft: string;
  accentGlow: string;
}

export const APP_THEMES: AppTheme[] = [
  {
    id: 'cyber-crimson',
    name: 'Cyber Crimson (Hitam Merah)',
    accent: '#e11d48',
    accentBright: '#fb7185',
    accentRgb: '225, 29, 72',
    accentSoft: 'rgba(225, 29, 72, 0.15)',
    accentGlow: 'rgba(225, 29, 72, 0.36)',
  },
  {
    id: 'arctic-cyan',
    name: 'Arctic Cyan',
    accent: '#06b6d4',
    accentBright: '#67e8f9',
    accentRgb: '6, 182, 212',
    accentSoft: 'rgba(6, 182, 212, 0.15)',
    accentGlow: 'rgba(6, 182, 212, 0.36)',
  },
  {
    id: 'quantum-violet',
    name: 'Quantum Violet',
    accent: '#8b5cf6',
    accentBright: '#c4b5fd',
    accentRgb: '139, 92, 246',
    accentSoft: 'rgba(139, 92, 246, 0.16)',
    accentGlow: 'rgba(139, 92, 246, 0.36)',
  },
  {
    id: 'emerald-matrix',
    name: 'Emerald Matrix',
    accent: '#10b981',
    accentBright: '#6ee7b7',
    accentRgb: '16, 185, 129',
    accentSoft: 'rgba(16, 185, 129, 0.15)',
    accentGlow: 'rgba(16, 185, 129, 0.36)',
  },
  {
    id: 'solar-rog',
    name: 'Solar Amber',
    accent: '#f59e0b',
    accentBright: '#fcd34d',
    accentRgb: '245, 158, 11',
    accentSoft: 'rgba(245, 158, 11, 0.15)',
    accentGlow: 'rgba(245, 158, 11, 0.36)',
  },
];

export interface InstalledGame {
  id: string;
  name: string;
  shortCode: string;
  packageId: string;
  iconUrl?: string;
  category: string;
  targetFps: number;
}

export const INITIAL_GAMES: InstalledGame[] = [
  {
    id: 'pubgm',
    name: 'PUBG Mobile',
    shortCode: 'PUBG',
    packageId: 'com.tencent.ig',
    category: 'Battle Royale',
    targetFps: 90,
  },
  {
    id: 'ffmax',
    name: 'Free Fire MAX',
    shortCode: 'FFM',
    packageId: 'com.dts.freefiremax',
    category: 'Battle Royale',
    targetFps: 90,
  },
  {
    id: 'hok',
    name: 'Honor of Kings',
    shortCode: 'HOK',
    packageId: 'com.levelinfinite.sgameGlobal',
    category: 'MOBA 5v5',
    targetFps: 120,
  },
];

export const MLBB_GAME_PRESET: InstalledGame = {
  id: 'mlbb',
  name: 'Mobile Legends: Bang Bang',
  shortCode: 'MLBB',
  packageId: 'com.mobile.legends',
  iconUrl: '/src/assets/images/mlbb_arena_icon_1796633874456.jpg',
  category: 'MOBA 5v5',
  targetFps: 120,
};
