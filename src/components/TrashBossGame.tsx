import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Flame,
  Heart,
  Infinity as InfinityIcon,
  Lock,
  Music2,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Target,
  Trophy,
  VolumeX,
  Zap,
} from 'lucide-react';
import type { BossTranslations, TranslationBundle } from '../i18n/types';
import { funkMusic } from '../utils/funkMusic';
import { soundFx } from '../utils/sound';
import type { BadgeId, EcoGameId, PlayerProgress } from '../utils/storage';
import {
  drawPixelPowerupOnCanvas,
  PowerupPixelIcon,
  type PowerupKind,
} from './BossPowerupSprites';
import { PixelEcoMotif } from './EcoDecorations';
import { GrandFinaleEpilogue, type BossBattleStats } from './GrandFinaleEpilogue';
import { KikoSprite, RakaSprite } from './Sprites';

export type BossGameMode = 'story' | 'endless';

interface TrashBossGameProps {
  progress: PlayerProgress;
  t: TranslationBundle;
  initialMode?: BossGameMode;
  onCompleteRun: (score: number, badge: BadgeId, gameId?: EcoGameId) => void;
  onSaveEndlessRecord: (score: number, wave: number) => void;
  onOpenVolunteer: () => void;
  onOpenGuide: () => void;
}

type BossScreen = 'BRIEFING' | 'FIGHTING' | 'DEFEATED' | 'EPILOGUE';

interface PlayerBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  color: string;
  radius: number;
  homing?: boolean;
  pierce?: boolean;
}

interface EnemyBullet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  coreColor: string;
  grazed: boolean;
  kind: 'orb' | 'shard' | 'sludge' | 'toxic' | 'cluster';
  turnRate?: number; // rad/s for curving petals
  splitTimer?: number; // countdown until cluster bomb splits into shards
  splitCount?: number;
}

interface WarningBeam {
  x: number;
  width: number;
  timer: number;
  fireDuration: number;
}

interface PowerupDrop {
  x: number;
  y: number;
  vy: number;
  kind: PowerupKind;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  text?: string;
}

interface NovaWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface BossHud {
  mode: BossGameMode;
  wave: number;
  waveTitle: string;
  bossHp: number;
  bossMaxHp: number;
  bossPhase: 1 | 2 | 3;
  desperation: boolean;
  hearts: number;
  maxHearts: number;
  bombs: number;
  novaCharge: number;
  grazes: number;
  score: number;
  multiplier: number;
  activeWeapon: 'base' | 'spread' | 'homing' | 'laser';
  weaponLeft: number;
  hasShield: boolean;
  slowmoLeft: number;
  bannerText: string;
}

interface EndlessEndSummary {
  waveReached: number;
  wavesCleared: number;
  score: number;
  grazes: number;
  powerupsGrabbed: number;
  elapsedSec: number;
  maxMultiplier: number;
  isNewBestScore: boolean;
  isNewBestWave: boolean;
}

const ARENA_W = 640;
const ARENA_H = 440;
const STORY_BOSS_MAX_HP = 2150;
const PLAYER_HITBOX_R = 4.2;
const GRAZE_R = 20;

const ENDLESS_WAVE_PHASES = [1, 2, 2, 3] as const;

function getEndlessWaveInfo(wave: number, bossT: BossTranslations) {
  const idx = (wave - 1) % ENDLESS_WAVE_PHASES.length;
  const phase = ENDLESS_WAVE_PHASES[idx];
  const archName = bossT.waveArchetypes[idx];
  const tier = Math.floor((wave - 1) / 4) + 1;
  const roman = tier === 1 ? '' : tier === 2 ? ' II' : tier === 3 ? ' III' : ` MK-${tier}`;
  return {
    title: `${bossT.waveWord} ${wave} · ${archName}${roman}`,
    shortTitle: `${archName}${roman}`,
    phase,
    hp: Math.round(780 + (wave - 1) * 260),
    speedMult: 1 + Math.min(0.85, (wave - 1) * 0.085),
    densityBonus: Math.min(12, Math.floor((wave - 1) * 1.4)),
    cadenceScale: Math.max(0.55, 1 - (wave - 1) * 0.055),
    isApex: wave % 4 === 0,
  };
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function formatClock(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

/**
 * Rich scrolling 8-bit aerial Indonesian archipelago backdrop.
 */
function drawIndonesianAerialBackdrop(
  ctx: CanvasRenderingContext2D,
  time: number,
  phase: 1 | 2 | 3,
  desperation: boolean,
  dyingBoss: boolean,
  dyingTimer: number,
  slowmo: boolean
) {
  if (dyingBoss) {
    const dawn = Math.min(1, dyingTimer / 2.2);
    ctx.fillStyle = dawn > 0.5 ? '#8AD3E3' : '#58939B';
    ctx.fillRect(0, 0, ARENA_W, ARENA_H);
    ctx.fillStyle = dawn > 0.5 ? '#CFEBF5' : '#85B7B3';
    ctx.fillRect(0, ARENA_H * 0.45, ARENA_W, ARENA_H * 0.55);
    ctx.fillStyle = `rgba(254, 243, 199, ${dawn * 0.55})`;
    ctx.fillRect(0, 0, ARENA_W, ARENA_H);
    if (dawn > 0.45) {
      const rbColors = ['#D96B43', '#F4D35E', '#7AC48E', '#78C2D4'];
      rbColors.forEach((col, i) => {
        ctx.strokeStyle = col;
        ctx.lineWidth = 6;
        ctx.globalAlpha = (dawn - 0.45) * 1.4;
        ctx.beginPath();
        ctx.arc(ARENA_W / 2, ARENA_H + 30, 270 - i * 8, Math.PI, Math.PI * 2);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
    }
    return;
  }

  const palettes = {
    1: {
      water: '#244A52',
      waterRipple: '#2F5E68',
      island: '#2D5940',
      islandLight: '#3D7352',
      roof: '#A85134',
      cloud: 'rgba(218, 236, 224, 0.22)',
    },
    2: {
      water: '#362D3B',
      waterRipple: '#493B4E',
      island: '#354837',
      islandLight: '#496148',
      roof: '#B8542F',
      cloud: 'rgba(251, 191, 128, 0.2)',
    },
    3: {
      water: desperation ? '#2E131D' : '#341E2B',
      waterRipple: desperation ? '#4E1D2F' : '#4A2B3C',
      island: '#3A3234',
      islandLight: '#4F4242',
      roof: '#C2410C',
      cloud: desperation ? 'rgba(251, 113, 133, 0.28)' : 'rgba(251, 146, 120, 0.22)',
    },
  };
  const pal = palettes[phase];

  ctx.fillStyle = pal.water;
  ctx.fillRect(0, 0, ARENA_W, ARENA_H);

  const speedBoost = desperation ? 1.45 : 1;
  const scroll = (time * (slowmo ? 26 : 58 * speedBoost)) % 160;
  ctx.fillStyle = pal.waterRipple;
  for (let row = -1; row < 10; row++) {
    const ry = Math.round(row * 56 + (scroll % 56));
    for (let col = 0; col < 6; col++) {
      const rx = col * 116 + (row % 2) * 48;
      ctx.fillRect(rx, ry, 28, 4);
      ctx.fillRect(rx + 46, ry + 18, 18, 4);
    }
  }

  const bankScroll = (time * (slowmo ? 30 : 66 * speedBoost)) % 220;
  for (let i = -1; i < 4; i++) {
    const by = Math.round(i * 220 + bankScroll - 100);

    ctx.fillStyle = '#1E3124';
    ctx.fillRect(0, by + 16, 74, 144);
    ctx.fillStyle = pal.island;
    ctx.fillRect(0, by + 20, 68, 136);
    ctx.fillStyle = pal.islandLight;
    ctx.fillRect(0, by + 32, 48, 108);
    ctx.fillStyle = pal.roof;
    ctx.fillRect(10, by + 56, 26, 20);
    ctx.fillStyle = '#F4D35E';
    ctx.fillRect(16, by + 62, 6, 6);
    ctx.fillStyle = '#4E9467';
    ctx.fillRect(36, by + 104, 20, 20);
    ctx.fillStyle = '#7AC48E';
    ctx.fillRect(40, by + 108, 12, 12);

    const ry = by + 95;
    ctx.fillStyle = '#1E3124';
    ctx.fillRect(ARENA_W - 74, ry, 74, 132);
    ctx.fillStyle = pal.island;
    ctx.fillRect(ARENA_W - 68, ry + 4, 68, 124);
    ctx.fillStyle = pal.islandLight;
    ctx.fillRect(ARENA_W - 48, ry + 16, 48, 96);
    ctx.fillStyle = pal.roof;
    ctx.fillRect(ARENA_W - 38, ry + 42, 24, 18);
    ctx.fillStyle = '#4E9467';
    ctx.fillRect(ARENA_W - 58, ry + 84, 18, 18);
  }

  const cloudScroll = (time * (slowmo ? 44 : 96 * speedBoost)) % 280;
  ctx.fillStyle = pal.cloud;
  for (let i = -1; i < 3; i++) {
    const cy = Math.round(i * 280 + cloudScroll - 60);
    ctx.fillRect(110, cy, 88, 18);
    ctx.fillRect(126, cy - 8, 54, 10);
    ctx.fillRect(420, cy + 120, 96, 20);
    ctx.fillRect(438, cy + 112, 60, 10);
  }

  // Crimson urgency pulse during Final Desperation
  if (desperation) {
    const pulse = 0.08 + Math.sin(time * 9) * 0.04;
    ctx.fillStyle = `rgba(225, 29, 72, ${pulse})`;
    ctx.fillRect(0, 0, ARENA_W, ARENA_H);
  }

  if (slowmo) {
    ctx.fillStyle = 'rgba(168, 85, 247, 0.14)';
    ctx.fillRect(0, 0, ARENA_W, ARENA_H);
  }
}

/**
 * Draw SMOGZILLA — THE LANDFILL COLOSSUS!
 */
export function drawTrashMonster(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  opts: {
    phase: 1 | 2 | 3;
    desperation?: boolean;
    time: number;
    hitFlash: number;
    hpRatio: number;
    dying: boolean;
    playerX: number;
    playerY: number;
    attackPulse?: number;
  }
) {
  ctx.save();
  const shakeX =
    opts.dying || opts.phase === 3 || opts.desperation
      ? Math.round(Math.sin(opts.time * 50) * (opts.dying ? 7 : opts.desperation ? 3.5 : 2))
      : 0;
  const bobY = Math.sin(opts.time * (opts.desperation ? 5.2 : 3.1)) * 5;
  const cx = Math.round(bx + shakeX);
  const cy = Math.round(by + bobY);

  ctx.translate(cx, cy);

  const flash = opts.hitFlash > 0;
  const eyeGlow =
    opts.desperation
      ? '#FFFFFF'
      : opts.phase === 3
        ? '#FF3860'
        : opts.phase === 2
          ? '#FB923C'
          : '#BEF264';
  const accentGlow =
    opts.desperation
      ? '#FF2A5F'
      : opts.phase === 3
        ? '#F43F5E'
        : opts.phase === 2
          ? '#F59E0B'
          : '#A3E635';
  const armorDark = flash
    ? '#FEF08A'
    : opts.desperation
      ? '#5C1124'
      : opts.phase === 3
        ? '#4C1D2A'
        : '#2C3D34';
  const armorMid = flash
    ? '#FFFFFF'
    : opts.desperation
      ? '#881934'
      : opts.phase === 3
        ? '#6E2635'
        : '#43584D';
  const armorLight = flash
    ? '#FFFFFF'
    : opts.desperation
      ? '#B42343'
      : opts.phase === 3
        ? '#923645'
        : '#5D7567';

  // Molten rage aura during Desperation / Apex Wave
  if (opts.desperation && !opts.dying) {
    ctx.strokeStyle = `rgba(255, 56, 96, ${0.4 + Math.sin(opts.time * 12) * 0.25})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 86 + Math.sin(opts.time * 10) * 5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // 1. Billowing animated pixel smoke clouds
  for (let side = -1; side <= 1; side += 2) {
    for (let p = 0; p < 3; p++) {
      const cycle = (opts.time * 1.5 + p * 0.33 + (side === 1 ? 0.16 : 0)) % 1;
      const sx = side * 56 + Math.sin(opts.time * 4 + p) * 6;
      const sy = -48 - cycle * 34;
      const sz = Math.round(10 + cycle * 12);
      ctx.fillStyle =
        opts.phase === 3
          ? `rgba(251, 113, 133, ${(1 - cycle) * 0.5})`
          : `rgba(180, 198, 185, ${(1 - cycle) * 0.45})`;
      ctx.fillRect(Math.round(sx - sz / 2), Math.round(sy - sz / 2), sz, sz);
    }
  }

  // 2. Dangling shredded plastic-bag & cable tails
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const tx = i * 17;
    const sway = Math.round(Math.sin(opts.time * 5.2 + i * 1.2) * 7);
    ctx.fillStyle = '#1E3124';
    ctx.fillRect(tx - 4 + sway * 0.35, 34, 8, 22);
    ctx.fillStyle = i % 2 === 0 ? '#78909C' : '#94A3B8';
    ctx.fillRect(tx - 3 + sway * 0.7, 46, 6, 14);
  }

  // 3. Articulated Claw Arms
  const armSway = Math.sin(opts.time * 3.8) * 7;
  const punch = (opts.attackPulse ?? 0) * 10;

  ctx.save();
  ctx.translate(-74, 4 + armSway);
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(-10, -10, 24, 16);
  ctx.fillStyle = '#B45309';
  ctx.fillRect(-8, -8, 18, 12);
  ctx.fillStyle = flash ? '#FEF08A' : '#2E6744';
  ctx.fillRect(-26, 2 + punch, 30, 32);
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(-24, 8 + punch, 26, 4);
  ctx.fillRect(-24, 16 + punch, 26, 4);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-26, 2 + punch, 30, 32);
  ctx.fillStyle = '#CBD5E1';
  ctx.fillRect(-24, 34 + punch, 6, 10);
  ctx.fillRect(-14, 34 + punch, 6, 12);
  ctx.fillRect(-4, 34 + punch, 6, 10);
  ctx.restore();

  ctx.save();
  ctx.translate(74, 4 - armSway);
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(-14, -10, 24, 16);
  ctx.fillStyle = '#B45309';
  ctx.fillRect(-10, -8, 18, 12);
  ctx.fillStyle = flash ? '#FEF08A' : '#B44B27';
  ctx.fillRect(-4, 2 + punch, 30, 34);
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(-2, 10 + punch, 26, 4);
  ctx.fillRect(-2, 22 + punch, 26, 4);
  ctx.fillStyle = accentGlow;
  ctx.fillRect(2, 34 + punch, 18, 8);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(7, 36 + punch, 8, 4);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-4, 2 + punch, 30, 34);
  ctx.restore();

  // 4. Twin Smokestack Furnace Shoulders
  for (const sx of [-62, 40]) {
    ctx.fillStyle = '#1E3124';
    ctx.fillRect(sx - 2, -52, 26, 36);
    ctx.fillStyle = '#475569';
    ctx.fillRect(sx, -50, 22, 32);
    ctx.fillStyle = '#64748B';
    ctx.fillRect(sx + 3, -48, 6, 28);
    ctx.fillStyle = accentGlow;
    ctx.fillRect(sx + 2, -52, 18, 5);
  }

  // 5. Main Colossus Torso
  ctx.fillStyle = armorDark;
  ctx.fillRect(-58, -32, 116, 68);
  ctx.fillStyle = armorMid;
  ctx.fillRect(-52, -38, 104, 62);
  ctx.fillStyle = armorLight;
  ctx.fillRect(-46, -42, 92, 16);

  if (!flash) {
    ctx.fillStyle = '#0284C7';
    ctx.fillRect(-48, -20, 14, 22);
    ctx.fillStyle = '#BAE6FD';
    ctx.fillRect(-45, -16, 4, 14);

    ctx.fillStyle = '#D96B43';
    ctx.fillRect(34, -22, 16, 22);
    ctx.fillStyle = '#F4D35E';
    ctx.fillRect(36, -14, 12, 4);

    ctx.fillStyle = '#C48F55';
    ctx.fillRect(-46, 12, 20, 16);
    ctx.fillRect(26, 12, 20, 16);
  }

  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 3;
  ctx.strokeRect(-58, -32, 116, 68);

  // 6. Horned Rebar Crown + Traffic Cone Horn
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(-44, -56, 12, 16);
  ctx.fillRect(-50, -64, 10, 12);
  ctx.fillRect(32, -56, 12, 16);
  ctx.fillRect(40, -64, 10, 12);
  ctx.fillStyle = '#94A3B8';
  ctx.fillRect(-42, -54, 8, 12);
  ctx.fillRect(-48, -62, 6, 10);
  ctx.fillRect(34, -54, 8, 12);
  ctx.fillRect(42, -62, 6, 10);

  ctx.fillStyle = '#EA580C';
  ctx.fillRect(-10, -58, 20, 16);
  ctx.fillRect(-6, -66, 12, 10);
  ctx.fillStyle = '#FAFDF8';
  ctx.fillRect(-8, -56, 16, 4);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2;
  ctx.strokeRect(-10, -58, 20, 16);

  // 7. Tracking Toxic B3 Eyes
  const lookAngle = Math.atan2(opts.playerY - cy, opts.playerX - cx);
  const pupilDx = Math.round(Math.cos(lookAngle) * 3.5);
  const pupilDy = Math.round(Math.sin(lookAngle) * 2.5);

  ctx.fillStyle = '#0F172A';
  ctx.fillRect(-34, -26, 26, 18);
  ctx.fillRect(8, -26, 26, 18);
  ctx.fillStyle = eyeGlow;
  ctx.fillRect(-30, -22, 18, 10);
  ctx.fillRect(12, -22, 18, 10);
  ctx.fillStyle = opts.desperation ? '#DC2626' : '#1E3124';
  ctx.fillRect(-23 + pupilDx, -19 + pupilDy, 5, 5);
  ctx.fillRect(19 + pupilDx, -19 + pupilDy, 5, 5);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-29, -21, 3, 3);
  ctx.fillRect(13, -21, 3, 3);
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(-38, -31, 18, 6);
  ctx.fillRect(-22, -27, 16, 5);
  ctx.fillRect(20, -31, 18, 6);
  ctx.fillRect(6, -27, 16, 5);

  // 8. Chomping Dumpster Jaw + Trapped Nature Core
  const jawOpen = Math.round(
    Math.abs(Math.sin(opts.time * (opts.phase === 3 ? 11 : 5.5))) * 7 + punch * 0.4
  );
  ctx.fillStyle = '#140F17';
  ctx.fillRect(-26, -2, 52, 22 + jawOpen);
  const crystalGlow = 7 + Math.sin(opts.time * 9) * 2 + (1 - opts.hpRatio) * 5;
  ctx.fillStyle = opts.phase === 3 ? '#FDE047' : '#4ADE80';
  ctx.beginPath();
  ctx.arc(0, 10 + jawOpen * 0.4, crystalGlow, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-3, 7 + jawOpen * 0.4, 6, 6);

  ctx.fillStyle = '#F1F5F9';
  for (let i = 0; i < 5; i++) {
    ctx.fillRect(-22 + i * 10, -2, 6, 7);
    ctx.fillRect(-18 + i * 10, 14 + jawOpen, 6, 7);
  }
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2;
  ctx.strokeRect(-26, -2, 52, 22 + jawOpen);

  if (opts.hpRatio < 0.66 && !flash) {
    ctx.strokeStyle = accentGlow;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-44, -30);
    ctx.lineTo(-32, -16);
    ctx.lineTo(-40, -4);
    ctx.moveTo(46, -26);
    ctx.lineTo(36, -12);
    ctx.lineTo(44, 4);
    ctx.stroke();
  }

  // 9. Orbiting B3 Battery Drone Turrets
  if (opts.phase >= 2 && !opts.dying) {
    const orbitR = 104;
    for (let side = 0; side < 2; side++) {
      const ang = opts.time * (opts.phase === 3 ? 2.6 : 1.7) + side * Math.PI;
      const ox = Math.round(Math.cos(ang) * orbitR);
      const oy = Math.round(Math.sin(ang) * 26 + 22);

      ctx.strokeStyle = opts.phase === 3 ? 'rgba(244, 63, 94, 0.55)' : 'rgba(250, 204, 21, 0.48)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(side === 0 ? -52 : 52, 6);
      ctx.lineTo(ox, oy);
      ctx.stroke();

      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(ox - 5, oy - 16, 10, 4);
      ctx.fillStyle = '#D96B43';
      ctx.fillRect(ox - 11, oy - 12, 22, 14);
      ctx.fillStyle = '#F4D35E';
      ctx.fillRect(ox - 11, oy + 2, 22, 10);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(ox - 4, oy - 7, 8, 5);
      ctx.strokeStyle = '#1E3124';
      ctx.lineWidth = 2;
      ctx.strokeRect(ox - 11, oy - 12, 22, 24);
    }
  }

  ctx.restore();
}

/**
 * Draw HEROIC RAKA & KIKO riding the Solar Bamboo Leaf-Board!
 */
function drawHeroicRaka(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: {
    time: number;
    vxTilt: number;
    focusing: boolean;
    hasShield: boolean;
    invuln: boolean;
    weapon: 'base' | 'spread' | 'homing' | 'laser';
  }
) {
  if (opts.invuln && Math.floor(opts.time * 24) % 2 === 0) return;

  ctx.save();
  const px = Math.round(x);
  const py = Math.round(y);
  ctx.translate(px, py);
  ctx.rotate(opts.vxTilt * 0.14);

  if (opts.hasShield) {
    const r = 27 + Math.sin(opts.time * 7) * 2;
    ctx.strokeStyle = '#7AC48E';
    ctx.lineWidth = 2.5;
    ctx.fillStyle = 'rgba(122, 196, 142, 0.22)';
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    for (let i = 0; i < 4; i++) {
      const a = opts.time * 3.4 + (i * Math.PI) / 2;
      const lx = Math.round(Math.cos(a) * r);
      const ly = Math.round(Math.sin(a) * r);
      ctx.fillStyle = '#F4D35E';
      ctx.fillRect(lx - 3, ly - 3, 6, 6);
      ctx.fillStyle = '#3A7D54';
      ctx.fillRect(lx - 2, ly - 2, 4, 4);
    }
  }

  const flameH = 8 + (Math.floor(opts.time * 26) % 2) * 6;
  ctx.fillStyle = '#78C2D4';
  ctx.fillRect(-10, 15, 6, flameH);
  ctx.fillRect(4, 15, 6, flameH);
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(-9, 15, 4, Math.max(4, flameH - 4));
  ctx.fillRect(5, 15, 4, Math.max(4, flameH - 4));

  if (opts.weapon === 'spread') {
    ctx.fillStyle = '#38BDF8';
    ctx.fillRect(-26, -2, 8, 12);
    ctx.fillRect(18, -2, 8, 12);
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-26, -2, 8, 12);
    ctx.strokeRect(18, -2, 8, 12);
  } else if (opts.weapon === 'laser') {
    ctx.fillStyle = '#4ADE80';
    ctx.fillRect(-5, -24, 10, 10);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-2, -22, 4, 6);
  }

  ctx.fillStyle = '#3A7D54';
  ctx.fillRect(-22, 2, 44, 10);
  ctx.fillStyle = '#7AC48E';
  ctx.fillRect(-18, 4, 36, 4);
  ctx.fillStyle = '#D4A56A';
  ctx.fillRect(-12, -10, 24, 24);
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(-8, -14, 16, 6);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2;
  ctx.strokeRect(-22, 2, 44, 10);
  ctx.strokeRect(-12, -10, 24, 24);

  const scarfWave = Math.sin(opts.time * 16) * 3 - opts.vxTilt * 7;
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(-7 + scarfWave * 0.3, 6, 8, 9);
  ctx.fillStyle = '#D9AE34';
  ctx.fillRect(-9 + scarfWave * 0.7, 13, 7, 8);
  ctx.fillStyle = '#FEF8CF';
  ctx.fillRect(-6 + scarfWave * 0.4, 8, 4, 5);

  ctx.fillStyle = '#4E9467';
  ctx.fillRect(-9, -3, 18, 11);
  ctx.fillStyle = '#2E6744';
  ctx.fillRect(-7, 2, 14, 6);
  ctx.fillStyle = '#2A2321';
  ctx.fillRect(-8, -10, 16, 8);
  ctx.fillStyle = '#3A7D54';
  ctx.fillRect(-9, -15, 18, 9);
  ctx.fillStyle = '#2E6744';
  ctx.fillRect(-7, -18, 14, 4);
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(-3, -13, 6, 4);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2;
  ctx.strokeRect(-9, -15, 18, 16);

  const kBob = Math.round(Math.sin(opts.time * 9) * 3);
  const kx = 21;
  const ky = -8 + kBob;
  ctx.fillStyle = '#3A7D54';
  ctx.fillRect(kx - 4, ky - 8, 5, 5);
  ctx.fillStyle = '#7AC48E';
  ctx.fillRect(kx + 1, ky - 10, 5, 6);
  if (opts.weapon === 'homing') {
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(kx + 1, ky + 1, 11, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(kx - 5, ky - 4, 12, 11);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 1.8;
  ctx.strokeRect(kx - 5, ky - 4, 12, 11);
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(kx - 2, ky - 1, 2, 3);
  ctx.fillRect(kx + 2, ky - 1, 2, 3);

  // Precision Bullet-Hell Core Hitbox (4.2px)
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(0, 2, PLAYER_HITBOX_R, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = opts.focusing ? '#F4D35E' : '#4ADE80';
  ctx.lineWidth = opts.focusing ? 2.5 : 1.6;
  ctx.stroke();

  if (opts.focusing) {
    ctx.strokeStyle = 'rgba(244, 211, 94, 0.72)';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(0, 2, GRAZE_R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.restore();
}

/** Draw visually distinct 8-bit enemy bullets by kind (orb, shard, sludge, toxic, cluster). */
function drawEnemyBullet(ctx: CanvasRenderingContext2D, b: EnemyBullet, time: number) {
  if (b.kind === 'cluster') {
    const pulse = 1 + Math.sin(time * 26) * 0.16;
    const r = b.radius * pulse;
    // Warning halo before detonation
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.75)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(b.x, b.y, r + 5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#1E3124';
    ctx.beginPath();
    ctx.arc(b.x, b.y, r + 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 4 pixel spikes
    ctx.fillStyle = '#F4D35E';
    ctx.fillRect(Math.round(b.x - 2), Math.round(b.y - r - 4), 4, r * 2 + 8);
    ctx.fillRect(Math.round(b.x - r - 4), Math.round(b.y - 2), r * 2 + 8, 4);

    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(b.x, b.y, r * 0.45, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  if (b.kind === 'shard') {
    const ang = Math.atan2(b.vy, b.vx);
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(ang);
    ctx.fillStyle = '#1E3124';
    ctx.beginPath();
    ctx.moveTo(b.radius + 5, 0);
    ctx.lineTo(0, b.radius + 1.5);
    ctx.lineTo(-b.radius - 3, 0);
    ctx.lineTo(0, -b.radius - 1.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = b.color;
    ctx.beginPath();
    ctx.moveTo(b.radius + 3, 0);
    ctx.lineTo(0, b.radius);
    ctx.lineTo(-b.radius - 1, 0);
    ctx.lineTo(0, -b.radius);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = b.coreColor;
    ctx.fillRect(-2, -1.5, 5, 3);
    ctx.restore();
    return;
  }

  // Crisp dark rim + vivid body + bright core
  ctx.fillStyle = '#1E3124';
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.radius + 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = b.color;
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.radius + 0.9, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = b.coreColor;
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.radius * 0.5, 0, Math.PI * 2);
  ctx.fill();
}

function BossPreviewCanvas() {
  const ref = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const start = performance.now();

    const loop = (ts: number) => {
      const time = (ts - start) / 1000;
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, 280, 190);

      ctx.fillStyle = '#2B535A';
      ctx.fillRect(0, 0, 280, 190);
      ctx.fillStyle = '#36656C';
      ctx.fillRect(0, 110, 280, 80);

      const cShift = (time * 24) % 160;
      ctx.fillStyle = 'rgba(232, 245, 233, 0.25)';
      ctx.fillRect(Math.round(cShift - 40), 28, 70, 14);
      ctx.fillRect(Math.round(240 - cShift), 144, 80, 14);

      drawTrashMonster(ctx, 140, 102, {
        phase: 3,
        desperation: false,
        time,
        hitFlash: 0,
        hpRatio: 0.35,
        dying: false,
        playerX: 140 + Math.sin(time * 2) * 90,
        playerY: 185,
      });

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={ref}
      width={280}
      height={190}
      className="w-full h-auto block pixelated border-b-[2.5px] border-[#1E3124]"
    />
  );
}

export function TrashBossGame({
  progress,
  t,
  initialMode = 'story',
  onCompleteRun,
  onSaveEndlessRecord,
  onOpenVolunteer,
  onOpenGuide,
}: TrashBossGameProps) {
  const [screen, setScreen] = useState<BossScreen>('BRIEFING');
  const [muted, setMuted] = useState(false);
  const [activeMode, setActiveMode] = useState<BossGameMode>(initialMode);
  const [hud, setHud] = useState<BossHud>({
    mode: initialMode,
    wave: 1,
    waveTitle: 'SMOGZILLA · P1',
    bossHp: STORY_BOSS_MAX_HP,
    bossMaxHp: STORY_BOSS_MAX_HP,
    bossPhase: 1,
    desperation: false,
    hearts: 3,
    maxHearts: 5,
    bombs: 2,
    novaCharge: 0,
    grazes: 0,
    score: 0,
    multiplier: 1,
    activeWeapon: 'base',
    weaponLeft: 0,
    hasShield: false,
    slowmoLeft: 0,
    bannerText: '',
  });
  const [victoryStats, setVictoryStats] = useState<BossBattleStats | null>(null);
  const [endlessSummary, setEndlessSummary] = useState<EndlessEndSummary | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const progressRef = useRef(progress);
  progressRef.current = progress;
  const tRef = useRef(t);
  tRef.current = t;
  const bt = t.boss;
  const autoLaunchedRef = useRef(false);

  const keysRef = useRef<Set<string>>(new Set());
  const touchDragRef = useRef<{
    active: boolean;
    pointerId: number | null;
    lastX: number;
    lastY: number;
  }>({ active: false, pointerId: null, lastX: 0, lastY: 0 });
  const touchFocusRef = useRef(false);

  const engineRef = useRef({
    mode: 'story' as BossGameMode,
    wave: 1,
    waveBreather: 0,
    running: false,
    dyingBoss: false,
    dyingTimer: 0,
    time: 0,
    elapsed: 0,
    px: ARENA_W / 2,
    py: ARENA_H - 64,
    vxTilt: 0,
    hearts: 3,
    maxHearts: 5,
    bombs: 2,
    novaCharge: 0,
    grazes: 0,
    score: 0,
    multiplier: 1.0,
    maxMultiplier: 1.0,
    powerupsGrabbed: 0,
    bombsUsed: 0,
    invulnTimer: 0,
    shakeTimer: 0,
    fireCooldown: 0,
    weapon: 'base' as 'base' | 'spread' | 'homing' | 'laser',
    weaponTimer: 0,
    hasShield: false,
    slowmoTimer: 0,
    bannerText: '',
    bannerTimer: 0,

    // Boss state
    bossX: ARENA_W / 2,
    bossY: 94,
    bossHp: STORY_BOSS_MAX_HP,
    bossMaxHp: STORY_BOSS_MAX_HP,
    bossPhase: 1 as 1 | 2 | 3,
    desperation: false,
    bossHitFlash: 0,
    bossAttackPulse: 0,
    attackTimer: 0.7,
    spiralAngle: 0,
    spiralAngleB: 0,
    spiralTick: 0,
    patternIdx: 0,
    powerupTimer: 6.0,

    playerBullets: [] as PlayerBullet[],
    enemyBullets: [] as EnemyBullet[],
    beams: [] as WarningBeam[],
    powerups: [] as PowerupDrop[],
    particles: [] as Particle[],
    waves: [] as NovaWave[],
    lastHudSync: 0,
  });

  useEffect(() => {
    return () => {
      funkMusic.stop();
    };
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    funkMusic.setMuted(next);
  };

  const spawnParticles = (
    x: number,
    y: number,
    color: string,
    count: number,
    text?: string
  ) => {
    const eng = engineRef.current;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const spd = 40 + Math.random() * 140;
      eng.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.4 + Math.random() * 0.35,
        maxLife: 0.75,
        size: 3 + Math.floor(Math.random() * 4),
        color,
      });
    }
    if (text) {
      eng.particles.push({
        x,
        y: y - 10,
        vx: 0,
        vy: -36,
        life: 1.0,
        maxLife: 1.0,
        size: 12,
        color,
        text,
      });
    }
  };

  const triggerEcoNovaBomb = useCallback(() => {
    const eng = engineRef.current;
    if (!eng.running || eng.dyingBoss || eng.bombs <= 0) return;

    eng.bombs -= 1;
    eng.bombsUsed += 1;
    eng.invulnTimer = Math.max(eng.invulnTimer, 2.2);
    eng.shakeTimer = 0.45;
    eng.bannerText = tRef.current.boss.bannerEcoNova;
    eng.bannerTimer = 1.3;
    soundFx.ecoNovaBomb(mutedRef.current);

    eng.waves.push({
      x: eng.px,
      y: eng.py,
      radius: 16,
      maxRadius: 680,
      alpha: 1,
    });

    const cleared = eng.enemyBullets.length;
    eng.enemyBullets.forEach((b, idx) => {
      if (idx % Math.max(1, Math.floor(cleared / 18)) === 0) {
        eng.playerBullets.push({
          x: b.x,
          y: b.y,
          vx: (Math.random() - 0.5) * 140,
          vy: -220,
          damage: 9,
          color: '#F4D35E',
          radius: 5,
          homing: true,
        });
      }
      if (idx % 3 === 0) {
        spawnParticles(b.x, b.y, '#7AC48E', 2);
      }
    });
    eng.enemyBullets = [];
    eng.beams = [];
    eng.bossHp = Math.max(1, eng.bossHp - 48);
    eng.bossHitFlash = 0.25;
    eng.score += Math.round((cleared * 35 + 500) * eng.multiplier);
  }, []);

  const startBattle = useCallback((mode: BossGameMode) => {
    const eng = engineRef.current;
    const bossT = tRef.current.boss;
    const isEndless = mode === 'endless';
    const w1 = getEndlessWaveInfo(1, bossT);
    const startMaxHp = isEndless ? w1.hp : STORY_BOSS_MAX_HP;

    eng.mode = mode;
    eng.wave = 1;
    eng.waveBreather = 0;
    eng.running = true;
    eng.dyingBoss = false;
    eng.dyingTimer = 0;
    eng.time = 0;
    eng.elapsed = 0;
    eng.px = ARENA_W / 2;
    eng.py = ARENA_H - 64;
    eng.vxTilt = 0;
    eng.hearts = isEndless ? 4 : 3;
    eng.maxHearts = 5;
    eng.bombs = 2;
    eng.novaCharge = 0;
    eng.grazes = 0;
    eng.score = 0;
    eng.multiplier = 1.0;
    eng.maxMultiplier = 1.0;
    eng.powerupsGrabbed = 0;
    eng.bombsUsed = 0;
    eng.invulnTimer = 1.25;
    eng.shakeTimer = 0.25;
    eng.fireCooldown = 0;
    eng.weapon = 'base';
    eng.weaponTimer = 0;
    eng.hasShield = false;
    eng.slowmoTimer = 0;
    eng.bannerText = isEndless ? w1.title : bossT.bannerPhase1;
    eng.bannerTimer = 2.1;

    eng.bossX = ARENA_W / 2;
    eng.bossY = 94;
    eng.bossHp = startMaxHp;
    eng.bossMaxHp = startMaxHp;
    eng.bossPhase = 1;
    eng.desperation = false;
    eng.bossHitFlash = 0;
    eng.bossAttackPulse = 0;
    eng.attackTimer = 0.72;
    eng.spiralAngle = 0;
    eng.spiralAngleB = 0;
    eng.spiralTick = 0;
    eng.patternIdx = 0;
    eng.powerupTimer = 5.5;

    eng.playerBullets = [];
    eng.enemyBullets = [];
    eng.beams = [];
    eng.powerups = [];
    eng.particles = [];
    eng.waves = [];
    eng.lastHudSync = 0;

    setActiveMode(mode);
    setVictoryStats(null);
    setEndlessSummary(null);
    setHud({
      mode,
      wave: 1,
      waveTitle: isEndless ? w1.shortTitle : 'SMOGZILLA · P1',
      bossHp: startMaxHp,
      bossMaxHp: startMaxHp,
      bossPhase: 1,
      desperation: false,
      hearts: isEndless ? 4 : 3,
      maxHearts: 5,
      bombs: 2,
      novaCharge: 0,
      grazes: 0,
      score: 0,
      multiplier: 1.0,
      activeWeapon: 'base',
      weaponLeft: 0,
      hasShield: false,
      slowmoLeft: 0,
      bannerText: eng.bannerText,
    });
    setScreen('FIGHTING');
    funkMusic.start('boss', mutedRef.current);
  }, []);

  // Auto-launch Endless Mode if user specifically clicked "Endless Mode" from the Game Hub
  useEffect(() => {
    if (
      initialMode === 'endless' &&
      progress.completedGames.boss &&
      !autoLaunchedRef.current
    ) {
      autoLaunchedRef.current = true;
      startBattle('endless');
    }
  }, [initialMode, progress.completedGames.boss, startBattle]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (screen !== 'FIGHTING') return;
      if (
        ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)
      ) {
        e.preventDefault();
      }
      keysRef.current.add(e.code);
      if ((e.code === 'Space' || e.code === 'KeyX') && !e.repeat) {
        triggerEcoNovaBomb();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [screen, triggerEcoNovaBomb]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (screen !== 'FIGHTING') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * ARENA_W;
    const y = ((e.clientY - rect.top) / rect.height) * ARENA_H;
    touchDragRef.current = {
      active: true,
      pointerId: e.pointerId,
      lastX: x,
      lastY: y,
    };
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const td = touchDragRef.current;
    if (!td.active || td.pointerId !== e.pointerId || screen !== 'FIGHTING') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * ARENA_W;
    const y = ((e.clientY - rect.top) / rect.height) * ARENA_H;
    const dx = x - td.lastX;
    const dy = y - td.lastY;
    td.lastX = x;
    td.lastY = y;

    const eng = engineRef.current;
    const damp = touchFocusRef.current ? 0.5 : 1.05;
    eng.px = clamp(eng.px + dx * damp, 24, ARENA_W - 24);
    eng.py = clamp(eng.py + dy * damp, 150, ARENA_H - 24);
    eng.vxTilt = clamp(dx * 0.14, -1, 1);
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (touchDragRef.current.pointerId === e.pointerId) {
      touchDragRef.current.active = false;
      touchDragRef.current.pointerId = null;
    }
  };

  // ==================== MAIN 60FPS HARDCORE BULLET-HELL & ENDLESS ENGINE ====================
  useEffect(() => {
    if (screen !== 'FIGHTING') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const spawnPowerup = (x: number, y: number, forced?: PowerupKind) => {
      const eng = engineRef.current;
      const bag: PowerupKind[] =
        eng.hearts <= 2
          ? ['heal', 'heal', 'shield', 'spread', 'homing', 'laser', 'slowmo', 'bomb']
          : ['spread', 'homing', 'laser', 'shield', 'slowmo', 'bomb'];
      const kind = forced ?? bag[Math.floor(Math.random() * bag.length)];
      eng.powerups.push({
        x: clamp(x, 70, ARENA_W - 70),
        y: clamp(y, 85, 175),
        vy: 64,
        kind,
        phase: Math.random() * 6,
      });
    };

    const emitRing = (
      ox: number,
      oy: number,
      count: number,
      speed: number,
      angleOffset: number,
      color: string,
      coreColor: string,
      radius = 5.2,
      kind: EnemyBullet['kind'] = 'orb',
      turnRate = 0
    ) => {
      const eng = engineRef.current;
      for (let i = 0; i < count; i++) {
        const ang = angleOffset + (Math.PI * 2 * i) / count;
        eng.enemyBullets.push({
          x: ox,
          y: oy,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          radius,
          color,
          coreColor,
          grazed: false,
          kind,
          turnRate,
        });
      }
    };

    const emitAimedSpread = (
      ox: number,
      oy: number,
      ways: number,
      spreadRad: number,
      speed: number,
      color: string,
      coreColor: string,
      kind: EnemyBullet['kind'] = 'sludge'
    ) => {
      const eng = engineRef.current;
      const base = Math.atan2(eng.py - oy, eng.px - ox);
      for (let i = 0; i < ways; i++) {
        const offset = ways === 1 ? 0 : (i / (ways - 1) - 0.5) * spreadRad;
        const ang = base + offset;
        eng.enemyBullets.push({
          x: ox,
          y: oy,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          radius: 5.5,
          color,
          coreColor,
          grazed: false,
          kind,
        });
      }
    };

    const emitClusterBomb = (
      ox: number,
      oy: number,
      targetX: number,
      targetY: number,
      speed: number,
      splitCount: number,
      color: string
    ) => {
      const eng = engineRef.current;
      const ang = Math.atan2(targetY - oy, targetX - ox);
      eng.enemyBullets.push({
        x: ox,
        y: oy,
        vx: Math.cos(ang) * speed,
        vy: Math.sin(ang) * speed,
        radius: 8.5,
        color,
        coreColor: '#FFFFFF',
        grazed: false,
        kind: 'cluster',
        splitTimer: 0.95 + Math.random() * 0.25,
        splitCount,
      });
    };

    const step = (ts: number) => {
      const dt = Math.min(0.045, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      const eng = engineRef.current;
      eng.time += dt;
      if (!eng.dyingBoss) eng.elapsed += dt;

      if (eng.invulnTimer > 0) eng.invulnTimer = Math.max(0, eng.invulnTimer - dt);
      if (eng.shakeTimer > 0) eng.shakeTimer = Math.max(0, eng.shakeTimer - dt);
      if (eng.bossHitFlash > 0) eng.bossHitFlash = Math.max(0, eng.bossHitFlash - dt);
      if (eng.bossAttackPulse > 0) eng.bossAttackPulse = Math.max(0, eng.bossAttackPulse - dt * 3.5);
      if (eng.bannerTimer > 0) {
        eng.bannerTimer = Math.max(0, eng.bannerTimer - dt);
        if (eng.bannerTimer === 0) eng.bannerText = '';
      }
      if (eng.weaponTimer > 0) {
        eng.weaponTimer = Math.max(0, eng.weaponTimer - dt);
        if (eng.weaponTimer === 0) eng.weapon = 'base';
      }
      if (eng.slowmoTimer > 0) eng.slowmoTimer = Math.max(0, eng.slowmoTimer - dt);

      const bulletTimeScale = eng.slowmoTimer > 0 ? 0.42 : 1.0;

      // 1. Player Movement + Smooth Banking
      const keys = keysRef.current;
      const focusing =
        keys.has('ShiftLeft') || keys.has('ShiftRight') || touchFocusRef.current;
      const moveSpd = focusing ? 142 : 280;
      let mx = 0;
      let my = 0;
      if (keys.has('ArrowLeft') || keys.has('KeyA')) mx -= 1;
      if (keys.has('ArrowRight') || keys.has('KeyD')) mx += 1;
      if (keys.has('ArrowUp') || keys.has('KeyW')) my -= 1;
      if (keys.has('ArrowDown') || keys.has('KeyS')) my += 1;
      if (mx !== 0 && my !== 0) {
        mx *= 0.7071;
        my *= 0.7071;
      }
      eng.px = clamp(eng.px + mx * moveSpd * dt, 24, ARENA_W - 24);
      eng.py = clamp(eng.py + my * moveSpd * dt, 150, ARENA_H - 24);

      if (!touchDragRef.current.active) {
        eng.vxTilt += (mx - eng.vxTilt) * Math.min(1, dt * 12);
      } else {
        eng.vxTilt *= Math.pow(0.05, dt);
      }

      if (!eng.dyingBoss && Math.random() < 0.28) {
        eng.particles.push({
          x: eng.px + (Math.random() - 0.5) * 14,
          y: eng.py + 18,
          vx: (Math.random() - 0.5) * 20,
          vy: 75 + Math.random() * 35,
          life: 0.24,
          maxLife: 0.24,
          size: 3,
          color: Math.random() < 0.5 ? '#7AC48E' : '#F4D35E',
        });
      }

      // 2. Auto-Fire Eco Blaster
      if (!eng.dyingBoss && eng.waveBreather <= 0) {
        eng.fireCooldown -= dt;
        if (eng.fireCooldown <= 0) {
          if (eng.weapon === 'spread') {
            eng.fireCooldown = 0.13;
            [-0.36, -0.18, 0, 0.18, 0.36].forEach((ang) => {
              eng.playerBullets.push({
                x: eng.px,
                y: eng.py - 14,
                vx: Math.sin(ang) * 530,
                vy: -Math.cos(ang) * 530,
                damage: 5.5,
                color: '#38BDF8',
                radius: 4.5,
              });
            });
          } else if (eng.weapon === 'homing') {
            eng.fireCooldown = 0.145;
            eng.playerBullets.push(
              {
                x: eng.px - 10,
                y: eng.py - 12,
                vx: -95,
                vy: -360,
                damage: 7.5,
                color: '#F4D35E',
                radius: 5,
                homing: true,
              },
              {
                x: eng.px + 20,
                y: eng.py - 12,
                vx: 95,
                vy: -360,
                damage: 7.5,
                color: '#F4D35E',
                radius: 5,
                homing: true,
              },
              {
                x: eng.px,
                y: eng.py - 16,
                vx: 0,
                vy: -560,
                damage: 6.5,
                color: '#7AC48E',
                radius: 4.5,
              }
            );
          } else if (eng.weapon === 'laser') {
            eng.fireCooldown = 0.065;
            eng.playerBullets.push({
              x: eng.px,
              y: eng.py - 18,
              vx: 0,
              vy: -780,
              damage: 7.5,
              color: '#4ADE80',
              radius: 7,
              pierce: true,
            });
          } else {
            eng.fireCooldown = 0.125;
            eng.playerBullets.push(
              {
                x: eng.px - 9,
                y: eng.py - 12,
                vx: 0,
                vy: -560,
                damage: 5.2,
                color: '#86EFAC',
                radius: 4,
              },
              {
                x: eng.px + 9,
                y: eng.py - 12,
                vx: 0,
                vy: -560,
                damage: 5.2,
                color: '#86EFAC',
                radius: 4,
              }
            );
          }
          soundFx.ecoBlast(mutedRef.current);
        }
      }

      // 3. Boss AI — Story Mode (Hardcore 3-Phase + Desperation) OR Endless Waves
      const curBossT = tRef.current.boss;
      if (eng.waveBreather > 0) {
        eng.waveBreather = Math.max(0, eng.waveBreather - dt);
        eng.bossX += (ARENA_W / 2 - eng.bossX) * Math.min(1, dt * 4);
        eng.bossY = 92 + Math.sin(eng.time * 2) * 8;
        if (eng.waveBreather === 0) {
          const wInfo = getEndlessWaveInfo(eng.wave, curBossT);
          eng.bossMaxHp = wInfo.hp;
          eng.bossHp = wInfo.hp;
          eng.bossPhase = wInfo.phase;
          eng.desperation = wInfo.isApex;
          eng.bannerText = wInfo.title;
          eng.bannerTimer = 2.0;
          eng.attackTimer = 0.65;
          soundFx.bossPhaseShift(mutedRef.current);
        }
      } else if (!eng.dyingBoss) {
        const isEndless = eng.mode === 'endless';
        const wInfo = isEndless ? getEndlessWaveInfo(eng.wave, curBossT) : null;
        const spdMult = wInfo ? wInfo.speedMult : 1.0;
        const denseAdd = wInfo ? wInfo.densityBonus : 0;
        const cadScale = wInfo ? wInfo.cadenceScale : 1.0;

        const moveFreq = eng.desperation
          ? 1.5
          : eng.bossPhase === 3
            ? 1.24
            : eng.bossPhase === 2
              ? 0.94
              : 0.72;
        const moveAmp = eng.desperation ? 186 : eng.bossPhase === 3 ? 174 : 154;
        eng.bossX = ARENA_W / 2 + Math.sin(eng.time * moveFreq) * moveAmp;
        eng.bossY = 90 + Math.sin(eng.time * 1.65) * 14;

        eng.powerupTimer -= dt;
        if (eng.powerupTimer <= 0) {
          eng.powerupTimer = eng.bossPhase === 3 ? 6.4 : 7.4;
          spawnPowerup(110 + Math.random() * (ARENA_W - 220), 96);
        }

        const hpRatio = eng.bossHp / eng.bossMaxHp;

        // Story Mode Phase Escalation (Hardcore!)
        if (!isEndless) {
          if (eng.bossPhase === 1 && hpRatio <= 0.66) {
            eng.bossPhase = 2;
            eng.enemyBullets = [];
            eng.shakeTimer = 0.6;
            eng.bannerText = curBossT.bannerPhase2;
            eng.bannerTimer = 2.4;
            soundFx.bossPhaseShift(mutedRef.current);
            spawnParticles(eng.bossX, eng.bossY, '#F97316', 26, curBossT.toastArmorCracked);
            spawnPowerup(eng.bossX, eng.bossY + 30, 'spread');
          } else if (eng.bossPhase === 2 && hpRatio <= 0.33) {
            eng.bossPhase = 3;
            eng.enemyBullets = [];
            eng.beams = [];
            eng.shakeTimer = 0.8;
            eng.bannerText = curBossT.bannerPhase3;
            eng.bannerTimer = 2.5;
            soundFx.bossPhaseShift(mutedRef.current);
            spawnParticles(eng.bossX, eng.bossY, '#EF4444', 34, curBossT.toastMeltdown);
            spawnPowerup(eng.bossX - 44, eng.bossY + 30, 'shield');
            spawnPowerup(eng.bossX + 44, eng.bossY + 30, 'laser');
          } else if (eng.bossPhase === 3 && !eng.desperation && hpRatio <= 0.15) {
            eng.desperation = true;
            eng.enemyBullets = [];
            eng.beams = [];
            eng.shakeTimer = 0.9;
            eng.bannerText = curBossT.bannerDesperation;
            eng.bannerTimer = 2.6;
            soundFx.bossPhaseShift(mutedRef.current);
            spawnParticles(eng.bossX, eng.bossY, '#FF2A5F', 40, curBossT.toastOverdrive);
            spawnPowerup(eng.bossX, eng.bossY + 28, eng.hearts <= 2 ? 'heal' : 'slowmo');
          }
        } else if (!eng.desperation && hpRatio <= 0.3 && eng.wave >= 2) {
          // Endless mid-wave rage trigger!
          eng.desperation = true;
          eng.bannerText = `${curBossT.waveWord} ${eng.wave} · ${curBossT.enragedWord}`;
          eng.bannerTimer = 1.6;
          soundFx.bossPhaseShift(mutedRef.current);
        }

        // Continuous Spiral Danmaku (Phase 2: Oscillating 5-Arm; Phase 3 / Desperation: Counter-Rotating Double Helix!)
        if (eng.bossPhase >= 2 || (isEndless && eng.wave >= 2)) {
          eng.spiralTick += dt * bulletTimeScale;
          const baseCadence = eng.desperation ? 0.125 : eng.bossPhase === 3 ? 0.148 : 0.195;
          if (eng.spiralTick >= baseCadence * cadScale) {
            eng.spiralTick = 0;

            if (eng.bossPhase === 2 && !eng.desperation) {
              // Oscillating wave spiral that shifts direction so player must actively weave!
              const swing = Math.sin(eng.time * 0.9) >= 0 ? 1 : -1;
              eng.spiralAngle += 0.29 * swing;
              const arms = 5 + Math.floor(denseAdd / 4);
              const spd = 165 * spdMult;
              for (let a = 0; a < arms; a++) {
                const ang = eng.spiralAngle + (Math.PI * 2 * a) / arms;
                eng.enemyBullets.push({
                  x: eng.bossX,
                  y: eng.bossY + 14,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd,
                  radius: 5,
                  color: '#F97316',
                  coreColor: '#FEF08A',
                  grazed: false,
                  kind: 'orb',
                });
              }
            } else {
              // Double-Helix Counter-Rotating Spirals (Phase 3 & Desperation!)
              eng.spiralAngle += eng.desperation ? 0.36 : 0.31;
              eng.spiralAngleB -= eng.desperation ? 0.27 : 0.23;
              const armsA = eng.desperation ? 5 : 4;
              const armsB = eng.desperation ? 4 : 3;
              const spdA = (eng.desperation ? 192 : 178) * spdMult;
              const spdB = (eng.desperation ? 154 : 142) * spdMult;

              for (let a = 0; a < armsA; a++) {
                const ang = eng.spiralAngle + (Math.PI * 2 * a) / armsA;
                eng.enemyBullets.push({
                  x: eng.bossX,
                  y: eng.bossY + 14,
                  vx: Math.cos(ang) * spdA,
                  vy: Math.sin(ang) * spdA,
                  radius: 5,
                  color: '#F43F5E',
                  coreColor: '#FFE4E6',
                  grazed: false,
                  kind: 'shard',
                });
              }
              for (let b = 0; b < armsB; b++) {
                const ang = eng.spiralAngleB + (Math.PI * 2 * b) / armsB;
                eng.enemyBullets.push({
                  x: eng.bossX,
                  y: eng.bossY + 14,
                  vx: Math.cos(ang) * spdB,
                  vy: Math.sin(ang) * spdB,
                  radius: 4.8,
                  color: '#FACC15',
                  coreColor: '#FFFFFF',
                  grazed: false,
                  kind: 'orb',
                });
              }
            }
          }
        }

        // Major Burst Patterns (Substantially Tougher & More Varied!)
        eng.attackTimer -= dt * bulletTimeScale;
        if (eng.attackTimer <= 0) {
          eng.patternIdx += 1;
          eng.bossAttackPulse = 1;

          if (eng.bossPhase === 1) {
            const p = eng.patternIdx % 4;
            if (p === 0) {
              // Twin staggered rings!
              emitRing(
                eng.bossX,
                eng.bossY + 20,
                18 + denseAdd,
                168 * spdMult,
                eng.time * 1.2,
                '#84CC16',
                '#ECFCCB',
                5.2,
                'orb'
              );
              emitRing(
                eng.bossX,
                eng.bossY + 20,
                12 + Math.floor(denseAdd / 2),
                124 * spdMult,
                -eng.time * 1.2 + 0.2,
                '#A3E635',
                '#FFFFFF',
                4.8,
                'shard'
              );
              eng.attackTimer = 0.92 * cadScale;
            } else if (p === 1) {
              // 7-way aimed sludge burst from right cannon + 3-way offset from left claw
              emitAimedSpread(
                eng.bossX + 76,
                eng.bossY + 34,
                7,
                0.92,
                215 * spdMult,
                '#F4D35E',
                '#FFFBEB',
                'sludge'
              );
              emitAimedSpread(
                eng.bossX - 76,
                eng.bossY + 34,
                3,
                0.42,
                182 * spdMult,
                '#38BDF8',
                '#E0F2FE',
                'shard'
              );
              eng.attackTimer = 0.82 * cadScale;
            } else if (p === 2) {
              // Cluster Trash Bomb that detonates mid-arena into 8-shard star!
              emitClusterBomb(
                eng.bossX,
                eng.bossY + 24,
                eng.px,
                Math.min(eng.py - 30, ARENA_H * 0.56),
                170 * spdMult,
                8 + Math.floor(denseAdd / 3),
                '#F97316'
              );
              emitAimedSpread(
                eng.bossX + 76,
                eng.bossY + 34,
                5,
                0.7,
                195 * spdMult,
                '#A855F7',
                '#F3E8FF',
                'toxic'
              );
              eng.attackTimer = 0.95 * cadScale;
            } else {
              // Cross-wind acid rain!
              const wind = Math.sin(eng.time * 2) * 58;
              const cols = 11 + Math.floor(denseAdd / 2);
              for (let i = 0; i < cols; i++) {
                eng.enemyBullets.push({
                  x: 24 + (i * (ARENA_W - 48)) / (cols - 1) + (Math.random() - 0.5) * 18,
                  y: 16,
                  vx: wind + (Math.random() - 0.5) * 26,
                  vy: (172 + Math.random() * 58) * spdMult,
                  radius: 5.2,
                  color: '#A855F7',
                  coreColor: '#F3E8FF',
                  grazed: false,
                  kind: 'toxic',
                });
              }
              eng.attackTimer = 0.96 * cadScale;
            }
          } else if (eng.bossPhase === 2) {
            const p = eng.patternIdx % 4;
            if (p === 0) {
              // Twin sweeping furnace beams pinning left & right of player!
              eng.beams.push(
                {
                  x: clamp(eng.px, 54, ARENA_W - 54),
                  width: 44,
                  timer: 0.78,
                  fireDuration: 0.62,
                },
                {
                  x: clamp(ARENA_W - eng.px, 54, ARENA_W - 54),
                  width: 38,
                  timer: 0.92,
                  fireDuration: 0.55,
                }
              );
              eng.attackTimer = 1.05 * cadScale;
            } else if (p === 1) {
              // Orbiting B3 Drone 4-way crossfire + aimed center fan!
              for (let side = 0; side < 2; side++) {
                const ang = eng.time * 1.7 + side * Math.PI;
                const ox = eng.bossX + Math.cos(ang) * 104;
                const oy = eng.bossY + Math.sin(ang) * 26 + 22;
                emitAimedSpread(ox, oy, 4, 0.58, 220 * spdMult, '#FB923C', '#FFF7ED', 'shard');
              }
              eng.attackTimer = 0.88 * cadScale;
            } else if (p === 2) {
              // Curving Smog Petal Blossom (counter-curving dual flowers!)
              const petals = 14 + Math.floor(denseAdd / 2);
              emitRing(
                eng.bossX,
                eng.bossY + 18,
                petals,
                182 * spdMult,
                eng.time,
                '#F59E0B',
                '#FEF3C7',
                5.2,
                'shard',
                0.78
              );
              emitRing(
                eng.bossX,
                eng.bossY + 18,
                petals,
                162 * spdMult,
                eng.time + 0.25,
                '#EC4899',
                '#FCE7F3',
                5.0,
                'orb',
                -0.78
              );
              eng.attackTimer = 1.02 * cadScale;
            } else {
              // Dual Cluster Trash Bombs!
              emitClusterBomb(
                eng.bossX - 60,
                eng.bossY + 22,
                clamp(eng.px - 90, 90, ARENA_W - 90),
                ARENA_H * 0.52,
                178 * spdMult,
                9,
                '#EA580C'
              );
              emitClusterBomb(
                eng.bossX + 60,
                eng.bossY + 22,
                clamp(eng.px + 90, 90, ARENA_W - 90),
                ARENA_H * 0.52,
                178 * spdMult,
                9,
                '#D946EF'
              );
              eng.attackTimer = 1.0 * cadScale;
            }
          } else {
            // PHASE 3 & DESPERATION OVERDRIVE!
            const p = eng.patternIdx % 4;
            if (p === 0) {
              // Triple-lane inferno beams leaving crisp narrow weaving corridors!
              const offset = eng.desperation ? 88 : 104;
              eng.beams.push(
                {
                  x: clamp(eng.px - offset, 46, ARENA_W - 46),
                  width: 36,
                  timer: 0.78,
                  fireDuration: 0.62,
                },
                {
                  x: clamp(eng.px, 46, ARENA_W - 46),
                  width: 32,
                  timer: 1.05,
                  fireDuration: 0.52,
                },
                {
                  x: clamp(eng.px + offset, 46, ARENA_W - 46),
                  width: 36,
                  timer: 0.78,
                  fireDuration: 0.62,
                }
              );
              eng.attackTimer = (eng.desperation ? 1.02 : 1.18) * cadScale;
            } else if (p === 1) {
              // Dense Crimson Lotus + High-Speed 7-Way Aimed Barrage
              emitRing(
                eng.bossX,
                eng.bossY + 18,
                (eng.desperation ? 24 : 20) + denseAdd,
                182 * spdMult,
                eng.time * 1.5,
                '#EC4899',
                '#FCE7F3',
                5.0,
                'shard',
                eng.desperation ? 0.55 : 0
              );
              emitAimedSpread(
                eng.bossX + 74,
                eng.bossY + 34,
                7,
                0.78,
                245 * spdMult,
                '#EF4444',
                '#FEE2E2',
                'sludge'
              );
              eng.attackTimer = (eng.desperation ? 0.76 : 0.92) * cadScale;
            } else if (p === 2) {
              // Dual B3 Drone 5-way pincer + Center Cluster Bomb!
              for (let side = 0; side < 2; side++) {
                const ang = eng.time * 2.6 + side * Math.PI;
                const ox = eng.bossX + Math.cos(ang) * 104;
                const oy = eng.bossY + Math.sin(ang) * 26 + 22;
                emitAimedSpread(ox, oy, 5, 0.74, 218 * spdMult, '#F43F5E', '#FFF1F2', 'shard');
              }
              emitClusterBomb(
                eng.bossX,
                eng.bossY + 26,
                eng.px,
                ARENA_H * 0.52,
                188 * spdMult,
                eng.desperation ? 12 : 10,
                '#E11D48'
              );
              eng.attackTimer = (eng.desperation ? 0.82 : 0.96) * cadScale;
            } else {
              // Curving Vortex Wave + Side Slashes!
              const petals = (eng.desperation ? 18 : 14) + Math.floor(denseAdd / 2);
              emitRing(
                eng.bossX,
                eng.bossY + 16,
                petals,
                190 * spdMult,
                eng.time * 1.8,
                '#FF2A5F',
                '#FEF08A',
                5.0,
                'shard',
                0.92
              );
              emitRing(
                eng.bossX,
                eng.bossY + 16,
                petals,
                164 * spdMult,
                -eng.time * 1.8,
                '#FACC15',
                '#FFFFFF',
                4.8,
                'orb',
                -0.92
              );
              eng.attackTimer = (eng.desperation ? 0.82 : 0.98) * cadScale;
            }
          }
        }
      } else {
        // Story Mode Victory Purification Sequence
        eng.dyingTimer += dt;
        if (Math.random() < 0.45) {
          spawnParticles(
            eng.bossX + (Math.random() - 0.5) * 140,
            eng.bossY + (Math.random() - 0.5) * 75,
            Math.random() < 0.5 ? '#F4D35E' : '#7AC48E',
            6
          );
        }
        if (eng.dyingTimer >= 2.6) {
          eng.running = false;
          const finalScore =
            eng.score + eng.hearts * 1200 + eng.bombs * 600 + eng.grazes * 50;
          const stats: BossBattleStats = {
            elapsedSec: eng.elapsed,
            grazes: eng.grazes,
            bombsUsed: eng.bombsUsed,
            powerupsGrabbed: eng.powerupsGrabbed,
            heartsLeft: eng.hearts,
            score: finalScore,
          };
          onCompleteRun(5, 'eco_guardian', 'boss');
          setVictoryStats(stats);
          funkMusic.setMode('epilogue');
          setScreen('EPILOGUE');
          return;
        }
      }

      // 4. Update Player Bullets & Boss Hit
      for (let i = eng.playerBullets.length - 1; i >= 0; i--) {
        const b = eng.playerBullets[i];
        if (b.homing && !eng.dyingBoss && eng.waveBreather <= 0) {
          const dx = eng.bossX - b.x;
          const dy = eng.bossY - b.y;
          const dist = Math.hypot(dx, dy) || 1;
          b.vx += ((dx / dist) * 470 - b.vx) * Math.min(1, dt * 7.5);
          b.vy += ((dy / dist) * 470 - b.vy) * Math.min(1, dt * 7.5);
        }
        b.x += b.vx * dt;
        b.y += b.vy * dt;

        if (b.y < -20 || b.x < -20 || b.x > ARENA_W + 20 || b.y > ARENA_H + 20) {
          eng.playerBullets.splice(i, 1);
          continue;
        }

        if (
          !eng.dyingBoss &&
          eng.waveBreather <= 0 &&
          Math.abs(b.x - eng.bossX) < 76 &&
          Math.abs(b.y - eng.bossY) < 44
        ) {
          eng.bossHp = Math.max(0, eng.bossHp - b.damage);
          eng.bossHitFlash = 0.05;
          eng.score += Math.round(b.damage * 4 * eng.multiplier);
          if (Math.random() < 0.22) {
            spawnParticles(b.x, b.y, b.color, 2);
          }
          eng.playerBullets.splice(i, 1);

          if (eng.bossHp <= 0 && !eng.dyingBoss) {
            if (eng.mode === 'endless') {
              // Endless Wave Clear! Seamless escalation!
              const clearedWave = eng.wave;
              const clearedBullets = eng.enemyBullets.length;
              const waveBonus = Math.round((1500 * clearedWave + clearedBullets * 40) * eng.multiplier);
              eng.score += waveBonus;
              eng.multiplier = Math.min(5.0, Number((eng.multiplier + 0.35).toFixed(2)));
              eng.maxMultiplier = Math.max(eng.maxMultiplier, eng.multiplier);

              eng.enemyBullets = [];
              eng.beams = [];
              eng.shakeTimer = 0.85;
              eng.invulnTimer = Math.max(eng.invulnTimer, 2.0);
              eng.bannerText = curBossT.waveClearedBanner(
                clearedWave,
                waveBonus.toLocaleString()
              );
              eng.bannerTimer = 1.75;
              soundFx.bossDefeat(mutedRef.current);

              eng.waves.push({
                x: eng.bossX,
                y: eng.bossY,
                radius: 20,
                maxRadius: 720,
                alpha: 1,
              });
              spawnParticles(
                eng.bossX,
                eng.bossY,
                '#F4D35E',
                28,
                curBossT.waveClearToast(clearedWave)
              );

              // Celebratory 2-powerup supply drop between waves!
              spawnPowerup(
                eng.bossX - 54,
                eng.bossY + 26,
                eng.hearts < eng.maxHearts && eng.hearts <= 3 ? 'heal' : 'shield'
              );
              spawnPowerup(eng.bossX + 54, eng.bossY + 26);

              eng.wave += 1;
              eng.waveBreather = 1.85;
              eng.desperation = false;
              eng.bossHp = 1;
              // Persist live endless milestone immediately
              onSaveEndlessRecord(eng.score, clearedWave);
            } else {
              // Story Boss Defeated -> True Ending!
              eng.dyingBoss = true;
              eng.dyingTimer = 0;
              eng.enemyBullets = [];
              eng.beams = [];
              eng.shakeTimer = 1.6;
              eng.bannerText = curBossT.bannerPurified;
              eng.bannerTimer = 2.6;
              soundFx.bossDefeat(mutedRef.current);
              eng.waves.push({
                x: eng.bossX,
                y: eng.bossY,
                radius: 20,
                maxRadius: 720,
                alpha: 1,
              });
            }
          }
        }
      }

      // 5. Update Powerups
      for (let i = eng.powerups.length - 1; i >= 0; i--) {
        const p = eng.powerups[i];
        p.y += p.vy * dt;
        p.x += Math.sin(eng.time * 4 + p.phase) * 28 * dt;
        if (p.y > ARENA_H + 34) {
          eng.powerups.splice(i, 1);
          continue;
        }
        if (Math.hypot(p.x - eng.px, p.y - eng.py) < 32) {
          const pLoc = curBossT.powerups[p.kind];
          eng.powerupsGrabbed += 1;
          eng.score += Math.round(350 * eng.multiplier);
          soundFx.powerup(mutedRef.current);
          spawnParticles(p.x, p.y, '#F4D35E', 14, pLoc.label);

          if (p.kind === 'spread' || p.kind === 'homing' || p.kind === 'laser') {
            eng.weapon = p.kind;
            eng.weaponTimer = 9.5;
          } else if (p.kind === 'shield') {
            eng.hasShield = true;
          } else if (p.kind === 'slowmo') {
            eng.slowmoTimer = 5.5;
          } else if (p.kind === 'bomb') {
            eng.bombs = Math.min(4, eng.bombs + 1);
          } else if (p.kind === 'heal') {
            eng.hearts = Math.min(eng.maxHearts, eng.hearts + 1);
          }
          eng.powerups.splice(i, 1);
        }
      }

      const hurtPlayer = () => {
        if (eng.invulnTimer > 0 || eng.dyingBoss) return;
        if (eng.hasShield) {
          eng.hasShield = false;
          eng.invulnTimer = 1.3;
          eng.shakeTimer = 0.25;
          soundFx.ecoNovaBomb(mutedRef.current);
          spawnParticles(eng.px, eng.py, '#7AC48E', 18, curBossT.toastShieldBlock);
          eng.enemyBullets = eng.enemyBullets.filter(
            (eb) => Math.hypot(eb.x - eng.px, eb.y - eng.py) > 150
          );
          return;
        }
        eng.hearts = Math.max(0, eng.hearts - 1);
        eng.multiplier = 1.0;
        eng.invulnTimer = 1.45;
        eng.shakeTimer = 0.35;
        soundFx.bonkObstacle(mutedRef.current);
        spawnParticles(eng.px, eng.py, '#FB7185', 14, curBossT.toastHit);
        eng.enemyBullets = eng.enemyBullets.filter(
          (eb) => Math.hypot(eb.x - eng.px, eb.y - eng.py) > 95
        );

        if (eng.hearts <= 0) {
          eng.running = false;
          funkMusic.stop();
          if (eng.mode === 'endless') {
            const wavesCleared = Math.max(0, eng.wave - 1);
            const prevBestScore = progressRef.current.endlessBestScore;
            const prevBestWave = progressRef.current.endlessBestWave;
            onSaveEndlessRecord(eng.score, eng.wave);
            setEndlessSummary({
              waveReached: eng.wave,
              wavesCleared,
              score: eng.score,
              grazes: eng.grazes,
              powerupsGrabbed: eng.powerupsGrabbed,
              elapsedSec: eng.elapsed,
              maxMultiplier: eng.maxMultiplier,
              isNewBestScore: eng.score > prevBestScore && eng.score > 0,
              isNewBestWave: eng.wave > prevBestWave,
            });
          }
          setHud((h) => ({ ...h, hearts: 0, bossHp: eng.bossHp, score: eng.score }));
          setScreen('DEFEATED');
        }
      };

      // 6. Enemy Bullets (Curving, Cluster Detonation, Hit & Graze)
      for (let i = eng.enemyBullets.length - 1; i >= 0; i--) {
        const b = eng.enemyBullets[i];

        // Curving trajectory for Smog Petals!
        if (b.turnRate) {
          const deltaAng = b.turnRate * dt * bulletTimeScale;
          const cos = Math.cos(deltaAng);
          const sin = Math.sin(deltaAng);
          const nvx = b.vx * cos - b.vy * sin;
          const nvy = b.vx * sin + b.vy * cos;
          b.vx = nvx;
          b.vy = nvy;
        }

        b.x += b.vx * dt * bulletTimeScale;
        b.y += b.vy * dt * bulletTimeScale;

        // Cluster Trash Bomb Mid-Air Detonation!
        if (b.kind === 'cluster' && typeof b.splitTimer === 'number') {
          b.splitTimer -= dt * bulletTimeScale;
          if (b.splitTimer <= 0) {
            const count = b.splitCount ?? 8;
            const bx = b.x;
            const by = b.y;
            const col = b.color;
            eng.enemyBullets.splice(i, 1);
            spawnParticles(bx, by, '#F4D35E', 10);
            emitRing(bx, by, count, 175, eng.time, col, '#FEF08A', 4.8, 'shard');
            continue;
          }
        }

        if (b.x < -34 || b.x > ARENA_W + 34 || b.y < -34 || b.y > ARENA_H + 34) {
          eng.enemyBullets.splice(i, 1);
          continue;
        }

        const dist = Math.hypot(b.x - eng.px, b.y - (eng.py + 2));
        if (dist < b.radius + PLAYER_HITBOX_R) {
          eng.enemyBullets.splice(i, 1);
          hurtPlayer();
          continue;
        }

        if (!b.grazed && dist < b.radius + GRAZE_R && !eng.dyingBoss) {
          b.grazed = true;
          eng.grazes += 1;
          if (eng.mode === 'endless') {
            eng.multiplier = Math.min(5.0, Number((eng.multiplier + 0.04).toFixed(2)));
            eng.maxMultiplier = Math.max(eng.maxMultiplier, eng.multiplier);
          }
          eng.score += Math.round(70 * eng.multiplier);
          eng.novaCharge += 5;
          soundFx.grazeTick(mutedRef.current);
          spawnParticles(eng.px, eng.py - 8, '#F4D35E', 3);
          if (eng.novaCharge >= 100) {
            eng.novaCharge = 0;
            eng.bombs = Math.min(4, eng.bombs + 1);
            soundFx.powerup(mutedRef.current);
            spawnParticles(eng.px, eng.py - 18, '#F4D35E', 12, curBossT.toastExtraBomb);
          }
        }
      }

      // 7. Beams
      for (let i = eng.beams.length - 1; i >= 0; i--) {
        const beam = eng.beams[i];
        if (beam.timer > 0) {
          beam.timer -= dt * bulletTimeScale;
        } else {
          beam.fireDuration -= dt * bulletTimeScale;
          if (
            Math.abs(eng.px - beam.x) < beam.width * 0.42 + PLAYER_HITBOX_R &&
            eng.py > eng.bossY
          ) {
            hurtPlayer();
          }
          if (beam.fireDuration <= 0) {
            eng.beams.splice(i, 1);
          }
        }
      }

      // 8. Waves & Particles
      for (let i = eng.waves.length - 1; i >= 0; i--) {
        const w = eng.waves[i];
        w.radius += 780 * dt;
        w.alpha = Math.max(0, 1 - w.radius / w.maxRadius);
        if (w.radius >= w.maxRadius) eng.waves.splice(i, 1);
      }
      for (let i = eng.particles.length - 1; i >= 0; i--) {
        const pt = eng.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.life -= dt;
        if (pt.life <= 0) eng.particles.splice(i, 1);
      }

      // ==================== RENDER ARENA ====================
      ctx.imageSmoothingEnabled = false;
      ctx.save();
      if (eng.shakeTimer > 0) {
        const mag = 6 * Math.min(1, eng.shakeTimer / 0.45);
        ctx.translate(
          Math.round((Math.random() - 0.5) * mag * 2),
          Math.round((Math.random() - 0.5) * mag * 2)
        );
      }

      drawIndonesianAerialBackdrop(
        ctx,
        eng.time,
        eng.bossPhase,
        eng.desperation,
        eng.dyingBoss,
        eng.dyingTimer,
        eng.slowmoTimer > 0
      );

      // Telegraphed & Active Beams
      for (const beam of eng.beams) {
        if (beam.timer > 0) {
          const blink = Math.floor(eng.time * 24) % 2 === 0;
          ctx.fillStyle = blink
            ? 'rgba(217, 107, 67, 0.36)'
            : 'rgba(244, 211, 94, 0.22)';
          ctx.fillRect(beam.x - beam.width / 2, eng.bossY, beam.width, ARENA_H - eng.bossY);
          ctx.strokeStyle = '#F4D35E';
          ctx.setLineDash([6, 6]);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(beam.x, eng.bossY);
          ctx.lineTo(beam.x, ARENA_H);
          ctx.stroke();
          ctx.setLineDash([]);
        } else {
          ctx.fillStyle = 'rgba(220, 38, 38, 0.9)';
          ctx.fillRect(beam.x - beam.width / 2, eng.bossY, beam.width, ARENA_H - eng.bossY);
          ctx.fillStyle = '#FEF08A';
          ctx.fillRect(
            beam.x - beam.width * 0.24,
            eng.bossY,
            beam.width * 0.48,
            ARENA_H - eng.bossY
          );
        }
      }

      // Player Bullets
      for (const b of eng.playerBullets) {
        ctx.fillStyle = '#1E3124';
        if (b.pierce) {
          ctx.fillRect(Math.round(b.x - 5), Math.round(b.y - 17), 10, 30);
          ctx.fillStyle = b.color;
          ctx.fillRect(Math.round(b.x - 4), Math.round(b.y - 16), 8, 28);
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(Math.round(b.x - 2), Math.round(b.y - 14), 4, 24);
        } else {
          ctx.fillRect(
            Math.round(b.x - b.radius - 1),
            Math.round(b.y - b.radius - 1),
            b.radius * 2 + 2,
            b.radius * 2.4 + 2
          );
          ctx.fillStyle = b.color;
          ctx.fillRect(
            Math.round(b.x - b.radius),
            Math.round(b.y - b.radius),
            b.radius * 2,
            b.radius * 2.4
          );
        }
      }

      // Smogzilla Boss (fades in smoothly during endless wave breather)
      if (eng.waveBreather <= 0 || Math.floor(eng.time * 16) % 2 === 0) {
        drawTrashMonster(ctx, eng.bossX, eng.bossY, {
          phase: eng.bossPhase,
          desperation: eng.desperation,
          time: eng.time,
          hitFlash: eng.bossHitFlash,
          hpRatio: eng.bossHp / eng.bossMaxHp,
          dying: eng.dyingBoss,
          playerX: eng.px,
          playerY: eng.py,
          attackPulse: eng.bossAttackPulse,
        });
      }

      // Detailed 8-Bit Pixel-Art Powerup Sprites (NO random letters!)
      for (const p of eng.powerups) {
        drawPixelPowerupOnCanvas(ctx, p.x, p.y, p.kind, eng.time);
      }

      // Heroic Raka & Kiko
      drawHeroicRaka(ctx, eng.px, eng.py, {
        time: eng.time,
        vxTilt: eng.vxTilt,
        focusing,
        hasShield: eng.hasShield,
        invuln: eng.invulnTimer > 0,
        weapon: eng.weapon,
      });

      // Distinct Enemy Bullets
      for (const b of eng.enemyBullets) {
        drawEnemyBullet(ctx, b, eng.time);
      }

      // Eco-Nova Shockwaves
      for (const w of eng.waves) {
        ctx.strokeStyle = `rgba(122, 196, 142, ${w.alpha})`;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = `rgba(244, 211, 94, ${w.alpha * 0.85})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w.x, w.y, Math.max(2, w.radius - 14), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Particles & Floating Toasts
      for (const pt of eng.particles) {
        ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
        if (pt.text) {
          ctx.font = 'bold 13px "Pixelify Sans", monospace';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#1E3124';
          ctx.fillText(pt.text, pt.x + 1, pt.y + 1);
          ctx.fillStyle = pt.color;
          ctx.fillText(pt.text, pt.x, pt.y);
        } else {
          ctx.fillStyle = pt.color;
          ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
        }
        ctx.globalAlpha = 1;
      }

      // Phase / Wave Callout Banner
      if (eng.bannerText && eng.bannerTimer > 0) {
        ctx.fillStyle = 'rgba(30, 49, 36, 0.93)';
        ctx.fillRect(66, ARENA_H / 2 - 26, ARENA_W - 132, 46);
        ctx.strokeStyle = eng.desperation ? '#FF3860' : '#F4D35E';
        ctx.lineWidth = 3;
        ctx.strokeRect(66, ARENA_H / 2 - 26, ARENA_W - 132, 46);
        ctx.fillStyle = '#FEF8CF';
        ctx.font = 'bold 17px "Pixelify Sans", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(eng.bannerText, ARENA_W / 2, ARENA_H / 2 + 3);
      }

      ctx.restore();

      if (eng.time - eng.lastHudSync > 0.1) {
        eng.lastHudSync = eng.time;
        const wTitle =
          eng.mode === 'endless'
            ? `W${eng.wave} · ${getEndlessWaveInfo(eng.wave, curBossT).shortTitle}`
            : eng.desperation
              ? curBossT.hudStoryOverdrive
              : `SMOGZILLA · P${eng.bossPhase}`;
        setHud({
          mode: eng.mode,
          wave: eng.wave,
          waveTitle: wTitle,
          bossHp: Math.ceil(eng.bossHp),
          bossMaxHp: eng.bossMaxHp,
          bossPhase: eng.bossPhase,
          desperation: eng.desperation,
          hearts: eng.hearts,
          maxHearts: eng.maxHearts,
          bombs: eng.bombs,
          novaCharge: Math.min(100, Math.round(eng.novaCharge)),
          grazes: eng.grazes,
          score: eng.score,
          multiplier: eng.multiplier,
          activeWeapon: eng.weapon,
          weaponLeft: Math.ceil(eng.weaponTimer),
          hasShield: eng.hasShield,
          slowmoLeft: Math.ceil(eng.slowmoTimer),
          bannerText: eng.bannerText,
        });
      }

      if (eng.running) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [onCompleteRun, onSaveEndlessRecord, screen]);

  const bossHpPct = Math.max(0, Math.min(100, (hud.bossHp / hud.bossMaxHp) * 100));
  const endlessUnlocked = progress.completedGames.boss;

  return (
    <div className="pixel-window bg-[#FAFDF8] text-[#1E3124] font-pixel overflow-hidden">
      {/* Cartridge Top Chrome Bar */}
      <div className="bg-[#1E3124] text-[#FAFDF8] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <PixelEcoMotif type="sunflower" size={20} />
          <span className="font-bold text-xs sm:text-sm text-[#F4D35E] truncate">
            {activeMode === 'endless' && screen !== 'BRIEFING'
              ? bt.chromeEndlessTitle(hud.wave, hud.score.toLocaleString())
              : bt.chromeStoryTitle}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMute}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[34px] text-xs font-bold border-2 border-[#FAFDF8]/30 whitespace-nowrap cursor-pointer transition-colors ${
              muted
                ? 'bg-[#3A4D40] text-[#D7E4D3]'
                : 'bg-[#D96B43] text-[#FEF8CF] hover:bg-[#C05630]'
            }`}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Music2 className="w-3.5 h-3.5" />}
            <span>{muted ? bt.musicOff : bt.musicOn}</span>
          </button>

          {screen === 'FIGHTING' && (
            <button
              type="button"
              onClick={() => startBattle(activeMode)}
              className="inline-flex items-center gap-1 px-2.5 py-1 min-h-[34px] text-xs font-bold bg-[#F4D35E] text-[#1E3124] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{bt.retryBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* ==================== 1. BOSS BRIEFING & ENDLESS LAUNCHPAD ==================== */}
      {screen === 'BRIEFING' && (
        <div className="p-5 sm:p-8 bg-gradient-to-b from-[#E5F4E6] via-[#F4FBE9] to-[#FEFCE8]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#B44B27] mb-1.5">
                <Flame className="w-4 h-4" />
                <span>{bt.briefingKicker}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3124] leading-tight mb-3">
                {bt.briefingTitle}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#2F4536] leading-relaxed mb-4">
                {bt.briefingBody}
              </p>

              {/* Detailed 8-Bit Pixel-Art Powerup Field Guide */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5 text-xs">
                {(
                  ['spread', 'homing', 'laser', 'shield', 'slowmo', 'bomb', 'heal'] as PowerupKind[]
                ).map((k) => {
                  const m = bt.powerups[k];
                  return (
                    <div
                      key={k}
                      className="bg-[#FAFDF8] border-2 border-[#1E3124] px-2.5 py-2 flex items-center gap-2.5"
                    >
                      <PowerupPixelIcon kind={k} size={32} />
                      <div className="min-w-0">
                        <p className="font-pixel font-bold text-[#1E3124] leading-tight truncate">
                          {m.label}
                        </p>
                        <p className="font-sans text-[11px] text-[#3A5241] leading-tight truncate">
                          {m.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 font-sans text-xs sm:text-sm">
                <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-3">
                  <p className="font-pixel font-bold text-[#1E3124] mb-1">{bt.keyboardTitle}</p>
                  <p className="text-[#3A5241]">{bt.keyboardMove}</p>
                  <p className="text-[#3A5241]">{bt.keyboardBomb}</p>
                </div>
                <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-3">
                  <p className="font-pixel font-bold text-[#1E3124] mb-1">{bt.touchTitle}</p>
                  <p className="text-[#3A5241]">{bt.touchBody}</p>
                </div>
              </div>

              {/* Dual Launch Buttons: Story Boss + Endless Mode */}
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => startBattle('story')}
                  className="pixel-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[52px] text-sm sm:text-base font-bold text-white bg-[#D96B43] hover:bg-[#B44B27] whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{endlessUnlocked ? bt.rematchBossBtn : bt.fightBossBtn}</span>
                </button>

                {endlessUnlocked ? (
                  <button
                    type="button"
                    onClick={() => startBattle('endless')}
                    className="pixel-btn inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[52px] text-sm sm:text-base font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
                  >
                    <InfinityIcon className="w-5 h-5" />
                    <span>{bt.playEndlessBtn}</span>
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 px-4 py-3 min-h-[52px] border-2 border-dashed border-[#1E3124]/50 bg-[#FAFDF8]/70 text-xs font-bold text-[#4A6151]">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>{bt.endlessLockHint}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Boss Radar + Endless Record Card */}
            <div className="md:col-span-5 space-y-4">
              <div className="bg-[#FAFDF8] border-[3px] border-[#1E3124] shadow-[5px_5px_0_#1E3124] overflow-hidden">
                <div className="bg-[#1E3124] text-[#FEF8CF] px-3.5 py-2 flex items-center justify-between text-xs font-bold">
                  <span className="text-[#F4D35E]">{bt.radarHeader}</span>
                  <span className="text-[#FB7185]">{bt.radarSub}</span>
                </div>

                <BossPreviewCanvas />

                <div className="p-4 text-center bg-[#FEFCE8]">
                  <div className="flex items-end justify-center gap-2.5 mb-2">
                    <KikoSprite mood="happy" size={32} />
                    <RakaSprite mood="thinking" facing="right" size={54} />
                  </div>
                  <p className="font-sans text-xs text-[#2F4536] leading-relaxed">
                    <strong>{bt.survivalTipTitle}</strong> {bt.survivalTipBody}
                  </p>
                </div>
              </div>

              {endlessUnlocked && (
                <div className="bg-[#EAF7E6] border-[2.5px] border-[#1E3124] shadow-[4px_4px_0_#1E3124] p-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E6744]">
                      <Trophy className="w-4 h-4 text-[#D9AE34]" />
                      <span>{bt.endlessUnlockedTitle}</span>
                    </span>
                    <InfinityIcon className="w-4 h-4 text-[#1E3124]" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 tabular-nums">
                    <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-2 text-center">
                      <p className="text-[10px] text-[#4A6151]">{bt.bestWaveLabel}</p>
                      <p className="text-lg font-bold text-[#1E3124]">
                        {progress.endlessBestWave > 0
                          ? bt.wavePrefix(progress.endlessBestWave)
                          : '—'}
                      </p>
                    </div>
                    <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-2 text-center">
                      <p className="text-[10px] text-[#4A6151]">{bt.highScoreLabel}</p>
                      <p className="text-lg font-bold text-[#2E6744]">
                        {progress.endlessBestScore > 0
                          ? progress.endlessBestScore.toLocaleString()
                          : '—'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================== 2. LIVE BULLET-HELL ARENA ==================== */}
      {(screen === 'FIGHTING' || screen === 'DEFEATED') && (
        <div className="bg-[#E9F4E4]">
          {/* Warm Eco Tactical HUD Strip */}
          <div className="px-3 sm:px-5 py-2.5 bg-[#FAFDF8] border-b-2 border-[#1E3124] space-y-2">
            {/* Boss HP Bar */}
            <div className="flex items-center gap-3">
              <span
                className={`text-xs font-bold whitespace-nowrap ${
                  hud.desperation ? 'text-[#DC2626]' : 'text-[#B44B27]'
                }`}
              >
                {hud.waveTitle}
              </span>
              <div className="flex-1 h-4 bg-[#E2F1DB] border-2 border-[#1E3124] relative overflow-hidden">
                <div
                  className={`h-full transition-all duration-100 ${
                    hud.desperation
                      ? 'bg-[#E11D48]'
                      : hud.bossPhase === 3
                        ? 'bg-[#DC2626]'
                        : hud.bossPhase === 2
                          ? 'bg-[#D96B43]'
                          : 'bg-[#4E9467]'
                  }`}
                  style={{ width: `${bossHpPct}%` }}
                />
                {hud.mode === 'story' && (
                  <>
                    <div className="absolute top-0 bottom-0 left-[15%] w-0.5 bg-[#FEF08A]" />
                    <div className="absolute top-0 bottom-0 left-[33%] w-0.5 bg-[#1E3124]" />
                    <div className="absolute top-0 bottom-0 left-[66%] w-0.5 bg-[#1E3124]" />
                  </>
                )}
              </div>
              <span className="text-xs font-bold text-[#1E3124] tabular-nums w-11 text-right">
                {Math.ceil(bossHpPct)}%
              </span>
            </div>

            {/* Hearts, Active Powerup Sprite Icon, Bombs, Graze & Endless Score/Multiplier */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs tabular-nums">
              <div className="flex items-center gap-1">
                {Array.from({ length: hud.maxHearts }).map((_, i) => (
                  <Heart
                    key={i}
                    className={`w-4 h-4 ${
                      i < hud.hearts
                        ? 'text-[#D96B43] fill-[#D96B43]'
                        : 'text-[#C2D1BF] fill-transparent'
                    }`}
                  />
                ))}
                {hud.hasShield && (
                  <span className="ml-1.5 inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#DDF3E4] text-[#2E6744] border border-[#2E6744] text-[10px] font-bold">
                    <Shield className="w-3 h-3" />
                    {bt.hudShield}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 font-bold">
                {hud.mode === 'endless' && (
                  <span className="px-1.5 py-0.5 bg-[#FEF8CF] border border-[#1E3124] text-[#1E3124]">
                    {hud.score.toLocaleString()} · ×{hud.multiplier.toFixed(1)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-[#2E6744]">
                  <Zap className="w-3.5 h-3.5 text-[#D9AE34]" />
                  <span>{bt.hudBombs(hud.bombs)}</span>
                </span>
                <span className="text-[#9A3412]">{bt.hudGraze(hud.grazes, hud.novaCharge)}</span>
                {hud.activeWeapon !== 'base' && (
                  <span className="inline-flex items-center gap-1 text-[#0284C7]">
                    <PowerupPixelIcon kind={hud.activeWeapon} size={18} />
                    <span>{hud.weaponLeft}s</span>
                  </span>
                )}
                {hud.slowmoLeft > 0 && (
                  <span className="inline-flex items-center gap-1 text-[#7E22CE]">
                    <PowerupPixelIcon kind="slowmo" size={18} />
                    <span>{hud.slowmoLeft}s</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 640×440 Aerial Archipelago Bullet-Hell Canvas */}
          <div className="relative w-full aspect-[16/11] bg-[#244A52] select-none touch-none overflow-hidden">
            <canvas
              ref={canvasRef}
              width={ARENA_W}
              height={ARENA_H}
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerCancel={handleCanvasPointerUp}
              className="w-full h-full block pixelated cursor-crosshair touch-none"
            />

            {/* Defeat / Endless Run Summary Overlay */}
            {screen === 'DEFEATED' && (
              <div className="absolute inset-0 bg-[#1E3124]/78 flex items-center justify-center p-4">
                {activeMode === 'endless' && endlessSummary ? (
                  <div className="bg-[#FAFDF8] text-[#1E3124] border-[3px] border-[#1E3124] shadow-[5px_5px_0_#1E3124] max-w-md w-full p-5 sm:p-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <InfinityIcon className="w-5 h-5 text-[#2E6744]" />
                      <span className="text-xs font-bold text-[#2E6744] uppercase tracking-wider">
                        {bt.endlessRunComplete}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold mb-1">
                      {bt.reachedWave(endlessSummary.waveReached)}
                    </h3>

                    {(endlessSummary.isNewBestScore || endlessSummary.isNewBestWave) && (
                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#F4D35E] border-2 border-[#1E3124] text-xs font-bold text-[#1E3124] mb-3">
                        <Trophy className="w-3.5 h-3.5" />
                        <span>{bt.newRecordBadge}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-2 my-3 text-left tabular-nums">
                      <div className="bg-[#FEFCE8] border-2 border-[#1E3124] p-2.5">
                        <p className="text-[10px] text-[#4A6151]">{bt.finalScoreLabel}</p>
                        <p className="text-lg font-bold text-[#1E3124]">
                          {endlessSummary.score.toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-[#EAF7E6] border-2 border-[#1E3124] p-2.5">
                        <p className="text-[10px] text-[#4A6151]">{bt.survivalTimeLabel}</p>
                        <p className="text-lg font-bold text-[#2E6744]">
                          {formatClock(endlessSummary.elapsedSec)}
                        </p>
                      </div>
                      <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-2.5">
                        <p className="text-[10px] text-[#4A6151]">{bt.maxMultiplierLabel}</p>
                        <p className="text-base font-bold text-[#9A3412]">
                          ×{endlessSummary.maxMultiplier.toFixed(1)} ({endlessSummary.grazes}{' '}
                          {bt.grazesWord})
                        </p>
                      </div>
                      <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-2.5">
                        <p className="text-[10px] text-[#4A6151]">{bt.allTimeBestLabel}</p>
                        <p className="text-base font-bold text-[#1E3124]">
                          W{progress.endlessBestWave} · {progress.endlessBestScore.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4">
                      <button
                        type="button"
                        onClick={() => startBattle('endless')}
                        className="pixel-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[46px] text-sm font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>{bt.runEndlessAgainBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setScreen('BRIEFING')}
                        className="pixel-btn inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[46px] text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                      >
                        <span>{bt.briefingBtn}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#FAFDF8] text-[#1E3124] border-[3px] border-[#1E3124] shadow-[5px_5px_0_#1E3124] max-w-md w-full p-6 text-center">
                    <div className="flex justify-center mb-2">
                      <RakaSprite mood="worried" facing="right" size={68} />
                    </div>
                    <h3 className="text-2xl font-bold mb-1">{bt.defeatedTitle}</h3>
                    <p className="font-sans text-sm text-[#3A5241] mb-4">
                      {bt.defeatedBody(
                        Math.ceil(bossHpPct),
                        hud.desperation ? bt.finalDesperationLabel : bt.phaseLabel(hud.bossPhase),
                        hud.grazes
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => startBattle('story')}
                      className="pixel-btn inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{bt.flyBackInBtn}</span>
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Dedicated Touchscreen + Desktop Action Deck */}
          <div className="px-3 sm:px-5 py-3 bg-[#E2F1DB] border-t-2 border-[#1E3124] flex items-center justify-between gap-3">
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                touchFocusRef.current = true;
              }}
              onPointerUp={() => {
                touchFocusRef.current = false;
              }}
              onPointerLeave={() => {
                touchFocusRef.current = false;
              }}
              onPointerCancel={() => {
                touchFocusRef.current = false;
              }}
              disabled={screen !== 'FIGHTING'}
              className="pixel-btn flex-1 sm:flex-none sm:w-44 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[52px] text-xs sm:text-sm font-bold text-white bg-[#3A7D54] active:bg-[#245336] disabled:opacity-45 touch-none select-none cursor-pointer"
            >
              <Target className="w-4 h-4" />
              <span>{bt.holdFocusPad}</span>
            </button>

            <div className="hidden md:flex flex-col items-center text-center text-xs text-[#2F4536]">
              <span className="font-bold text-[#1E3124]">{bt.controlsLine1}</span>
              <span>{bt.controlsLine2}</span>
            </div>

            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                triggerEcoNovaBomb();
              }}
              disabled={screen !== 'FIGHTING' || hud.bombs <= 0}
              className="pixel-btn flex-1 sm:flex-none sm:w-52 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[52px] text-xs sm:text-sm font-bold text-[#1E3124] bg-[#F4D35E] active:bg-[#D9AE34] disabled:opacity-40 touch-none select-none cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{bt.ecoNovaPad(hud.bombs)}</span>
            </button>
          </div>
        </div>
      )}

      {/* ==================== 3. LONG CONCLUSIVE 6-ACT EPILOGUE (UNLOCKS ENDLESS MODE!) ==================== */}
      {screen === 'EPILOGUE' && victoryStats && (
        <GrandFinaleEpilogue
          stats={victoryStats}
          t={t}
          onRematch={() => startBattle('story')}
          onStartEndless={() => startBattle('endless')}
          onOpenVolunteer={onOpenVolunteer}
          onOpenGuide={onOpenGuide}
        />
      )}
    </div>
  );
}
