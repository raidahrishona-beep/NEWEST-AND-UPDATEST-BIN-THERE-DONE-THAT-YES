import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  FastForward,
  Heart,
  Music2,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  SANDBOX_ITEMS,
  WASTE_CATEGORIES,
  type SortingItem,
  type WasteBinId,
} from '../data/educationData';
import type { TranslationBundle } from '../i18n';
import { funkMusic } from '../utils/funkMusic';
import { soundFx } from '../utils/sound';
import type { BadgeId, PlayerProgress } from '../utils/storage';
import { PixelBinSvg, PixelEcoMotif, PixelSandboxItemSvg } from './EcoDecorations';
import { CautionaryBadgeSvg, EcoGuardianBadgeSvg, KikoSprite, RakaSprite } from './Sprites';

interface PlatformerGameProps {
  progress: PlayerProgress;
  t: TranslationBundle;
  onCompleteRun: (score: number, badge: BadgeId) => void;
  onOpenVolunteer: () => void;
  onOpenGuide: () => void;
}

type GamePhase = 'TITLE' | 'INTRO' | 'PLAYING' | 'KO' | 'SORTING' | 'RESULTS';

type ObstacleKind = 'oil' | 'barrel' | 'tire' | 'crate' | 'banner' | 'bag_gust';

interface ObstacleEntity {
  id: number;
  kind: ObstacleKind;
  x: number;
  y: number;
  w: number;
  h: number;
  baseY: number;
  speedExtra: number;
  phase: number;
  passed: boolean;
  hit: boolean;
}

interface PlatformEntity {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface TrashPickupEntity {
  id: number;
  item: SortingItem;
  x: number;
  y: number;
  baseY: number;
  phase: number;
  collected: boolean;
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

interface HudSnapshot {
  hearts: number;
  progressPct: number;
  collectedCount: number;
  dodgedCount: number;
  lastPickupLabel: string;
}

const CANVAS_W = 640;
const CANVAS_H = 360;
const GROUND_Y = 296;
const PLAYER_X = 118;
const PLAYER_W = 30;
const STAND_H = 48;
const DUCK_H = 26;
const GRAVITY = 1780;
const JUMP_VY = -590;
const DOUBLE_JUMP_VY = -530;
const COURSE_LENGTH = 7600; // ~29-33 seconds of packed, funky platforming action
const INTRO_DURATION = 4.1;

function shuffleItems<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildCourse(starterItem: SortingItem): {
  obstacles: ObstacleEntity[];
  platforms: PlatformEntity[];
  pickups: TrashPickupEntity[];
} {
  const obstacles: ObstacleEntity[] = [];
  const platforms: PlatformEntity[] = [];
  const pickups: TrashPickupEntity[] = [];

  const itemPool = shuffleItems(SANDBOX_ITEMS.filter((it) => it.id !== starterItem.id));
  const extendedPool: SortingItem[] = [...itemPool, ...shuffleItems(SANDBOX_ITEMS)];
  let poolIdx = 0;
  let nextId = 1;

  const nextItem = (): SortingItem => {
    const item = extendedPool[poolIdx % extendedPool.length];
    poolIdx += 1;
    return item;
  };

  // Curated rhythmic sequence of obstacles + bamboo platforms + trash arcs so every jump/duck feels fair and fun
  type SegmentType =
    | 'oil_jump'
    | 'crate_arc'
    | 'banner_duck'
    | 'barrel_high'
    | 'platform_hop'
    | 'tire_sprint'
    | 'bag_gust_weave'
    | 'double_combo'
    | 'platform_gauntlet'
    | 'banner_to_oil';

  const segments: SegmentType[] = [
    'oil_jump',
    'crate_arc',
    'banner_duck',
    'platform_hop',
    'barrel_high',
    'tire_sprint',
    'bag_gust_weave',
    'platform_gauntlet',
    'banner_to_oil',
    'double_combo',
    'tire_sprint',
    'platform_hop',
    'bag_gust_weave',
    'barrel_high',
    'banner_duck',
    'platform_gauntlet',
    'double_combo',
    'banner_to_oil',
    'tire_sprint',
    'crate_arc',
  ];

  let cursorX = 560;

  for (let i = 0; i < segments.length && cursorX < COURSE_LENGTH - 520; i++) {
    const seg = segments[i];
    const shouldPlaceTrash = i % 2 === 0 || i === 1 || i === segments.length - 1;

    switch (seg) {
      case 'oil_jump': {
        obstacles.push({
          id: nextId++,
          kind: 'oil',
          x: cursorX,
          y: GROUND_Y - 12,
          baseY: GROUND_Y - 12,
          w: 62,
          h: 12,
          speedExtra: 0,
          phase: i,
          passed: false,
          hit: false,
        });
        if (shouldPlaceTrash) {
          pickups.push({
            id: nextId++,
            item: nextItem(),
            x: cursorX + 18,
            y: GROUND_Y - 86,
            baseY: GROUND_Y - 86,
            phase: i * 1.1,
            collected: false,
          });
        }
        cursorX += 320;
        break;
      }

      case 'crate_arc': {
        obstacles.push({
          id: nextId++,
          kind: 'crate',
          x: cursorX,
          y: GROUND_Y - 38,
          baseY: GROUND_Y - 38,
          w: 38,
          h: 38,
          speedExtra: 0,
          phase: i,
          passed: false,
          hit: false,
        });
        if (shouldPlaceTrash) {
          pickups.push({
            id: nextId++,
            item: nextItem(),
            x: cursorX + 95,
            y: GROUND_Y - 46,
            baseY: GROUND_Y - 46,
            phase: i * 0.9,
            collected: false,
          });
        }
        cursorX += 320;
        break;
      }

      case 'banner_duck': {
        // Suspended low market banner — head-height hazard (GROUND_Y - 34 bottom edge)
        obstacles.push({
          id: nextId++,
          kind: 'banner',
          x: cursorX,
          y: GROUND_Y - 82,
          baseY: GROUND_Y - 82,
          w: 78,
          h: 46,
          speedExtra: 0,
          phase: i,
          passed: false,
          hit: false,
        });
        // Reward ducking right underneath with a low trash pickup!
        pickups.push({
          id: nextId++,
          item: nextItem(),
          x: cursorX + 28,
          y: GROUND_Y - 26,
          baseY: GROUND_Y - 26,
          phase: i * 1.4,
          collected: false,
        });
        cursorX += 350;
        break;
      }

      case 'barrel_high': {
        obstacles.push({
          id: nextId++,
          kind: 'barrel',
          x: cursorX,
          y: GROUND_Y - 52,
          baseY: GROUND_Y - 52,
          w: 36,
          h: 52,
          speedExtra: 0,
          phase: i * 1.7,
          passed: false,
          hit: false,
        });
        if (shouldPlaceTrash) {
          pickups.push({
            id: nextId++,
            item: nextItem(),
            x: cursorX + 6,
            y: GROUND_Y - 120,
            baseY: GROUND_Y - 120,
            phase: i,
            collected: false,
          });
        }
        cursorX += 340;
        break;
      }

      case 'platform_hop': {
        platforms.push({
          id: nextId++,
          x: cursorX,
          y: GROUND_Y - 76,
          w: 132,
          h: 14,
        });
        obstacles.push({
          id: nextId++,
          kind: 'oil',
          x: cursorX + 36,
          y: GROUND_Y - 12,
          baseY: GROUND_Y - 12,
          w: 66,
          h: 12,
          speedExtra: 0,
          phase: i,
          passed: false,
          hit: false,
        });
        pickups.push({
          id: nextId++,
          item: nextItem(),
          x: cursorX + 54,
          y: GROUND_Y - 114,
          baseY: GROUND_Y - 114,
          phase: i * 0.7,
          collected: false,
        });
        cursorX += 360;
        break;
      }

      case 'tire_sprint': {
        obstacles.push({
          id: nextId++,
          kind: 'tire',
          x: cursorX + 80,
          y: GROUND_Y - 34,
          baseY: GROUND_Y - 34,
          w: 34,
          h: 34,
          speedExtra: 78,
          phase: i,
          passed: false,
          hit: false,
        });
        cursorX += 340;
        break;
      }

      case 'bag_gust_weave': {
        obstacles.push({
          id: nextId++,
          kind: 'bag_gust',
          x: cursorX,
          y: GROUND_Y - 68,
          baseY: GROUND_Y - 68,
          w: 40,
          h: 30,
          speedExtra: 28,
          phase: i * 1.3,
          passed: false,
          hit: false,
        });
        if (shouldPlaceTrash) {
          pickups.push({
            id: nextId++,
            item: nextItem(),
            x: cursorX + 90,
            y: GROUND_Y - 30,
            baseY: GROUND_Y - 30,
            phase: i,
            collected: false,
          });
        }
        cursorX += 330;
        break;
      }

      case 'platform_gauntlet': {
        platforms.push({
          id: nextId++,
          x: cursorX,
          y: GROUND_Y - 72,
          w: 112,
          h: 14,
        });
        platforms.push({
          id: nextId++,
          x: cursorX + 165,
          y: GROUND_Y - 126,
          w: 118,
          h: 14,
        });
        obstacles.push({
          id: nextId++,
          kind: 'barrel',
          x: cursorX + 44,
          y: GROUND_Y - 52,
          baseY: GROUND_Y - 52,
          w: 36,
          h: 52,
          speedExtra: 0,
          phase: i,
          passed: false,
          hit: false,
        });
        obstacles.push({
          id: nextId++,
          kind: 'crate',
          x: cursorX + 204,
          y: GROUND_Y - 38,
          baseY: GROUND_Y - 38,
          w: 38,
          h: 38,
          speedExtra: 0,
          phase: i + 1,
          passed: false,
          hit: false,
        });
        pickups.push({
          id: nextId++,
          item: nextItem(),
          x: cursorX + 210,
          y: GROUND_Y - 166,
          baseY: GROUND_Y - 166,
          phase: i * 1.6,
          collected: false,
        });
        cursorX += 460;
        break;
      }

      case 'banner_to_oil': {
        obstacles.push({
          id: nextId++,
          kind: 'banner',
          x: cursorX,
          y: GROUND_Y - 82,
          baseY: GROUND_Y - 82,
          w: 72,
          h: 46,
          speedExtra: 0,
          phase: i,
          passed: false,
          hit: false,
        });
        obstacles.push({
          id: nextId++,
          kind: 'oil',
          x: cursorX + 195,
          y: GROUND_Y - 12,
          baseY: GROUND_Y - 12,
          w: 58,
          h: 12,
          speedExtra: 0,
          phase: i + 0.5,
          passed: false,
          hit: false,
        });
        pickups.push({
          id: nextId++,
          item: nextItem(),
          x: cursorX + 210,
          y: GROUND_Y - 88,
          baseY: GROUND_Y - 88,
          phase: i,
          collected: false,
        });
        cursorX += 420;
        break;
      }

      case 'double_combo': {
        obstacles.push({
          id: nextId++,
          kind: 'crate',
          x: cursorX,
          y: GROUND_Y - 38,
          baseY: GROUND_Y - 38,
          w: 38,
          h: 38,
          speedExtra: 0,
          phase: i,
          passed: false,
          hit: false,
        });
        obstacles.push({
          id: nextId++,
          kind: 'barrel',
          x: cursorX + 188,
          y: GROUND_Y - 52,
          baseY: GROUND_Y - 52,
          w: 36,
          h: 52,
          speedExtra: 0,
          phase: i + 2,
          passed: false,
          hit: false,
        });
        pickups.push({
          id: nextId++,
          item: nextItem(),
          x: cursorX + 94,
          y: GROUND_Y - 92,
          baseY: GROUND_Y - 92,
          phase: i * 1.2,
          collected: false,
        });
        cursorX += 410;
        break;
      }
    }
  }

  return { obstacles, platforms, pickups };
}

/** Draw a small crisp pixel trash icon right onto the 2D canvas. */
function drawCanvasTrashIcon(
  ctx: CanvasRenderingContext2D,
  itemId: string,
  cx: number,
  cy: number,
  scale = 2
) {
  ctx.save();
  ctx.translate(Math.round(cx), Math.round(cy));
  const p = scale;
  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(x * p, y * p, w * p, h * p);
  };

  if (itemId === 'banana-peel') {
    rect(-4, -5, 8, 2, '#1E3124');
    rect(-2, -6, 4, 2, '#7A5233');
    rect(-5, -3, 10, 4, '#F4D35E');
    rect(-6, 1, 4, 4, '#F4D35E');
    rect(2, 1, 4, 4, '#F4D35E');
    rect(-4, -2, 3, 2, '#FFF4B8');
  } else if (itemId === 'pet-bottle') {
    rect(-2, -7, 4, 2, '#3A7D54');
    rect(-4, -5, 8, 10, '#BCE6F2');
    rect(-4, -1, 8, 3, '#4E9467');
    rect(-2, -4, 2, 7, '#FFFFFF');
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-4 * p, -5 * p, 8 * p, 10 * p);
  } else if (itemId === 'used-battery') {
    rect(-2, -7, 4, 2, '#CBD5E1');
    rect(-4, -5, 8, 5, '#D96B43');
    rect(-4, 0, 8, 5, '#F4D35E');
    rect(-1, -4, 2, 3, '#FFFFFF');
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-4 * p, -5 * p, 8 * p, 10 * p);
  } else if (itemId === 'coffee-sachet') {
    rect(-5, -4, 10, 8, '#CBD5E1');
    rect(-3, -2, 6, 4, '#7A5233');
    rect(-1, -1, 2, 2, '#F4D35E');
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-5 * p, -4 * p, 10 * p, 8 * p);
  } else if (itemId === 'cardboard-box') {
    rect(-5, -4, 10, 8, '#D4A56A');
    rect(-5, -4, 10, 2, '#9E7340');
    rect(-2, -2, 4, 3, '#9E7340');
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-5 * p, -4 * p, 10 * p, 8 * p);
  } else if (itemId === 'broken-cfl') {
    rect(-3, -6, 6, 6, '#FFFFFF');
    rect(-1, -6, 2, 6, '#CBD5E1');
    rect(-2, 0, 4, 4, '#94A3B8');
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-3 * p, -6 * p, 6 * p, 6 * p);
  } else if (itemId === 'coffee-grounds') {
    rect(-5, 0, 10, 4, '#7A5233');
    rect(-3, -3, 6, 3, '#9E7340');
    rect(-2, -1, 2, 2, '#4A311D');
  } else {
    // greasy-tissue or fallback
    rect(-5, -4, 10, 8, '#FFFFFF');
    rect(-2, -2, 5, 4, '#F4D35E');
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-5 * p, -4 * p, 10 * p, 8 * p);
  }
  ctx.restore();
}

/** Draw Raka (MC) in crisp pixel art directly on the platformer canvas. */
function drawRakaOnCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  opts: {
    ducking: boolean;
    onGround: boolean;
    runTime: number;
    bendProgress?: number; // 0..1 during intro pickup
    bagCount: number;
    hurtBlink?: boolean;
    celebrating?: boolean;
  }
) {
  if (opts.hurtBlink && Math.floor(opts.runTime * 22) % 2 === 0) return;

  ctx.save();
  const px = Math.round(x);
  const py = Math.round(y);

  // Soft ground shadow if near ground
  ctx.fillStyle = 'rgba(30, 49, 36, 0.22)';
  if (opts.onGround) {
    ctx.fillRect(px - 2, py + (opts.ducking ? DUCK_H : STAND_H) - 3, PLAYER_W + 6, 6);
  }

  if (opts.ducking) {
    // Low sliding pose!
    ctx.translate(px, py);
    // Eco-backpack on back
    ctx.fillStyle = '#3A7D54';
    ctx.fillRect(0, 4, 10, 12);
    ctx.fillStyle = '#F4D35E';
    ctx.fillRect(2, 6, 5, 4);
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 4, 10, 12);

    // Torso horizontal
    ctx.fillStyle = '#4E9467';
    ctx.fillRect(8, 8, 16, 11);
    ctx.fillStyle = '#F4D35E';
    ctx.fillRect(14, 11, 5, 4);

    // Legs extended forward
    ctx.fillStyle = '#2F4858';
    ctx.fillRect(20, 16, 14, 7);
    ctx.fillStyle = '#D96B43';
    ctx.fillRect(32, 16, 6, 7);

    // Head leaned low with green cap
    ctx.fillStyle = '#F3C79E';
    ctx.fillRect(16, 0, 12, 11);
    ctx.fillStyle = '#3A7D54';
    ctx.fillRect(15, -3, 14, 5);
    ctx.fillRect(24, 0, 7, 3);
    // Eye
    ctx.fillStyle = '#1E3124';
    ctx.fillRect(24, 4, 2, 3);
    ctx.restore();
    return;
  }

  const bend = opts.bendProgress ?? 0;
  ctx.translate(px, py);

  // Running stride leg offset
  const stride = opts.celebrating
    ? 0
    : opts.onGround
      ? Math.sin(opts.runTime * 19) * 6
      : 5;

  // Eco-backpack (bulges slightly as you collect trash!)
  const bagW = Math.min(13, 8 + Math.floor(opts.bagCount / 3));
  ctx.fillStyle = '#2E6744';
  ctx.fillRect(-bagW + 4, 16 + bend * 8, bagW, 18);
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(-bagW + 6, 20 + bend * 8, Math.max(4, bagW - 4), 5);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2;
  ctx.strokeRect(-bagW + 4, 16 + bend * 8, bagW, 18);

  // Legs
  ctx.fillStyle = '#2F4858';
  ctx.fillRect(6 - stride * 0.5, 34, 7, 11);
  ctx.fillRect(16 + stride * 0.5, 34, 7, 11);
  // Sneakers
  ctx.fillStyle = '#D96B43';
  ctx.fillRect(6 - stride * 0.5, 43, 9, 5);
  ctx.fillRect(16 + stride * 0.5, 43, 9, 5);

  // Body (green eco-tee + leaf emblem)
  const torsoY = 16 + bend * 7;
  const torsoX = 4 + bend * 5;
  ctx.fillStyle = '#4E9467';
  ctx.fillRect(torsoX, torsoY, 20, 19);
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(torsoX + 8, torsoY + 5, 6, 6);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2;
  ctx.strokeRect(torsoX, torsoY, 20, 19);

  // Arm (reaching down during intro pickup, up during celebration, swinging while running)
  ctx.fillStyle = '#F3C79E';
  if (bend > 0.15) {
    ctx.fillRect(torsoX + 14, torsoY + 12, 6, 15);
  } else if (opts.celebrating) {
    ctx.fillRect(torsoX + 16, torsoY - 12, 6, 16);
  } else {
    ctx.fillRect(torsoX + 14 + stride * 0.4, torsoY + 5, 6, 12);
  }

  // Head
  const headX = 5 + bend * 8;
  const headY = 2 + bend * 11;
  ctx.fillStyle = '#F3C79E';
  ctx.fillRect(headX, headY, 18, 15);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2;
  ctx.strokeRect(headX, headY, 18, 15);

  // Hair + Green Eco Cap
  ctx.fillStyle = '#2A2321';
  ctx.fillRect(headX, headY + 3, 5, 6);
  ctx.fillStyle = '#3A7D54';
  ctx.fillRect(headX - 1, headY - 4, 20, 7);
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(headX + 6, headY - 2, 5, 3);
  // Cap brim facing right
  ctx.fillStyle = '#2E6744';
  ctx.fillRect(headX + 14, headY + 1, 9, 3);

  // Eyes & smile
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(headX + 11, headY + 6, 3, 4);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(headX + 12, headY + 6, 1, 1);
  // Smile
  ctx.fillStyle = '#9A3412';
  ctx.fillRect(headX + 10, headY + 11, 5, 2);

  ctx.restore();
}

/** Draw Kiko the eco-sprout buddy bobbing near Raka. */
function drawKikoOnCanvas(ctx: CanvasRenderingContext2D, x: number, y: number, time: number) {
  const bob = Math.sin(time * 7) * 4;
  const kx = Math.round(x);
  const ky = Math.round(y + bob);
  ctx.save();
  // Sprout leaves
  ctx.fillStyle = '#3A7D54';
  ctx.fillRect(kx + 4, ky - 6, 5, 5);
  ctx.fillStyle = '#7AC48E';
  ctx.fillRect(kx + 9, ky - 8, 6, 5);
  // Round yellow-mint buddy body
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(kx + 2, ky, 14, 13);
  ctx.strokeStyle = '#1E3124';
  ctx.lineWidth = 2;
  ctx.strokeRect(kx + 2, ky, 14, 13);
  // Cute eyes
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(kx + 9, ky + 4, 2, 3);
  ctx.fillRect(kx + 13, ky + 4, 2, 3);
  ctx.restore();
}

/** Render scrolling sunlit Indonesian village scenery on canvas. */
function drawParallaxWorld(ctx: CanvasRenderingContext2D, scrollX: number, time: number) {
  // Stepped pixel sky bands
  ctx.fillStyle = '#CFEBF5';
  ctx.fillRect(0, 0, CANVAS_W, 95);
  ctx.fillStyle = '#E1F4EC';
  ctx.fillRect(0, 95, CANVAS_W, 85);
  ctx.fillStyle = '#F7F9DE';
  ctx.fillRect(0, 180, CANVAS_W, 120);

  // Pixel Sun
  ctx.fillStyle = '#FFF4B8';
  ctx.fillRect(542, 24, 44, 44);
  ctx.fillStyle = '#F4D35E';
  ctx.fillRect(548, 30, 32, 32);

  // Clouds (slow parallax)
  const cloudShift = (scrollX * 0.12) % 340;
  for (let i = -1; i < 4; i++) {
    const cx = Math.round(i * 340 - cloudShift);
    const cy = i % 2 === 0 ? 40 : 68;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(cx + 12, cy, 48, 16);
    ctx.fillRect(cx, cy + 8, 72, 14);
    ctx.fillStyle = '#E6F2EB';
    ctx.fillRect(cx + 4, cy + 18, 64, 4);
  }

  // Distant green hills (0.22x parallax)
  const hillShift = (scrollX * 0.22) % 320;
  for (let i = -1; i < 4; i++) {
    const hx = Math.round(i * 320 - hillShift);
    ctx.fillStyle = '#A8D8B0';
    ctx.fillRect(hx, 206, 322, 90);
    ctx.fillRect(hx + 32, 188, 220, 20);
    ctx.fillRect(hx + 76, 174, 126, 16);
  }

  // Midground kampung houses & palm trees (0.45x parallax)
  const midShift = (scrollX * 0.45) % 280;
  for (let i = -1; i < 4; i++) {
    const mx = Math.round(i * 280 - midShift);
    // Terracotta-roofed house
    ctx.fillStyle = '#EEDEC0';
    ctx.fillRect(mx + 22, 226, 72, 54);
    ctx.fillStyle = '#C85A32';
    ctx.fillRect(mx + 14, 212, 88, 16);
    ctx.fillRect(mx + 26, 202, 64, 12);
    // Window
    ctx.fillStyle = '#78C2D4';
    ctx.fillRect(mx + 34, 240, 16, 16);
    ctx.fillStyle = '#8C6235';
    ctx.fillRect(mx + 62, 246, 18, 34);

    // Tropical palm tree
    ctx.fillStyle = '#8C6235';
    ctx.fillRect(mx + 178, 198, 12, 82);
    ctx.fillStyle = '#3A7D54';
    ctx.fillRect(mx + 146, 190, 76, 12);
    ctx.fillRect(mx + 158, 178, 52, 14);
    ctx.fillStyle = '#59A372';
    ctx.fillRect(mx + 166, 172, 36, 10);
  }

  // Grass verge behind road
  ctx.fillStyle = '#6DB47E';
  ctx.fillRect(0, GROUND_Y - 16, CANVAS_W, 18);
  const flowerShift = (scrollX * 0.85) % 64;
  for (let x = -64; x < CANVAS_W + 64; x += 64) {
    const fx = Math.round(x - flowerShift);
    ctx.fillStyle = '#4E9467';
    ctx.fillRect(fx, GROUND_Y - 16, 24, 6);
    ctx.fillStyle = '#F4D35E';
    ctx.fillRect(fx + 36, GROUND_Y - 12, 6, 6);
  }

  // Main cobblestone road
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(0, GROUND_Y, CANVAS_W, 4);
  ctx.fillStyle = '#D9CEB8';
  ctx.fillRect(0, GROUND_Y + 4, CANVAS_W, CANVAS_H - GROUND_Y - 4);
  ctx.fillStyle = '#C4B69B';
  ctx.fillRect(0, GROUND_Y + 26, CANVAS_W, CANVAS_H - GROUND_Y - 26);

  const stoneShift = scrollX % 48;
  for (let x = -48; x < CANVAS_W + 48; x += 48) {
    const sx = Math.round(x - stoneShift);
    ctx.fillStyle = '#B7A78A';
    ctx.fillRect(sx + 4, GROUND_Y + 10, 22, 8);
    ctx.fillRect(sx + 24, GROUND_Y + 34, 20, 8);
  }

  // Subtle rhythm sparkle in sky so music feels alive
  const pulse = Math.abs(Math.sin(time * 6.2));
  if (pulse > 0.85) {
    ctx.fillStyle = 'rgba(244, 211, 94, 0.55)';
    ctx.fillRect(540, 22, 48, 48);
  }
}

/** Draw the 4-Bin Eco Sorting Station at the finish line! */
function drawEcoStation(
  ctx: CanvasRenderingContext2D,
  sx: number,
  time: number,
  stationSign: string
) {
  const x = Math.round(sx);
  if (x > CANVAS_W + 80 || x < -320) return;

  ctx.save();
  // Overhead checkered eco-banner arch
  ctx.fillStyle = '#8C6235';
  ctx.fillRect(x, GROUND_Y - 148, 12, 148);
  ctx.fillRect(x + 216, GROUND_Y - 148, 12, 148);

  // Banner board
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(x - 6, GROUND_Y - 160, 240, 38);
  ctx.fillStyle = '#3A7D54';
  ctx.fillRect(x - 2, GROUND_Y - 156, 232, 30);

  // Pennant flags
  const flagColors = ['#F4D35E', '#7AC48E', '#D96B43', '#FAFDF8'];
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = flagColors[i % flagColors.length];
    const sway = Math.round(Math.sin(time * 6 + i) * 2);
    ctx.fillRect(x + 12 + i * 26, GROUND_Y - 122 + sway, 18, 10);
  }

  // Sign text
  ctx.fillStyle = '#FEF8CF';
  ctx.font = 'bold 13px "Pixelify Sans", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(stationSign, x + 114, GROUND_Y - 136);

  // 4 colorful pixel eco bins lined up!
  const binCols = [
    { body: '#4E9467', lid: '#3A7D54', label: 'ORG' },
    { body: '#F3D158', lid: '#D9AE34', label: 'REC' },
    { body: '#D96B43', lid: '#B44B27', label: 'B3' },
    { body: '#8B978E', lid: '#6B776E', label: 'RES' },
  ];
  binCols.forEach((b, idx) => {
    const bx = x + 22 + idx * 48;
    const by = GROUND_Y - 46;
    ctx.fillStyle = b.lid;
    ctx.fillRect(bx - 2, by, 38, 9);
    ctx.fillStyle = b.body;
    ctx.fillRect(bx, by + 9, 34, 37);
    ctx.strokeStyle = '#1E3124';
    ctx.lineWidth = 2;
    ctx.strokeRect(bx - 2, by, 38, 9);
    ctx.strokeRect(bx, by + 9, 34, 37);
    ctx.fillStyle = idx === 1 ? '#1E3124' : '#FAFDF8';
    ctx.font = 'bold 10px monospace';
    ctx.fillText(b.label, bx + 17, by + 31);
  });

  ctx.restore();
}

export function PlatformerGame({
  progress,
  t,
  onCompleteRun,
  onOpenVolunteer,
  onOpenGuide,
}: PlatformerGameProps) {
  const [phase, setPhase] = useState<GamePhase>('TITLE');
  const [muted, setMuted] = useState(false);
  const [hud, setHud] = useState<HudSnapshot>({
    hearts: 3,
    progressPct: 0,
    collectedCount: 1,
    dodgedCount: 0,
    lastPickupLabel: '',
  });

  // Sorting finale state
  const [sortQueue, setSortQueue] = useState<SortingItem[]>([]);
  const [sortIndex, setSortIndex] = useState(0);
  const [sortSelection, setSortSelection] = useState<WasteBinId | null>(null);
  const [sortCorrectCount, setSortCorrectCount] = useState(0);
  const [finalStats, setFinalStats] = useState<{
    stars: number;
    badge: BadgeId;
    collectedTotal: number;
    dodgedTotal: number;
    sortedCorrect: number;
    sortedTotal: number;
    reachedStation: boolean;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;
  const tRef = useRef(t);
  tRef.current = t;
  const pt = t.platformer;

  // Mutable 60fps engine state stored in a ref
  const engineRef = useRef({
    phase: 'TITLE' as GamePhase,
    time: 0,
    introTime: 0,
    introPickedUp: false,
    starterItem: SANDBOX_ITEMS[0],
    scrollX: 0,
    speed: 245,
    playerY: GROUND_Y - STAND_H,
    playerVy: 0,
    jumpsUsed: 0,
    onGround: true,
    coyoteTimer: 0,
    jumpBuffer: 0,
    duckHeld: false,
    hearts: 3,
    invulnTimer: 0,
    shakeTimer: 0,
    finishing: false,
    finishTimer: 0,
    dodgedCount: 0,
    collectedItems: [] as SortingItem[],
    obstacles: [] as ObstacleEntity[],
    platforms: [] as PlatformEntity[],
    pickups: [] as TrashPickupEntity[],
    particles: [] as Particle[],
    lastHudSync: 0,
    lastPickupLabel: '',
  });

  const getLocalizedItem = useCallback(
    (item: SortingItem) => {
      const loc = t.learn.sandboxItems[item.id];
      return {
        name: loc?.name ?? item.name,
        tip: loc?.tip ?? item.tip,
      };
    },
    [t]
  );

  // Always stop funky music on unmount!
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

  const spawnBurst = (
    x: number,
    y: number,
    color: string,
    count: number,
    label?: string
  ) => {
    const eng = engineRef.current;
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 45 + Math.random() * 110;
      eng.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 45,
        life: 0.55 + Math.random() * 0.25,
        maxLife: 0.8,
        size: 4 + Math.floor(Math.random() * 3),
        color,
      });
    }
    if (label) {
      eng.particles.push({
        x,
        y: y - 14,
        vx: 0,
        vy: -42,
        life: 0.95,
        maxLife: 0.95,
        size: 12,
        color,
        text: label,
      });
    }
  };

  const enterSortingFinale = useCallback(
    (reachedStation: boolean) => {
      const eng = engineRef.current;
      eng.phase = 'SORTING';
      funkMusic.setMode('sort');

      // Deduplicate collected items by ID, ensuring 4–6 items for a satisfying sorting finale
      const uniqueMap = new Map<string, SortingItem>();
      eng.collectedItems.forEach((it) => {
        if (!uniqueMap.has(it.id)) uniqueMap.set(it.id, it);
      });
      const queue = Array.from(uniqueMap.values()).slice(0, 6);
      if (queue.length < 4) {
        for (const fallback of shuffleItems(SANDBOX_ITEMS)) {
          if (!uniqueMap.has(fallback.id)) {
            uniqueMap.set(fallback.id, fallback);
            queue.push(fallback);
          }
          if (queue.length >= 4) break;
        }
      }

      setSortQueue(queue);
      setSortIndex(0);
      setSortSelection(null);
      setSortCorrectCount(0);
      setFinalStats({
        stars: 0,
        badge: 'cautionary_callout',
        collectedTotal: eng.collectedItems.length,
        dodgedTotal: eng.dodgedCount,
        sortedCorrect: 0,
        sortedTotal: queue.length,
        reachedStation,
      });
      setPhase('SORTING');
    },
    []
  );

  const startNewRun = useCallback((skipIntro = false) => {
    const starter = SANDBOX_ITEMS[Math.floor(Math.random() * SANDBOX_ITEMS.length)];
    const { obstacles, platforms, pickups } = buildCourse(starter);
    const eng = engineRef.current;

    eng.starterItem = starter;
    eng.time = 0;
    eng.introTime = 0;
    eng.introPickedUp = skipIntro;
    eng.scrollX = 0;
    eng.speed = 248;
    eng.playerY = GROUND_Y - STAND_H;
    eng.playerVy = 0;
    eng.jumpsUsed = 0;
    eng.onGround = true;
    eng.coyoteTimer = 0;
    eng.jumpBuffer = 0;
    eng.duckHeld = false;
    eng.hearts = 3;
    eng.invulnTimer = 0;
    eng.shakeTimer = 0;
    eng.finishing = false;
    eng.finishTimer = 0;
    eng.dodgedCount = 0;
    eng.collectedItems = skipIntro ? [starter] : [];
    eng.obstacles = obstacles;
    eng.platforms = platforms;
    eng.pickups = pickups;
    eng.particles = [];
    eng.lastHudSync = 0;
    const starterLocName = tRef.current.learn.sandboxItems[starter.id]?.name ?? starter.name;
    eng.lastPickupLabel = skipIntro ? starterLocName : '';

    const nextPhase: GamePhase = skipIntro ? 'PLAYING' : 'INTRO';
    eng.phase = nextPhase;

    setHud({
      hearts: 3,
      progressPct: 0,
      collectedCount: skipIntro ? 1 : 0,
      dodgedCount: 0,
      lastPickupLabel: skipIntro ? starterLocName : '',
    });
    setFinalStats(null);
    setPhase(nextPhase);

    // Start funky music right inside the click user-gesture!
    funkMusic.start('run', mutedRef.current);
  }, []);

  const skipIntroToPlay = useCallback(() => {
    const eng = engineRef.current;
    if (eng.phase !== 'INTRO') return;
    if (!eng.introPickedUp) {
      eng.introPickedUp = true;
      eng.collectedItems = [eng.starterItem];
      soundFx.pickupTrash(mutedRef.current);
    }
    const starterLocName =
      tRef.current.learn.sandboxItems[eng.starterItem.id]?.name ?? eng.starterItem.name;
    eng.phase = 'PLAYING';
    setHud((prev) => ({
      ...prev,
      collectedCount: eng.collectedItems.length,
      lastPickupLabel: starterLocName,
    }));
    setPhase('PLAYING');
  }, []);

  const triggerJump = useCallback(() => {
    const eng = engineRef.current;
    if (eng.phase !== 'PLAYING' || eng.finishing) return;
    eng.jumpBuffer = 0.12;
  }, []);

  const setDucking = useCallback((active: boolean) => {
    const eng = engineRef.current;
    eng.duckHeld = active;
    if (active && eng.phase === 'PLAYING' && !eng.onGround && eng.playerVy < 320) {
      // Snappy fast-fall when pressing down mid-air!
      eng.playerVy = Math.max(eng.playerVy, 420);
    }
  }, []);

  // Keyboard controls for platforming & sorting
  const handleSelectSortBin = useCallback(
    (binId: WasteBinId) => {
      if (phase !== 'SORTING' || sortSelection !== null) return;
      const current = sortQueue[sortIndex];
      if (!current) return;

      const isRight = binId === current.correctBin;
      setSortSelection(binId);
      if (isRight) {
        setSortCorrectCount((c) => c + 1);
        soundFx.goodChoice(mutedRef.current);
      } else {
        soundFx.badChoice(mutedRef.current);
      }
    },
    [phase, sortIndex, sortQueue, sortSelection]
  );

  const handleNextSortItem = useCallback(() => {
    if (phase !== 'SORTING' || sortSelection === null) return;
    if (sortIndex + 1 < sortQueue.length) {
      setSortIndex((idx) => idx + 1);
      setSortSelection(null);
      return;
    }

    // All collected items sorted! Compute 0..5 Eco Star Score
    const total = sortQueue.length;
    const correct = sortCorrectCount;
    const reachedStation = finalStats?.reachedStation ?? true;
    const accuracyRatio = total > 0 ? correct / total : 0;

    let stars = Math.round(accuracyRatio * 4) + (reachedStation ? 1 : 0);
    stars = Math.max(0, Math.min(5, stars));
    const earnedBadge: BadgeId = stars >= 4 ? 'eco_guardian' : 'cautionary_callout';

    if (stars >= 4) {
      soundFx.victoryBadge(mutedRef.current);
    } else {
      soundFx.cautionBadge(mutedRef.current);
    }
    onCompleteRun(stars, earnedBadge);

    setFinalStats({
      stars,
      badge: earnedBadge,
      collectedTotal: engineRef.current.collectedItems.length,
      dodgedTotal: engineRef.current.dodgedCount,
      sortedCorrect: correct,
      sortedTotal: total,
      reachedStation,
    });
    engineRef.current.phase = 'RESULTS';
    setPhase('RESULTS');
  }, [
    finalStats?.reachedStation,
    onCompleteRun,
    phase,
    sortCorrectCount,
    sortIndex,
    sortQueue.length,
    sortSelection,
  ]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phase === 'PLAYING') {
        if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
          e.preventDefault();
          if (!e.repeat) triggerJump();
        } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
          e.preventDefault();
          setDucking(true);
        }
      } else if (phase === 'INTRO') {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          skipIntroToPlay();
        }
      } else if (phase === 'SORTING') {
        if (sortSelection === null) {
          const map: Record<string, WasteBinId> = {
            Digit1: 'organic',
            Digit2: 'recyclable',
            Digit3: 'b3',
            Digit4: 'residual',
          };
          const chosen = map[e.code];
          if (chosen) {
            e.preventDefault();
            handleSelectSortBin(chosen);
          }
        } else if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          handleNextSortItem();
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowDown' || e.code === 'KeyS') {
        setDucking(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [
    handleNextSortItem,
    handleSelectSortBin,
    phase,
    setDucking,
    skipIntroToPlay,
    sortSelection,
    triggerJump,
  ]);

  // Main 60fps Canvas Loop for INTRO, PLAYING, and KO background freeze
  useEffect(() => {
    if (phase !== 'INTRO' && phase !== 'PLAYING' && phase !== 'KO') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTs = performance.now();

    const step = (ts: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (ts - lastTs) / 1000));
      lastTs = ts;
      const eng = engineRef.current;
      eng.time += dt;

      ctx.imageSmoothingEnabled = false;

      // -------------------- INTRO CUTSCENE --------------------
      if (eng.phase === 'INTRO') {
        eng.introTime += dt;
        const tSec = eng.introTime;

        drawParallaxWorld(ctx, 0, eng.time);

        // Distant decorative litter silhouettes down the road so the player sees the mission
        drawCanvasTrashIcon(ctx, 'pet-bottle', 430, GROUND_Y - 12, 1.8);
        drawCanvasTrashIcon(ctx, 'cardboard-box', 520, GROUND_Y - 11, 1.8);
        drawCanvasTrashIcon(ctx, 'used-battery', 585, GROUND_Y - 11, 1.8);

        // Starter trash sitting on the road at x = 236
        const trashX = 236;
        const trashY = GROUND_Y - 14;

        // Raka walks in 0..1.1s, bends & picks up 1.1..2.3s, cheers & points 2.3..4.1s
        let rakaX = 24;
        let bend = 0;
        let celebrating = false;

        if (tSec < 1.15) {
          const p = tSec / 1.15;
          rakaX = 24 + p * 172;
        } else if (tSec < 2.25) {
          rakaX = 196;
          const local = (tSec - 1.15) / 1.1;
          bend = local < 0.5 ? local * 2 : (1 - local) * 2;
          if (local >= 0.45 && !eng.introPickedUp) {
            eng.introPickedUp = true;
            eng.collectedItems = [eng.starterItem];
            const starterLocName =
              tRef.current.learn.sandboxItems[eng.starterItem.id]?.name ?? eng.starterItem.name;
            eng.lastPickupLabel = starterLocName;
            soundFx.pickupTrash(mutedRef.current);
            spawnBurst(trashX, trashY - 6, '#F4D35E', 12, `+1 ${starterLocName}!`);
            setHud((h) => ({
              ...h,
              collectedCount: 1,
              lastPickupLabel: starterLocName,
            }));
          }
        } else {
          rakaX = 196;
          celebrating = tSec < 3.1;
        }

        // Draw starter trash until picked up
        if (!eng.introPickedUp) {
          // Glowing pickup ring
          const glow = 12 + Math.sin(eng.time * 8) * 3;
          ctx.fillStyle = 'rgba(244, 211, 94, 0.35)';
          ctx.beginPath();
          ctx.arc(trashX, trashY, glow, 0, Math.PI * 2);
          ctx.fill();
          drawCanvasTrashIcon(ctx, eng.starterItem.id, trashX, trashY, 2.2);
        }

        // Exclamation pop when spotting the trash
        if (tSec > 0.95 && tSec < 1.65) {
          ctx.fillStyle = '#FEF8CF';
          ctx.fillRect(rakaX + 8, GROUND_Y - STAND_H - 32, 22, 22);
          ctx.strokeStyle = '#1E3124';
          ctx.lineWidth = 2;
          ctx.strokeRect(rakaX + 8, GROUND_Y - STAND_H - 32, 22, 22);
          ctx.fillStyle = '#D96B43';
          ctx.font = 'bold 16px "Pixelify Sans", monospace';
          ctx.textAlign = 'center';
          ctx.fillText('!', rakaX + 19, GROUND_Y - STAND_H - 16);
        }

        drawKikoOnCanvas(ctx, rakaX - 32, GROUND_Y - 56, eng.time);
        drawRakaOnCanvas(ctx, rakaX, GROUND_Y - STAND_H, {
          ducking: false,
          onGround: true,
          runTime: tSec < 1.15 ? eng.time : 0,
          bendProgress: bend,
          bagCount: eng.collectedItems.length,
          celebrating,
        });

        // Update & draw intro particles
        for (let i = eng.particles.length - 1; i >= 0; i--) {
          const pt = eng.particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.life -= dt;
          if (pt.life <= 0) {
            eng.particles.splice(i, 1);
            continue;
          }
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

        // Crisp dialogue caption bar during intro
        const curPt = tRef.current.platformer;
        const starterLocName =
          tRef.current.learn.sandboxItems[eng.starterItem.id]?.name ?? eng.starterItem.name;
        ctx.fillStyle = 'rgba(30, 49, 36, 0.92)';
        ctx.fillRect(24, 18, CANVAS_W - 48, 56);
        ctx.strokeStyle = '#F4D35E';
        ctx.lineWidth = 2;
        ctx.strokeRect(24, 18, CANVAS_W - 48, 56);
        ctx.fillStyle = '#F4D35E';
        ctx.font = 'bold 13px "Pixelify Sans", monospace';
        ctx.textAlign = 'left';
        ctx.fillText(curPt.canvasSpeaker, 38, 38);
        ctx.fillStyle = '#FAFDF8';
        ctx.font = '13px "Pixelify Sans", monospace';
        const line =
          tSec < 2.2 ? curPt.canvasIntroLine1(starterLocName) : curPt.canvasIntroLine2;
        ctx.fillText(line, 38, 58, CANVAS_W - 76);

        if (tSec >= INTRO_DURATION) {
          eng.phase = 'PLAYING';
          setPhase('PLAYING');
        }

        rafId = requestAnimationFrame(step);
        return;
      }

      // -------------------- ACTIVE PLATFORMER --------------------
      if (eng.phase === 'PLAYING') {
        const progressRatio = Math.min(1, eng.scrollX / COURSE_LENGTH);
        const targetSpeed = eng.finishing ? 130 : 248 + progressRatio * 72;
        eng.speed += (targetSpeed - eng.speed) * Math.min(1, dt * 6);

        if (!eng.finishing) {
          eng.scrollX += eng.speed * dt;
          if (eng.scrollX >= COURSE_LENGTH) {
            eng.finishing = true;
            eng.finishTimer = 0;
            soundFx.reachStation(mutedRef.current);
            spawnBurst(
              PLAYER_X + 20,
              eng.playerY,
              '#F4D35E',
              18,
              tRef.current.platformer.canvasStationToast
            );
          }
        } else {
          eng.finishTimer += dt;
          if (eng.finishTimer < 0.7) {
            eng.scrollX += 90 * dt;
          }
          if (eng.finishTimer >= 1.35) {
            enterSortingFinale(true);
            return;
          }
        }

        if (eng.invulnTimer > 0) eng.invulnTimer = Math.max(0, eng.invulnTimer - dt);
        if (eng.shakeTimer > 0) eng.shakeTimer = Math.max(0, eng.shakeTimer - dt);
        if (eng.jumpBuffer > 0) eng.jumpBuffer = Math.max(0, eng.jumpBuffer - dt);
        if (eng.onGround) {
          eng.coyoteTimer = 0.095;
          eng.jumpsUsed = 0;
        } else {
          eng.coyoteTimer = Math.max(0, eng.coyoteTimer - dt);
        }

        // Handle buffered jump & double jump
        if (eng.jumpBuffer > 0 && !eng.finishing) {
          if (eng.coyoteTimer > 0) {
            eng.playerVy = JUMP_VY;
            eng.onGround = false;
            eng.coyoteTimer = 0;
            eng.jumpsUsed = 1;
            eng.jumpBuffer = 0;
            soundFx.jump(mutedRef.current, false);
            spawnBurst(PLAYER_X + 14, eng.playerY + STAND_H, '#FAFDF8', 6);
          } else if (eng.jumpsUsed < 2) {
            eng.playerVy = DOUBLE_JUMP_VY;
            eng.jumpsUsed = 2;
            eng.jumpBuffer = 0;
            soundFx.jump(mutedRef.current, true);
            spawnBurst(PLAYER_X + 14, eng.playerY + STAND_H - 6, '#F4D35E', 8, '2×');
          }
        }

        const isDucking = eng.duckHeld && eng.onGround && !eng.finishing;
        const currH = isDucking ? DUCK_H : STAND_H;

        // Vertical physics & platform landing
        const prevBottom = eng.playerY + STAND_H;
        eng.playerVy += GRAVITY * dt;
        eng.playerY += eng.playerVy * dt;

        let landed = false;

        // Check elevated bamboo platforms (one-way top landing)
        if (eng.playerVy >= 0) {
          for (const plat of eng.platforms) {
            const sx = plat.x - eng.scrollX;
            const playerLeft = PLAYER_X + 4;
            const playerRight = PLAYER_X + PLAYER_W - 4;
            if (playerRight > sx && playerLeft < sx + plat.w) {
              const nextBottom = eng.playerY + STAND_H;
              if (prevBottom <= plat.y + 8 && nextBottom >= plat.y) {
                eng.playerY = plat.y - STAND_H;
                eng.playerVy = 0;
                landed = true;
                break;
              }
            }
          }
        }

        // Ground collision
        if (!landed && eng.playerY + STAND_H >= GROUND_Y) {
          eng.playerY = GROUND_Y - STAND_H;
          eng.playerVy = 0;
          landed = true;
        }
        eng.onGround = landed;

        // Player hitbox (slightly inset for fair arcade feel)
        const pTop = eng.playerY + (STAND_H - currH) + 5;
        const pBottom = eng.playerY + STAND_H - 3;
        const pLeft = PLAYER_X + 6;
        const pRight = PLAYER_X + PLAYER_W - 5;

        // Update moving obstacles & collisions
        for (const obs of eng.obstacles) {
          if (obs.speedExtra > 0) {
            obs.x -= obs.speedExtra * dt;
          }
          if (obs.kind === 'bag_gust') {
            obs.y = obs.baseY + Math.sin(eng.time * 4.5 + obs.phase) * 10;
          }

          const sx = obs.x - eng.scrollX;
          if (!obs.passed && sx + obs.w < PLAYER_X) {
            obs.passed = true;
            if (!obs.hit) eng.dodgedCount += 1;
          }

          // Check AABB collision with forgiving margins
          if (eng.invulnTimer <= 0 && !eng.finishing && !obs.hit) {
            const padX = obs.kind === 'oil' ? 8 : 5;
            const padY = obs.kind === 'banner' ? 4 : 5;
            const oLeft = sx + padX;
            const oRight = sx + obs.w - padX;
            const oTop = obs.y + padY;
            const oBottom = obs.y + obs.h - 2;

            if (pRight > oLeft && pLeft < oRight && pBottom > oTop && pTop < oBottom) {
              obs.hit = true;
              eng.hearts = Math.max(0, eng.hearts - 1);
              eng.invulnTimer = 1.35;
              eng.shakeTimer = 0.28;
              soundFx.bonkObstacle(mutedRef.current);
              spawnBurst(
                PLAYER_X + 16,
                pTop + 10,
                '#D96B43',
                12,
                tRef.current.platformer.canvasOuchToast
              );

              if (eng.hearts <= 0) {
                eng.phase = 'KO';
                setHud({
                  hearts: 0,
                  progressPct: Math.round((eng.scrollX / COURSE_LENGTH) * 100),
                  collectedCount: eng.collectedItems.length,
                  dodgedCount: eng.dodgedCount,
                  lastPickupLabel: eng.lastPickupLabel,
                });
                setPhase('KO');
              }
            }
          }
        }

        // Check trash pickups!
        for (const pk of eng.pickups) {
          if (pk.collected) continue;
          const sx = pk.x - eng.scrollX;
          const sy = pk.baseY + Math.sin(eng.time * 5 + pk.phase) * 5;
          pk.y = sy;

          const distX = Math.abs(sx - (PLAYER_X + PLAYER_W / 2));
          const distY = Math.abs(sy - (pTop + (pBottom - pTop) / 2));
          if (distX < 28 && distY < 32) {
            pk.collected = true;
            eng.collectedItems.push(pk.item);
            const locItemName = tRef.current.learn.sandboxItems[pk.item.id]?.name ?? pk.item.name;
            eng.lastPickupLabel = locItemName;
            soundFx.pickupTrash(mutedRef.current);
            spawnBurst(sx, sy, '#F4D35E', 10, `+${locItemName}`);
          }
        }

        // Update particles
        for (let i = eng.particles.length - 1; i >= 0; i--) {
          const pt = eng.particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          if (!pt.text) pt.vy += 260 * dt;
          pt.life -= dt;
          if (pt.life <= 0) eng.particles.splice(i, 1);
        }

        // Throttled HUD React sync (every ~120ms)
        if (eng.time - eng.lastHudSync > 0.12) {
          eng.lastHudSync = eng.time;
          setHud({
            hearts: eng.hearts,
            progressPct: Math.min(100, Math.round((eng.scrollX / COURSE_LENGTH) * 100)),
            collectedCount: eng.collectedItems.length,
            dodgedCount: eng.dodgedCount,
            lastPickupLabel: eng.lastPickupLabel,
          });
        }
      }

      // -------------------- RENDER SCENE --------------------
      ctx.save();
      if (eng.shakeTimer > 0) {
        const mag = 5 * (eng.shakeTimer / 0.28);
        ctx.translate(
          Math.round((Math.random() - 0.5) * mag * 2),
          Math.round((Math.random() - 0.5) * mag * 2)
        );
      }

      drawParallaxWorld(ctx, eng.scrollX, eng.time);

      // Draw Finish Line Eco Station
      drawEcoStation(
        ctx,
        COURSE_LENGTH + 210 - eng.scrollX,
        eng.time,
        tRef.current.platformer.canvasStationSign
      );

      // Draw Elevated Bamboo Platforms
      for (const plat of eng.platforms) {
        const sx = Math.round(plat.x - eng.scrollX);
        if (sx + plat.w < -20 || sx > CANVAS_W + 20) continue;
        // Support bamboo stilts
        ctx.fillStyle = '#8C6235';
        ctx.fillRect(sx + 8, plat.y + plat.h, 6, GROUND_Y - (plat.y + plat.h));
        ctx.fillRect(sx + plat.w - 14, plat.y + plat.h, 6, GROUND_Y - (plat.y + plat.h));
        // Deck top
        ctx.fillStyle = '#6DB47E';
        ctx.fillRect(sx, plat.y, plat.w, 6);
        ctx.fillStyle = '#B89158';
        ctx.fillRect(sx, plat.y + 6, plat.w, plat.h - 6);
        ctx.strokeStyle = '#1E3124';
        ctx.lineWidth = 2;
        ctx.strokeRect(sx, plat.y, plat.w, plat.h);
      }

      // Draw Obstacles
      for (const obs of eng.obstacles) {
        const sx = Math.round(obs.x - eng.scrollX);
        if (sx + obs.w < -40 || sx > CANVAS_W + 40) continue;

        if (obs.kind === 'oil') {
          ctx.fillStyle = '#1E293B';
          ctx.fillRect(sx, obs.y + 3, obs.w, obs.h - 3);
          ctx.fillRect(sx + 6, obs.y, obs.w - 12, obs.h);
          // Iridescent slick sheen
          ctx.fillStyle = '#6366F1';
          ctx.fillRect(sx + 10, obs.y + 3, 14, 3);
          ctx.fillStyle = '#2DD4BF';
          ctx.fillRect(sx + obs.w - 26, obs.y + 5, 14, 3);
        } else if (obs.kind === 'barrel') {
          // Animated burning trash barrel
          const flick = Math.floor(eng.time * 14 + obs.phase) % 2;
          // Fire on top
          ctx.fillStyle = '#EA580C';
          ctx.fillRect(sx + 4, obs.y - 10 - flick * 3, obs.w - 8, 16);
          ctx.fillStyle = '#FACC15';
          ctx.fillRect(sx + 9, obs.y - 4 - flick * 2, obs.w - 18, 10);
          // Barrel drum
          ctx.fillStyle = '#7C2D12';
          ctx.fillRect(sx, obs.y + 4, obs.w, obs.h - 4);
          ctx.fillStyle = '#B44B27';
          ctx.fillRect(sx + 4, obs.y + 10, obs.w - 8, 12);
          ctx.fillRect(sx + 4, obs.y + 28, obs.w - 8, 12);
          ctx.strokeStyle = '#1E3124';
          ctx.lineWidth = 2;
          ctx.strokeRect(sx, obs.y + 4, obs.w, obs.h - 4);
        } else if (obs.kind === 'tire') {
          const rot = Math.floor(eng.time * 16) % 2;
          ctx.fillStyle = '#1F2937';
          ctx.fillRect(sx + 4, obs.y, obs.w - 8, obs.h);
          ctx.fillRect(sx, obs.y + 4, obs.w, obs.h - 8);
          ctx.fillStyle = '#9CA3AF';
          ctx.fillRect(sx + 10, obs.y + 10, obs.w - 20, obs.h - 20);
          // Rolling tread ticks
          ctx.fillStyle = '#4B5563';
          if (rot === 0) {
            ctx.fillRect(sx + 14, obs.y + 2, 6, 4);
            ctx.fillRect(sx + 14, obs.y + obs.h - 6, 6, 4);
          } else {
            ctx.fillRect(sx + 2, obs.y + 14, 4, 6);
            ctx.fillRect(sx + obs.w - 6, obs.y + 14, 4, 6);
          }
        } else if (obs.kind === 'crate') {
          ctx.fillStyle = '#C48F55';
          ctx.fillRect(sx, obs.y, obs.w, obs.h);
          ctx.fillStyle = '#8C6235';
          ctx.fillRect(sx + 4, obs.y + 4, obs.w - 8, 5);
          ctx.fillRect(sx + 4, obs.y + obs.h - 9, obs.w - 8, 5);
          // Orange warning stripe
          ctx.fillStyle = '#EA580C';
          ctx.fillRect(sx + 8, obs.y + 14, obs.w - 16, 10);
          ctx.fillStyle = '#FFFBEB';
          ctx.fillRect(sx + 14, obs.y + 16, 10, 6);
          ctx.strokeStyle = '#1E3124';
          ctx.lineWidth = 2;
          ctx.strokeRect(sx, obs.y, obs.w, obs.h);
        } else if (obs.kind === 'banner') {
          // Bamboo posts + hanging low banner (DUCK!)
          ctx.fillStyle = '#7A5233';
          ctx.fillRect(sx - 4, obs.y - 26, 6, GROUND_Y - (obs.y - 26));
          ctx.fillRect(sx + obs.w - 2, obs.y - 26, 6, GROUND_Y - (obs.y - 26));
          ctx.fillStyle = '#D96B43';
          ctx.fillRect(sx, obs.y, obs.w, obs.h);
          ctx.fillStyle = '#FEF8CF';
          ctx.fillRect(sx + 6, obs.y + 8, obs.w - 12, obs.h - 16);
          ctx.strokeStyle = '#1E3124';
          ctx.lineWidth = 2;
          ctx.strokeRect(sx, obs.y, obs.w, obs.h);
          ctx.fillStyle = '#9A3412';
          ctx.font = 'bold 11px "Pixelify Sans", monospace';
          ctx.textAlign = 'center';
          ctx.fillText(tRef.current.platformer.canvasDuckSign, sx + obs.w / 2, obs.y + 27);
        } else if (obs.kind === 'bag_gust') {
          // Swirling plastic bag wind gust
          const oy = Math.round(obs.y);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.fillRect(sx + 4, oy + 4, obs.w - 8, obs.h - 8);
          ctx.fillRect(sx, oy + 8, 8, 12);
          ctx.fillRect(sx + obs.w - 8, oy + 2, 8, 10);
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 2;
          ctx.strokeRect(sx + 4, oy + 4, obs.w - 8, obs.h - 8);
          // Wind streaks
          ctx.fillStyle = '#94A3B8';
          ctx.fillRect(sx + obs.w + 4, oy + 8, 14, 2);
          ctx.fillRect(sx + obs.w + 8, oy + 18, 10, 2);
        }
      }

      // Draw Collectible Trash Pickups
      for (const pk of eng.pickups) {
        if (pk.collected) continue;
        const sx = Math.round(pk.x - eng.scrollX);
        if (sx < -30 || sx > CANVAS_W + 30) continue;
        const sy = Math.round(pk.y);

        // Glowing golden-mint sparkle halo
        const pulse = 15 + Math.sin(eng.time * 7 + pk.phase) * 3;
        ctx.fillStyle = 'rgba(244, 211, 94, 0.36)';
        ctx.beginPath();
        ctx.arc(sx, sy, pulse, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A7D54';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        drawCanvasTrashIcon(ctx, pk.item.id, sx, sy, 1.9);
      }

      // Draw Kiko & Raka
      const isDucking = eng.duckHeld && eng.onGround && !eng.finishing;
      drawKikoOnCanvas(ctx, PLAYER_X - 30, eng.playerY - 6, eng.time);
      drawRakaOnCanvas(
        ctx,
        PLAYER_X,
        isDucking ? eng.playerY + (STAND_H - DUCK_H) : eng.playerY,
        {
          ducking: isDucking,
          onGround: eng.onGround,
          runTime: eng.time,
          bagCount: eng.collectedItems.length,
          hurtBlink: eng.invulnTimer > 0,
          celebrating: eng.finishing,
        }
      );

      // Draw Particles & Floating Pickups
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

      ctx.restore();

      if (eng.phase === 'PLAYING') {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [enterSortingFinale, phase]);

  const currentSortItem = useMemo(
    () => (phase === 'SORTING' ? sortQueue[sortIndex] ?? null : null),
    [phase, sortIndex, sortQueue]
  );

  // ==================== RENDER ====================
  return (
    <div className="pixel-window bg-[#FAFDF8] font-pixel overflow-hidden">
      {/* Cartridge Top Chrome Bar */}
      <div className="bg-[#1E3124] text-[#FAFDF8] px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <PixelEcoMotif type="sunflower" size={20} />
          <span className="font-bold text-xs sm:text-sm text-[#F4D35E] truncate">
            {pt.chromeTitle}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {phase === 'PLAYING' && (
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-[#2B4333] border border-[#4E9467] text-xs tabular-nums">
              <Trash2 className="w-3.5 h-3.5 text-[#F4D35E]" />
              <span>{pt.collectedHud(hud.collectedCount)}</span>
            </div>
          )}

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? pt.musicOff : pt.musicOn}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 min-h-[34px] text-xs font-bold border-2 border-[#FAFDF8]/30 whitespace-nowrap cursor-pointer transition-colors ${
              muted
                ? 'bg-[#3A4D40] text-[#D7E4D3]'
                : 'bg-[#3A7D54] text-[#FEF8CF] hover:bg-[#4E9467]'
            }`}
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Music2 className="w-3.5 h-3.5" />}
            <span>{muted ? pt.musicOff : pt.musicOn}</span>
          </button>

          {phase !== 'TITLE' && (
            <button
              type="button"
              onClick={() => startNewRun(false)}
              className="inline-flex items-center gap-1 px-2.5 py-1 min-h-[34px] text-xs font-bold bg-[#F4D35E] text-[#1E3124] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{pt.restartBtn}</span>
            </button>
          )}
        </div>
      </div>

      {/* ==================== 1. TITLE SCREEN ==================== */}
      {phase === 'TITLE' && (
        <div className="p-5 sm:p-8 bg-gradient-to-b from-[#E5F4E6] via-[#F4FBE9] to-[#FEFCE8]">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <p className="text-xs sm:text-sm font-bold text-[#2E6744] mb-1.5">{pt.titleKicker}</p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3124] leading-tight mb-3">
                {pt.titleHeading}
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#2F4536] leading-relaxed mb-5">
                {pt.titleBody}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 font-sans text-xs sm:text-sm">
                <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-3">
                  <p className="font-pixel font-bold text-[#1E3124] mb-1">{pt.keyboardTitle}</p>
                  <p className="text-[#3A5241]">{pt.keyboardJump}</p>
                  <p className="text-[#3A5241]">{pt.keyboardDuck}</p>
                </div>
                <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-3">
                  <p className="font-pixel font-bold text-[#1E3124] mb-1">{pt.touchTitle}</p>
                  <p className="text-[#3A5241]">{pt.touchBody}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => startNewRun(false)}
                  className="pixel-btn inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] text-base font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{pt.startBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="pixel-btn inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[50px] text-sm font-bold text-[#1E3124] bg-[#FAFDF8] hover:bg-[#FEF8CF] whitespace-nowrap cursor-pointer"
                >
                  <span>{pt.binsGuideBtn}</span>
                </button>
              </div>
            </div>

            {/* Illustrated Preview Card */}
            <div className="md:col-span-5">
              <div className="bg-[#CFEBF5] border-[2.5px] border-[#1E3124] shadow-[4px_4px_0_#1E3124] p-5 text-center relative overflow-hidden">
                <div className="flex items-center justify-center gap-4 mb-4">
                  <PixelSandboxItemSvg itemId="pet-bottle" size={38} />
                  <PixelSandboxItemSvg itemId="banana-peel" size={38} />
                  <PixelSandboxItemSvg itemId="used-battery" size={38} />
                  <PixelSandboxItemSvg itemId="coffee-sachet" size={38} />
                </div>

                <div className="flex items-end justify-center gap-3 mb-4">
                  <KikoSprite mood="happy" size={44} />
                  <RakaSprite mood="happy" facing="right" size={88} />
                  <div className="flex flex-col items-center gap-1">
                    <PixelBinSvg bin="organic" size={38} />
                    <span className="text-[11px] font-bold text-[#1E3124]">
                      {pt.binsAheadLabel}
                    </span>
                  </div>
                </div>

                <div className="bg-[#1E3124] text-[#FEF8CF] px-3 py-2 text-xs flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5">
                    <Music2 className="w-3.5 h-3.5 text-[#F4D35E]" />
                    <span>{pt.bpmLabel}</span>
                  </span>
                  <span className="tabular-nums text-[#F4D35E]">
                    {pt.bestLabel(progress.bestScore)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 2. INTRO & PLATFORMER CANVAS ==================== */}
      {(phase === 'INTRO' || phase === 'PLAYING' || phase === 'KO') && (
        <div className="bg-[#E9F4E4]">
          {/* Live Gameplay HUD Strip */}
          <div className="px-3 sm:px-5 py-2.5 bg-[#FAFDF8] border-b-2 border-[#1E3124] flex flex-wrap items-center justify-between gap-3">
            {/* Hearts */}
            <div className="flex items-center gap-1.5" aria-label={`${hud.hearts} / 3`}>
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  className={`w-5 h-5 ${
                    i < hud.hearts
                      ? 'text-[#D96B43] fill-[#D96B43]'
                      : 'text-[#C2D1BF] fill-transparent'
                  }`}
                />
              ))}
            </div>

            {/* Distance to Eco Station Progress Bar */}
            <div className="flex-1 min-w-[150px] max-w-md flex items-center gap-2.5">
              <span className="text-xs font-bold text-[#2E6744] whitespace-nowrap">
                {phase === 'INTRO' ? pt.introCutsceneLabel : pt.toEcoBinsLabel}
              </span>
              <div className="flex-1 h-4 bg-[#E2F1DB] border-2 border-[#1E3124] relative overflow-hidden">
                <div
                  className="h-full bg-[#3A7D54] transition-all duration-150"
                  style={{ width: `${phase === 'INTRO' ? 4 : hud.progressPct}%` }}
                />
              </div>
              <span className="text-xs font-bold text-[#1E3124] tabular-nums w-9 text-right">
                {phase === 'INTRO' ? '0%' : `${hud.progressPct}%`}
              </span>
            </div>

            {/* Bag & Dodges Counter */}
            <div className="flex items-center gap-3 text-xs sm:text-sm font-bold tabular-nums">
              <span className="inline-flex items-center gap-1 text-[#2E6744]">
                <Trash2 className="w-4 h-4" />
                <span>{pt.bagLabel(hud.collectedCount)}</span>
              </span>
              <span className="text-[#5A7060]">{pt.dodgedLabel(hud.dodgedCount)}</span>
            </div>
          </div>

          {/* Crisp 640×360 Pixel Game Canvas */}
          <div className="relative w-full aspect-[16/9] bg-[#CFEBF5] select-none touch-none overflow-hidden">
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="w-full h-full block pixelated"
            />

            {/* Skip Intro button */}
            {phase === 'INTRO' && (
              <button
                type="button"
                onClick={skipIntroToPlay}
                className="absolute bottom-3 right-3 pixel-btn inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
              >
                <FastForward className="w-4 h-4" />
                <span>{pt.skipIntroBtn}</span>
              </button>
            )}

            {/* Knocked Out Overlay */}
            {phase === 'KO' && (
              <div className="absolute inset-0 bg-[#1E3124]/75 flex items-center justify-center p-4">
                <div className="bg-[#FAFDF8] border-[3px] border-[#1E3124] shadow-[5px_5px_0_#1E3124] max-w-md w-full p-5 sm:p-6 text-center">
                  <div className="flex justify-center mb-2">
                    <RakaSprite mood="worried" facing="right" size={64} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1E3124] mb-1">{pt.koTitle}</h3>
                  <p className="font-sans text-sm text-[#3A5241] mb-5">
                    {pt.koBody(hud.dodgedCount, hud.collectedCount)}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                    <button
                      type="button"
                      onClick={() => startNewRun(true)}
                      className="pixel-btn inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[46px] text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{pt.retryDashBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => enterSortingFinale(false)}
                      className="pixel-btn inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[46px] text-sm font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
                    >
                      <span>{pt.sortCollectedBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Dedicated Thumb-Friendly Touch & Click Controls Deck */}
          <div className="px-3 sm:px-5 py-3 bg-[#E2F1DB] border-t-2 border-[#1E3124] flex items-center justify-between gap-3">
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                setDucking(true);
              }}
              onPointerUp={() => setDucking(false)}
              onPointerLeave={() => setDucking(false)}
              onPointerCancel={() => setDucking(false)}
              disabled={phase !== 'PLAYING'}
              className="pixel-btn flex-1 sm:flex-none sm:w-44 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[54px] text-sm sm:text-base font-bold text-[#1E3124] bg-[#F4D35E] active:bg-[#D9AE34] disabled:opacity-50 touch-none select-none cursor-pointer"
            >
              <ArrowDown className="w-5 h-5" />
              <span>{pt.duckPad}</span>
            </button>

            <div className="hidden md:flex flex-col items-center text-center text-xs text-[#2F4536]">
              <span className="font-bold text-[#1E3124]">{pt.controlsHint}</span>
              {hud.lastPickupLabel && (
                <span className="text-[#2E6744] font-semibold">
                  {pt.lastPickedPrefix} {hud.lastPickupLabel}
                </span>
              )}
            </div>

            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                triggerJump();
              }}
              disabled={phase !== 'PLAYING'}
              className="pixel-btn flex-1 sm:flex-none sm:w-48 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[54px] text-sm sm:text-base font-bold text-white bg-[#3A7D54] active:bg-[#245336] disabled:opacity-50 touch-none select-none cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
              <span>{pt.jumpPad}</span>
            </button>
          </div>
        </div>
      )}

      {/* ==================== 3. ENDING BIN-SORTING FINALE ==================== */}
      {phase === 'SORTING' && currentSortItem && (
        <div className="p-5 sm:p-8 bg-gradient-to-b from-[#EAF7E6] to-[#FEFCE8]">
          {/* Finale Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b-2 border-[#1E3124]/20">
            <div>
              <p className="text-xs font-bold text-[#2E6744]">
                {finalStats?.reachedStation ? pt.sortReachedKicker : pt.sortBonusKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3124]">{pt.sortTitle}</h2>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm font-bold tabular-nums">
              <span className="px-3 py-1 bg-[#FAFDF8] border-2 border-[#1E3124]">
                {pt.sortItemCounter(sortIndex + 1, sortQueue.length)}
              </span>
              <span className="px-3 py-1 bg-[#E2F1DB] border-2 border-[#1E3124] text-[#2E6744]">
                {pt.sortCorrectCounter(sortCorrectCount)}
              </span>
            </div>
          </div>

          {/* Raka + Active Collected Trash Spotlight */}
          <div className="bg-[#FAFDF8] border-[2.5px] border-[#1E3124] shadow-[4px_4px_0_#BDD7B3] p-5 mb-6 flex flex-col sm:flex-row items-center gap-5">
            <div className="flex items-end gap-2 shrink-0">
              <RakaSprite
                mood={
                  sortSelection === null
                    ? 'thinking'
                    : sortSelection === currentSortItem.correctBin
                      ? 'happy'
                      : 'worried'
                }
                facing="right"
                size={76}
              />
              <KikoSprite
                mood={
                  sortSelection === null
                    ? 'thinking'
                    : sortSelection === currentSortItem.correctBin
                      ? 'happy'
                      : 'worried'
                }
                size={40}
              />
            </div>

            <div className="flex-1 flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
              <div className="w-20 h-20 bg-[#FEF8CF] border-2 border-[#1E3124] flex items-center justify-center shrink-0">
                <PixelSandboxItemSvg itemId={currentSortItem.id} size={56} />
              </div>

              <div>
                <p className="text-xs font-bold text-[#2E6744] mb-0.5">{pt.sortBackpackLabel}</p>
                <h3 className="text-xl sm:text-2xl font-bold text-[#1E3124]">
                  {getLocalizedItem(currentSortItem).name}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#4A6151]">
                  {currentSortItem.indonesianHint} · {pt.sortPrompt}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Eco Bin Choices */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5">
            {WASTE_CATEGORIES.map((cat, idx) => {
              const locCat = t.learn.categories[cat.id];
              const isChosen = sortSelection === cat.id;
              const isCorrectBin = cat.id === currentSortItem.correctBin;

              let stateClasses =
                'bg-[#FAFDF8] hover:bg-[#FEF8CF] border-[#1E3124] text-[#1E3124]';
              if (sortSelection !== null) {
                if (isCorrectBin) {
                  stateClasses = 'bg-[#DDF3E4] border-[#2E6744] text-[#1E3124] ring-2 ring-[#3A7D54]';
                } else if (isChosen) {
                  stateClasses = 'bg-[#FDE8E2] border-[#B44B27] text-[#7C2D12]';
                } else {
                  stateClasses = 'bg-[#F5F7F4] border-[#1E3124]/40 opacity-65';
                }
              }

              return (
                <button
                  key={cat.id}
                  type="button"
                  disabled={sortSelection !== null}
                  onClick={() => handleSelectSortBin(cat.id)}
                  className={`border-[2.5px] shadow-[3px_3px_0_#1E3124] p-3.5 sm:p-4 text-left flex flex-col items-center text-center gap-2 transition-all cursor-pointer disabled:cursor-default ${stateClasses}`}
                >
                  <div className="w-full flex items-center justify-between text-[11px] font-bold text-[#4A6151]">
                    <span>[{idx + 1}]</span>
                    <span>{locCat?.binLabel ?? cat.binLabel}</span>
                  </div>
                  <PixelBinSvg bin={cat.id} size={52} />
                  <div>
                    <p className="text-sm sm:text-base font-bold leading-tight">
                      {locCat?.name ?? cat.name}
                    </p>
                    <p className="font-sans text-[11px] text-[#4A6151] mt-0.5">
                      {cat.indonesianName}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Instant Feedback + Next Button */}
          {sortSelection !== null && (
            <div
              className={`border-[2.5px] p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                sortSelection === currentSortItem.correctBin
                  ? 'bg-[#DDF3E4] border-[#2E6744]'
                  : 'bg-[#FDF4F0] border-[#B44B27]'
              }`}
            >
              <div className="flex items-start gap-3">
                {sortSelection === currentSortItem.correctBin ? (
                  <CheckCircle2 className="w-6 h-6 text-[#2E6744] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-[#B44B27] shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-base font-bold text-[#1E3124]">
                    {sortSelection === currentSortItem.correctBin
                      ? pt.sortSpotOn
                      : `${pt.sortWrongPrefix} ${
                          t.learn.categories[currentSortItem.correctBin]?.binLabel ??
                          currentSortItem.correctBin
                        }!`}
                  </p>
                  <p className="font-sans text-sm text-[#2F4536] mt-0.5">
                    {getLocalizedItem(currentSortItem).tip}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextSortItem}
                className="pixel-btn inline-flex items-center justify-center gap-1.5 px-5 py-2.5 min-h-[46px] text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {sortIndex + 1 < sortQueue.length ? pt.sortNextBtn : pt.sortFinalScoreBtn}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ==================== 4. FINAL RESULTS & BADGE ==================== */}
      {phase === 'RESULTS' && finalStats && (
        <div className="p-6 sm:p-8 bg-gradient-to-b from-[#EAF7E6] via-[#FAFDF8] to-[#FEFCE8]">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <RakaSprite
                mood={finalStats.stars >= 4 ? 'happy' : 'worried'}
                facing="right"
                size={84}
              />
              {finalStats.badge === 'eco_guardian' ? (
                <EcoGuardianBadgeSvg size={82} unlocked={true} />
              ) : (
                <CautionaryBadgeSvg size={82} unlocked={true} />
              )}
              <KikoSprite mood={finalStats.stars >= 4 ? 'happy' : 'thinking'} size={46} />
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2E6744] mb-1">
              <Sparkles className="w-4 h-4 text-[#D9AE34]" />
              <span>
                {finalStats.badge === 'eco_guardian' ? pt.badgeEcoGuardian : pt.badgeWakeUp}
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3124] mb-2">
              {finalStats.stars >= 4 ? pt.resultsGoodTitle : pt.resultsBadTitle}
            </h2>

            <p className="font-sans text-sm sm:text-base text-[#3A5241] mb-6">
              {finalStats.stars >= 4 ? pt.resultsGoodBody : pt.resultsBadBody}
            </p>

            {/* Run Summary Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 tabular-nums">
              <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-3">
                <p className="text-xs text-[#4A6151]">{pt.statEcoScore}</p>
                <p className="text-2xl font-bold text-[#2E6744]">{finalStats.stars} / 5</p>
              </div>
              <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-3">
                <p className="text-xs text-[#4A6151]">{pt.statTrashPicked}</p>
                <p className="text-2xl font-bold text-[#1E3124]">{finalStats.collectedTotal}</p>
              </div>
              <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-3">
                <p className="text-xs text-[#4A6151]">{pt.statDodged}</p>
                <p className="text-2xl font-bold text-[#1E3124]">{finalStats.dodgedTotal}</p>
              </div>
              <div className="bg-[#FAFDF8] border-2 border-[#1E3124] p-3">
                <p className="text-xs text-[#4A6151]">{pt.statBinsSorted}</p>
                <p className="text-2xl font-bold text-[#1E3124]">
                  {finalStats.sortedCorrect}/{finalStats.sortedTotal}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => startNewRun(false)}
                className="pixel-btn inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{pt.playAgainBtn}</span>
              </button>

              <button
                type="button"
                onClick={onOpenVolunteer}
                className="pixel-btn inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
              >
                <span>{pt.joinCleanupBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
