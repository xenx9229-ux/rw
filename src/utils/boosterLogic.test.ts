import test from 'node:test';
import assert from 'node:assert/strict';
import { WORLD_COUNTRIES } from '../data/countries';
import {
  computeEffectivePing,
  computeTelemetry,
  filterCountries,
  formatStorageSize,
  generateVirtualIp,
  validateMatchConfig,
} from './boosterLogic';

test('validateMatchConfig accepts valid MLBB ID, Server ID, Room ID and Rank', () => {
  const result = validateMatchConfig({
    playerId: '128495021',
    serverId: '2641',
    roomId: 'RW884920',
    rankId: 'mythical-glory',
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateMatchConfig rejects empty or malformed fields', () => {
  const result = validateMatchConfig({
    playerId: '12',
    serverId: '',
    roomId: '!',
    rankId: '',
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.playerId);
  assert.ok(result.errors.serverId);
  assert.ok(result.errors.roomId);
  assert.ok(result.errors.rankId);
});

test('filterCountries filters across all global regions and search queries', () => {
  assert.ok(WORLD_COUNTRIES.length >= 160);
  const asiaResults = filterCountries(WORLD_COUNTRIES, 'singa', 'Asia');
  assert.equal(asiaResults.length, 1);
  assert.equal(asiaResults[0]?.code, 'SG');

  const europeCount = filterCountries(WORLD_COUNTRIES, '', 'Eropa').length;
  assert.ok(europeCount >= 35);
});

test('computeEffectivePing lowers latency when VPN and optimizations are active', () => {
  const japan = WORLD_COUNTRIES.find((c) => c.code === 'JP')!;
  const base = computeEffectivePing(japan, false, false, false);
  const optimized = computeEffectivePing(japan, true, true, true);
  assert.ok(optimized < base);
});

test('computeTelemetry scales target FPS and stability with active toggles', () => {
  const singapore = WORLD_COUNTRIES.find((c) => c.code === 'SG')!;
  const standard = computeTelemetry({
    toggles: {
      gameEasy80: false,
      antiLag: false,
      antiBanned: false,
      boostFps: false,
      fpsStabilizer: false,
    },
    vpnConnected: false,
    networkOptimized: false,
    selectedCountry: singapore,
  });
  const boosted = computeTelemetry({
    toggles: {
      gameEasy80: true,
      antiLag: true,
      antiBanned: true,
      boostFps: true,
      fpsStabilizer: true,
    },
    vpnConnected: true,
    networkOptimized: true,
    selectedCountry: singapore,
  });

  assert.equal(standard.targetFps, 60);
  assert.equal(boosted.targetFps, 120);
  assert.ok(boosted.fps > standard.fps);
  assert.ok(boosted.frameStabilityPercent > standard.frameStabilityPercent);
});

test('formatStorageSize and generateVirtualIp format deterministically', () => {
  assert.equal(formatStorageSize(0), '0 B');
  assert.equal(formatStorageSize(1024 * 1024 * 48), '48.0 MB');
  const idNode = WORLD_COUNTRIES.find((c) => c.code === 'ID')!;
  assert.match(generateVirtualIp(idNode, 10), /^103\.47\.132\.\d+$/);
});
