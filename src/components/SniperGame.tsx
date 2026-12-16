import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Crosshair,
  Eye,
  EyeOff,
  ZoomIn,
  ZoomOut,
  Volume2,
  VolumeX,
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Heart,
  HeartHandshake,
  ShieldAlert,
  Target,
  Hand,
  MousePointerClick,
} from 'lucide-react';
import {
  SNIPER_MISSIONS,
  type SniperMission,
  type SniperNpcDef,
} from '../data/sniperData';
import type { TranslationBundle } from '../i18n';
import {
  RakaSprite,
  KikoSprite,
  EcoGuardianBadgeSvg,
  CautionaryBadgeSvg,
} from './Sprites';
import { SniperNpcSprite, type NpcVisualState } from './SniperSprites';
import { PixelCanvasImage } from './PixelCanvasImage';
import { PixelEcoMotif } from './EcoDecorations';
import { soundFx } from '../utils/sound';
import type { BadgeId, PlayerProgress } from '../utils/storage';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'MISSION_DEBRIEF' | 'ENDING';

interface ImpactFx {
  id: number;
  x: number;
  y: number;
  kind: 'hit' | 'friendly' | 'miss';
  label: string;
}

interface MissionRecord {
  missionId: string;
  missionNumber: number;
  title: string;
  offendersTotal: number;
  offendersCaught: number;
  friendlyHits: number;
  shotsFired: number;
  passed: boolean;
  caughtNpcIds: string[];
  caughtDetails: { codename: string; actionTag: string; ecoFact: string }[];
}

interface SniperGameProps {
  progress: PlayerProgress;
  t: TranslationBundle;
  onCompleteRun: (score: number, badge: BadgeId) => void;
  onOpenVolunteer: () => void;
  onOpenGuide: () => void;
}

const GAME_PIXEL_WIDTH = 300;
const MAX_HEARTS = 3;
const BASE_NPC_WIDTH_PCT = 8.8;
const NPC_HEIGHT_RATIO = (42 / 46) * (16 / 9);

function getNpcPositionAtTime(
  npc: SniperNpcDef,
  idx: number,
  timeSec: number,
  state: NpcVisualState
): { x: number; facing: 'left' | 'right' } {
  if (!npc.patrolSpan || state === 'reformed') {
    return { x: npc.x, facing: npc.facing };
  }
  const speed = npc.patrolSpeed ?? 0.7;
  const phase = timeSec * speed + idx * 1.4;
  const offset = Math.sin(phase) * npc.patrolSpan;
  const velocity = Math.cos(phase);
  return {
    x: Math.max(8, Math.min(92, npc.x + offset)),
    facing: velocity >= 0 ? 'right' : 'left',
  };
}

export function SniperGame({
  progress,
  t,
  onCompleteRun,
  onOpenVolunteer,
  onOpenGuide,
}: SniperGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [missionIdx, setMissionIdx] = useState(0);
  const [muted, setMuted] = useState(false);

  const [reconAssist, setReconAssist] = useState(true);
  const [isZoomed, setIsZoomed] = useState(true);
  const [buttonOnlyFire, setButtonOnlyFire] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(pointer: coarse)').matches;
    }
    return false;
  });

  const [cursor, setCursor] = useState({ x: 50, y: 65 });
  const [stageWidth, setStageWidth] = useState(900);
  const [hoveredNpcId, setHoveredNpcId] = useState<string | null>(null);

  const [npcStates, setNpcStates] = useState<Record<string, NpcVisualState>>({});
  const [animFrame, setAnimFrame] = useState(0);
  const [patrolTime, setPatrolTime] = useState(0);

  const [ammo, setAmmo] = useState(6);
  const [hearts, setHearts] = useState(MAX_HEARTS);
  const [shotsFired, setShotsFired] = useState(0);
  const [friendlyHits, setFriendlyHits] = useState(0);
  const [totalPoints, setTotalPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalShotsCampaign, setTotalShotsCampaign] = useState(0);
  const [totalHitsCampaign, setTotalHitsCampaign] = useState(0);

  const [isRecoiling, setIsRecoiling] = useState(false);
  const [impacts, setImpacts] = useState<ImpactFx[]>([]);
  const [lastShotNote, setLastShotNote] = useState<
    | { kind: 'miss' }
    | { kind: 'hit' | 'friendly'; missionId: string; npcId: string }
    | null
  >(null);
  const [imgError, setImgError] = useState(false);

  const [missionRecords, setMissionRecords] = useState<MissionRecord[]>([]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const impactIdRef = useRef(1);
  const startledTimersRef = useRef<number[]>([]);
  const debriefTimerRef = useRef<number | null>(null);
  const prevHoveredRef = useRef<string | null>(null);

  const touchDragRef = useRef<{
    pointerId: number;
    lastX: number;
    lastY: number;
    totalDist: number;
  } | null>(null);

  const mission: SniperMission = SNIPER_MISSIONS[missionIdx];
  const st = t.sniper;
  const missionLoc = st.missions[mission.id];
  const getNpcLoc = useCallback(
    (missionId: string, npc: SniperNpcDef) => {
      const loc = t.sniper.missions[missionId]?.npcs[npc.id];
      return {
        codename: loc?.codename ?? npc.codename,
        hoverDescription: loc?.hoverDescription ?? npc.hoverDescription,
        actionTag: loc?.actionTag ?? npc.actionTag,
        ecoFact: loc?.ecoFact ?? npc.ecoFact,
        taggedQuip: loc?.taggedQuip ?? npc.taggedQuip,
      };
    },
    [t]
  );

  const offendersInMission = mission.npcs.filter((n) => n.role === 'offender');
  const caughtOffendersCount = offendersInMission.filter(
    (n) => npcStates[n.id] === 'reformed'
  ).length;
  const remainingOffenders = offendersInMission.length - caughtOffendersCount;

  const hoveredNpc: SniperNpcDef | null =
    mission.npcs.find((n) => n.id === hoveredNpcId) ?? null;
  const hoveredNpcLoc = hoveredNpc ? getNpcLoc(mission.id, hoveredNpc) : null;

  const clearPendingTimers = useCallback(() => {
    startledTimersRef.current.forEach((id) => window.clearTimeout(id));
    startledTimersRef.current = [];
    if (debriefTimerRef.current !== null) {
      window.clearTimeout(debriefTimerRef.current);
      debriefTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTimers();
  }, [clearPendingTimers]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateSize = () => setStageWidth(el.clientWidth || 900);
    updateSize();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [gameState]);

  useEffect(() => {
    if (gameState !== 'PLAYING' && gameState !== 'TITLE_MENU') return;
    const frameInterval = window.setInterval(() => {
      setAnimFrame((f) => (f + 1) % 4);
    }, 260);
    return () => window.clearInterval(frameInterval);
  }, [gameState]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    let rafId = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setPatrolTime((prev) => prev + dt);
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(rafId);
  }, [gameState]);

  const handleImgError = useCallback(() => setImgError(true), []);

  const findNpcAtCrosshair = useCallback(
    (cx: number, cy: number, timeSec: number, states: Record<string, NpcVisualState>): SniperNpcDef | null => {
      const indexed = mission.npcs
        .map((npc, idx) => ({ npc, idx }))
        .sort((a, b) => b.npc.y - a.npc.y);

      for (const { npc, idx } of indexed) {
        const st = states[npc.id] ?? 'active';
        if (st === 'reformed') continue;

        const live = getNpcPositionAtTime(npc, idx, timeSec, st);
        const wPct = BASE_NPC_WIDTH_PCT * npc.scale;
        const hPct = wPct * NPC_HEIGHT_RATIO;

        const svgLeft = live.x - wPct * 0.5;
        const svgTop = npc.y - hPct * 0.92;

        const bodyLeft =
          live.facing === 'right'
            ? svgLeft + wPct * (10.5 / 46)
            : svgLeft + wPct * (20.5 / 46);
        const bodyRight =
          live.facing === 'right'
            ? svgLeft + wPct * (25.5 / 46)
            : svgLeft + wPct * (35.5 / 46);
        const bodyTop = svgTop + hPct * (5.5 / 42);
        const bodyBottom = svgTop + hPct * (38.5 / 42);

        if (cx >= bodyLeft && cx <= bodyRight && cy >= bodyTop && cy <= bodyBottom) {
          return npc;
        }
      }
      return null;
    },
    [mission]
  );

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const hit = findNpcAtCrosshair(cursor.x, cursor.y, patrolTime, npcStates);
    const nextId = hit ? hit.id : null;
    if (nextId !== prevHoveredRef.current) {
      prevHoveredRef.current = nextId;
      setHoveredNpcId(nextId);
      if (nextId) {
        soundFx.targetLock(muted);
      }
    }
  }, [gameState, cursor.x, cursor.y, patrolTime, npcStates, findNpcAtCrosshair, muted]);

  const initMission = useCallback(
    (idx: number) => {
      clearPendingTimers();
      const targetMission = SNIPER_MISSIONS[idx];
      const initialStates: Record<string, NpcVisualState> = {};
      targetMission.npcs.forEach((npc) => {
        initialStates[npc.id] = 'active';
      });
      const offenderTotal = targetMission.npcs.filter((n) => n.role === 'offender').length;

      setMissionIdx(idx);
      setNpcStates(initialStates);
      setAmmo(offenderTotal + 3);
      setHearts(MAX_HEARTS);
      setShotsFired(0);
      setFriendlyHits(0);
      setHoveredNpcId(null);
      prevHoveredRef.current = null;
      setImpacts([]);
      setLastShotNote(null);
      setImgError(false);
      setPatrolTime(0);
      setCursor({ x: 50, y: 74 });
      setGameState('PLAYING');
    },
    [clearPendingTimers]
  );

  const startNewCampaign = () => {
    setMissionRecords([]);
    setTotalPoints(0);
    setStreak(0);
    setTotalShotsCampaign(0);
    setTotalHitsCampaign(0);
    setIsZoomed(true);
    soundFx.scopeToggle(muted, true);
    initMission(0);
  };

  const retryCurrentMission = () => {
    setMissionRecords((prev) => prev.filter((r) => r.missionNumber !== mission.missionNumber));
    soundFx.inspect(muted);
    initMission(missionIdx);
  };

  const finishMission = useCallback(
    (
      finalStates: Record<string, NpcVisualState>,
      finalShots: number,
      finalFriendly: number,
      finalHearts: number
    ) => {
      const offenders = mission.npcs.filter((n) => n.role === 'offender');
      const caught = offenders.filter((n) => finalStates[n.id] === 'reformed');
      const allCaught = caught.length === offenders.length;
      const passed = allCaught && finalHearts > 0 && finalFriendly <= 1;

      const record: MissionRecord = {
        missionId: mission.id,
        missionNumber: mission.missionNumber,
        title: mission.title,
        offendersTotal: offenders.length,
        offendersCaught: caught.length,
        friendlyHits: finalFriendly,
        shotsFired: finalShots,
        passed,
        caughtNpcIds: caught.map((o) => o.id),
        caughtDetails: caught.map((o) => ({
          codename: o.codename,
          actionTag: o.actionTag,
          ecoFact: o.ecoFact,
        })),
      };

      setMissionRecords((prev) => [
        ...prev.filter((r) => r.missionNumber !== mission.missionNumber),
        record,
      ]);

      if (passed) {
        soundFx.goodChoice(muted);
      } else {
        soundFx.badChoice(muted);
      }

      setGameState('MISSION_DEBRIEF');
    },
    [mission, muted]
  );

  const handleAdvanceAfterDebrief = () => {
    const isLast = missionIdx >= SNIPER_MISSIONS.length - 1;
    if (isLast) {
      const passedCount = missionRecords.filter((r) => r.passed).length;
      const earnedBadge: BadgeId = passedCount >= 4 ? 'eco_guardian' : 'cautionary_callout';
      onCompleteRun(passedCount, earnedBadge);
      if (earnedBadge === 'eco_guardian') {
        soundFx.victoryBadge(muted);
      } else {
        soundFx.cautionBadge(muted);
      }
      setGameState('ENDING');
      return;
    }

    soundFx.scopeToggle(muted, true);
    initMission(missionIdx + 1);
  };

  const triggerRecoil = useCallback(() => {
    setIsRecoiling(false);
    window.requestAnimationFrame(() => {
      setIsRecoiling(true);
      const tmr = window.setTimeout(() => setIsRecoiling(false), 200);
      startledTimersRef.current.push(tmr);
    });
  }, []);

  const spawnImpact = useCallback(
    (x: number, y: number, kind: ImpactFx['kind'], label: string) => {
      const id = impactIdRef.current++;
      setImpacts((prev) => [...prev, { id, x, y, kind, label }]);
      const timer = window.setTimeout(() => {
        setImpacts((prev) => prev.filter((fx) => fx.id !== id));
      }, 950);
      startledTimersRef.current.push(timer);
    },
    []
  );

  const checkEndConditions = useCallback(
    (
      nextStates: Record<string, NpcVisualState>,
      nextAmmo: number,
      nextHearts: number,
      nextShots: number,
      nextFriendly: number
    ) => {
      const offenders = mission.npcs.filter((n) => n.role === 'offender');
      const allCaught = offenders.every((o) => nextStates[o.id] === 'reformed');

      if (allCaught || nextHearts <= 0 || nextAmmo <= 0) {
        debriefTimerRef.current = window.setTimeout(() => {
          finishMission(nextStates, nextShots, nextFriendly, nextHearts);
        }, 650);
      }
    },
    [mission, finishMission]
  );

  const fireAtCrosshair = useCallback(
    (cx: number, cy: number) => {
      if (gameState !== 'PLAYING' || ammo <= 0 || hearts <= 0) return;

      const hitNpc = findNpcAtCrosshair(cx, cy, patrolTime, npcStates);
      const nextAmmo = ammo - 1;
      const nextShots = shotsFired + 1;

      setAmmo(nextAmmo);
      setShotsFired(nextShots);
      setTotalShotsCampaign((s) => s + 1);
      triggerRecoil();
      soundFx.sniperShot(muted);

      if (!hitNpc) {
        setStreak(0);
        spawnImpact(cx, cy, 'miss', t.sniper.missTag);
        setLastShotNote({ kind: 'miss' });
        checkEndConditions(npcStates, nextAmmo, hearts, nextShots, friendlyHits);
        return;
      }

      if (hitNpc.role === 'offender') {
        const nextStreak = streak + 1;
        const ptsEarned = 100 + (nextStreak > 1 ? (nextStreak - 1) * 25 : 0);
        const nextStates: Record<string, NpcVisualState> = {
          ...npcStates,
          [hitNpc.id]: 'reformed',
        };

        setNpcStates(nextStates);
        setStreak(nextStreak);
        setTotalPoints((p) => p + ptsEarned);
        setTotalHitsCampaign((h) => h + 1);
        setHoveredNpcId(null);
        prevHoveredRef.current = null;
        soundFx.hitOffender(muted);

        spawnImpact(cx, cy, 'hit', t.sniper.bustedTag(ptsEarned, nextStreak));

        setLastShotNote({
          kind: 'hit',
          missionId: mission.id,
          npcId: hitNpc.id,
        });

        checkEndConditions(nextStates, nextAmmo, hearts, nextShots, friendlyHits);
      } else {
        const nextHearts = Math.max(0, hearts - 1);
        const nextFriendly = friendlyHits + 1;
        const nextStates: Record<string, NpcVisualState> = {
          ...npcStates,
          [hitNpc.id]: 'startled',
        };

        setNpcStates(nextStates);
        setHearts(nextHearts);
        setFriendlyHits(nextFriendly);
        setStreak(0);
        setTotalPoints((p) => Math.max(0, p - 50));
        soundFx.hitCitizen(muted);

        spawnImpact(cx, cy, 'friendly', t.sniper.friendlyTag);

        setLastShotNote({
          kind: 'friendly',
          missionId: mission.id,
          npcId: hitNpc.id,
        });

        const timer = window.setTimeout(() => {
          setNpcStates((curr) =>
            curr[hitNpc.id] === 'startled' ? { ...curr, [hitNpc.id]: 'active' } : curr
          );
        }, 1100);
        startledTimersRef.current.push(timer);

        checkEndConditions(nextStates, nextAmmo, nextHearts, nextShots, nextFriendly);
      }
    },
    [
      gameState,
      ammo,
      hearts,
      findNpcAtCrosshair,
      patrolTime,
      npcStates,
      shotsFired,
      triggerRecoil,
      muted,
      spawnImpact,
      checkEndConditions,
      friendlyHits,
      streak,
      mission.id,
      t,
    ]
  );

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        setIsZoomed((prev) => {
          soundFx.scopeToggle(muted, !prev);
          return !prev;
        });
      } else if (e.key === 'i' || e.key === 'I') {
        setReconAssist((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        fireAtCrosshair(cursor.x, cursor.y);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, muted, fireAtCrosshair, cursor.x, cursor.y]);

  const getStageCoords = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return { x: 50, y: 50 };
    const rect = el.getBoundingClientRect();
    const x = Math.max(2, Math.min(98, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(5, Math.min(96, ((clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING') return;

    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      if (!buttonOnlyFire) setButtonOnlyFire(true);
      e.currentTarget.setPointerCapture(e.pointerId);
      touchDragRef.current = {
        pointerId: e.pointerId,
        lastX: e.clientX,
        lastY: e.clientY,
        totalDist: 0,
      };
      return;
    }

    if (e.pointerType === 'mouse' && e.button === 0) {
      const pos = getStageCoords(e.clientX, e.clientY);
      setCursor(pos);
      if (!buttonOnlyFire) {
        fireAtCrosshair(pos.x, pos.y);
      }
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== 'PLAYING') return;

    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      const drag = touchDragRef.current;
      if (!drag || drag.pointerId !== e.pointerId) return;
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();

      const dxPx = e.clientX - drag.lastX;
      const dyPx = e.clientY - drag.lastY;
      drag.lastX = e.clientX;
      drag.lastY = e.clientY;
      drag.totalDist += Math.hypot(dxPx, dyPx);

      const sensitivity = isZoomed ? 0.78 : 1.05;
      const dxPct = (dxPx / rect.width) * 100 * sensitivity;
      const dyPct = (dyPx / rect.height) * 100 * sensitivity;

      setCursor((prev) => ({
        x: Math.max(2, Math.min(98, prev.x + dxPct)),
        y: Math.max(5, Math.min(96, prev.y + dyPct)),
      }));
      return;
    }

    if (e.pointerType === 'mouse') {
      const pos = getStageCoords(e.clientX, e.clientY);
      setCursor(pos);
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') {
      const drag = touchDragRef.current;
      if (drag && drag.pointerId === e.pointerId) {
        if (drag.totalDist < 8 && !isZoomed) {
          const pos = getStageCoords(e.clientX, e.clientY);
          setCursor(pos);
        }
        touchDragRef.current = null;
      }
    }
  };

  const handleStageContextMenu = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (gameState !== 'PLAYING') return;
    setIsZoomed((prev) => {
      soundFx.scopeToggle(muted, !prev);
      return !prev;
    });
  };

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="pixel-window bg-[#FAFDF8] overflow-hidden font-pixel">
        <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm">
          <span>{st.cartridgeTitle}</span>
          <span className="tabular-nums text-[#F4D35E]">
            {t.game.bestLabel(progress.bestScore)}
          </span>
        </div>

        <div className="relative min-h-[550px] flex flex-col justify-between p-5 sm:p-8 overflow-hidden">
          <PixelCanvasImage
            src={SNIPER_MISSIONS[0].backdrop}
            alt={st.titleHeading}
            pixelWidth={GAME_PIXEL_WIDTH}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#102116]/45 via-[#FAFDF8]/15 to-[#FEF9D7]/25 pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-7 pixel-panel bg-[#FAFDF8]/92 backdrop-blur-xs p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-2">
                <PixelEcoMotif type="sprout" size={24} />
                <p className="text-sm font-semibold text-[#2E6744]">{st.titleKicker}</p>
              </div>

              <h1 className="font-pixel text-3xl sm:text-5xl font-bold tracking-tight text-[#1E3124] leading-[1.1] mb-3">
                {st.titleHeading}
              </h1>

              <p className="font-sans text-sm sm:text-base text-[#1E3124] leading-relaxed mb-5">
                {st.titleBody}
              </p>

              <div className="mb-5 p-3.5 bg-[#E9F4E4] border-2 border-[#1E3124]">
                <p className="text-xs font-bold text-[#1E3124] mb-2">{st.intelModeLabel}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setReconAssist(true)}
                    className={`text-left px-3 py-2.5 min-h-[44px] border-2 border-[#1E3124] cursor-pointer transition-colors ${
                      reconAssist
                        ? 'bg-[#3A7D54] text-white shadow-[2px_2px_0_#1E3124]'
                        : 'bg-[#FAFDF8] text-[#1E3124] hover:bg-[#FEF8CF]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <Eye className="w-3.5 h-3.5 shrink-0" />
                      <span>{st.intelOnTitle}</span>
                    </div>
                    <p
                      className={`font-sans text-[11px] mt-0.5 leading-snug ${
                        reconAssist ? 'text-[#E9F4E4]' : 'text-[#3A5241]'
                      }`}
                    >
                      {st.intelOnDesc}
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setReconAssist(false)}
                    className={`text-left px-3 py-2.5 min-h-[44px] border-2 border-[#1E3124] cursor-pointer transition-colors ${
                      !reconAssist
                        ? 'bg-[#3A7D54] text-white shadow-[2px_2px_0_#1E3124]'
                        : 'bg-[#FAFDF8] text-[#1E3124] hover:bg-[#FEF8CF]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold">
                      <EyeOff className="w-3.5 h-3.5 shrink-0" />
                      <span>{st.intelOffTitle}</span>
                    </div>
                    <p
                      className={`font-sans text-[11px] mt-0.5 leading-snug ${
                        !reconAssist ? 'text-[#E9F4E4]' : 'text-[#3A5241]'
                      }`}
                    >
                      {st.intelOffDesc}
                    </p>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#2F4536] mb-5">
                <span>{st.controlsTouch}</span>
                <span aria-hidden="true">·</span>
                <span>{st.controlsMouse}</span>
                <span aria-hidden="true">·</span>
                <span>{st.controlsZoom}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={startNewCampaign}
                  className="pixel-btn inline-flex items-center gap-2 px-6 py-3 min-h-[48px] text-base font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                >
                  <Crosshair className="w-4 h-4" />
                  <span>{st.startBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="pixel-btn px-4 py-3 min-h-[48px] text-sm font-semibold text-[#1E3124] bg-[#FEF9D7] hover:bg-[#F4D35E] whitespace-nowrap cursor-pointer"
                >
                  {t.game.guideBtn}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="pixel-panel bg-[#FAFDF8]/92 backdrop-blur-xs p-4">
                <p className="text-xs font-bold text-[#1E3124] mb-3 text-center">
                  {st.targetGuideTitle}
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-2.5 bg-[#FEF2F2] border-2 border-[#1E3124] flex flex-col items-center text-center">
                    <SniperNpcSprite
                      action="toss_litter"
                      shirt="sky"
                      headStyle="bob_hair"
                      skin="warm"
                      hasStripe={true}
                      facing="right"
                      state="active"
                      isScoped={true}
                      frame={animFrame}
                      className="w-[74px] h-[68px]"
                    />
                    <span className="text-xs font-bold text-[#991B1B] mt-1">
                      {st.tagPolluters}
                    </span>
                    <span className="font-sans text-[11px] text-[#3A5241] leading-tight mt-0.5">
                      {st.tagPollutersDesc}
                    </span>
                  </div>

                  <div className="p-2.5 bg-[#E9F4E4] border-2 border-[#1E3124] flex flex-col items-center text-center">
                    <SniperNpcSprite
                      action="sort_bin"
                      shirt="crimson"
                      headStyle="hijab"
                      skin="medium"
                      facing="right"
                      state="active"
                      isScoped={false}
                      frame={animFrame}
                      className="w-[74px] h-[68px]"
                    />
                    <span className="text-xs font-bold text-[#2E6744] mt-1">
                      {st.protectCitizens}
                    </span>
                    <span className="font-sans text-[11px] text-[#3A5241] leading-tight mt-0.5">
                      {st.protectCitizensDesc}
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="pixel-panel bg-[#E9F4E4]/92 backdrop-blur-xs p-3 flex flex-col items-center text-center">
                  <EcoGuardianBadgeSvg
                    size={52}
                    unlocked={Boolean(progress.unlockedBadges.eco_guardian)}
                  />
                  <span className="text-xs font-bold text-[#1E3124] mt-1.5">
                    {t.learn.ecoGuardianName}
                  </span>
                  <span className="font-sans text-[11px] text-[#364B3D]">
                    {progress.unlockedBadges.eco_guardian
                      ? t.game.unlockedLabel
                      : st.badgeLockHint}
                  </span>
                </div>

                <div className="pixel-panel bg-[#FEF9D7]/92 backdrop-blur-xs p-3 flex flex-col items-center text-center">
                  <CautionaryBadgeSvg
                    size={52}
                    unlocked={Boolean(progress.unlockedBadges.cautionary_callout)}
                  />
                  <span className="text-xs font-bold text-[#1E3124] mt-1.5">
                    {t.learn.wakeUpName}
                  </span>
                  <span className="font-sans text-[11px] text-[#364B3D]">
                    {progress.unlockedBadges.cautionary_callout
                      ? t.game.unlockedLabel
                      : t.learn.wakeUpLocked}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'ENDING') {
    const passedCount = missionRecords.filter((r) => r.passed).length;
    const isEcoGuardian = passedCount >= 4;
    const accuracy =
      totalShotsCampaign > 0 ? Math.round((totalHitsCampaign / totalShotsCampaign) * 100) : 0;

    return (
      <div>
        <div className="pixel-window bg-[#FAFDF8] mb-8 overflow-hidden">
          <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm font-pixel">
            <span>
              {st.endingHeaderPrefix} ·{' '}
              {isEcoGuardian ? t.game.endingCartridgeGood : t.game.endingCartridgeBad}
            </span>
            <span className="tabular-nums text-[#F4D35E]">
              {st.endingScoreMeta(passedCount, SNIPER_MISSIONS.length, totalPoints)}
            </span>
          </div>

          <div className={`p-6 sm:p-10 ${isEcoGuardian ? 'bg-[#E9F4E4]' : 'bg-[#FEF9D7]'}`}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 flex flex-col items-center text-center">
                {isEcoGuardian ? (
                  <EcoGuardianBadgeSvg size={136} unlocked />
                ) : (
                  <CautionaryBadgeSvg size={136} unlocked />
                )}
                <div className="flex items-end gap-3 mt-4">
                  <RakaSprite mood={isEcoGuardian ? 'happy' : 'worried'} facing="right" size={62} />
                  <KikoSprite mood={isEcoGuardian ? 'happy' : 'worried'} size={36} />
                </div>
              </div>

              <div className="md:col-span-8">
                <p
                  className={`font-pixel text-sm font-bold mb-1.5 ${
                    isEcoGuardian ? 'text-[#2E6744]' : 'text-[#9A3412]'
                  }`}
                >
                  {isEcoGuardian ? t.game.endingGoodKicker : t.game.endingBadKicker}
                </p>

                <h1 className="font-pixel text-3xl sm:text-4xl font-bold text-[#1E3124] mb-3">
                  {isEcoGuardian ? st.endingGoodTitle : st.endingBadTitle}
                </h1>

                <p className="font-pixel tabular-nums text-sm font-semibold text-[#1E3124] mb-4">
                  {st.endingStatsLine(passedCount, SNIPER_MISSIONS.length, totalPoints, accuracy)}
                </p>

                <p className="font-sans text-sm sm:text-base text-[#364B3D] leading-relaxed mb-6">
                  {isEcoGuardian ? st.endingGoodBody : st.endingBadBody}
                </p>

                <div className="flex flex-wrap items-center gap-3 font-pixel">
                  <button
                    type="button"
                    onClick={startNewCampaign}
                    className="pixel-btn inline-flex items-center gap-2 px-5 py-2.5 min-h-[46px] text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>
                      {isEcoGuardian ? t.game.playAgainBtn : t.game.replayBadgeBtn}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={onOpenVolunteer}
                    className="pixel-btn inline-flex items-center gap-2 px-5 py-2.5 min-h-[46px] text-sm font-bold text-[#1E3124] bg-white hover:bg-[#F4D35E] whitespace-nowrap cursor-pointer"
                  >
                    <HeartHandshake className="w-4 h-4 text-[#3A7D54]" />
                    <span>{t.game.volunteerBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!isEcoGuardian && (
          <div className="eco-card-yellow p-6 sm:p-8 mb-8">
            <div className="flex items-center gap-2 font-pixel text-sm font-bold text-[#9A3412] mb-2">
              <AlertTriangle className="w-4 h-4" />
              <span>{t.game.whySortKicker}</span>
            </div>
            <h2 className="font-pixel text-2xl font-bold text-[#1E3124] mb-3">
              {t.game.whySortTitle}
            </h2>
            <p className="text-sm text-[#3A5241] mb-6 max-w-3xl">{t.game.whySortIntro}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {t.game.cautionaryReasons.map((item, idx) => (
                <div key={idx} className="p-5 bg-[#FAFDF8] border-2 border-[#1E3124]">
                  <h3 className="font-pixel text-base font-bold text-[#1E3124] mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#3A5241] leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="eco-card p-6 sm:p-8">
          <h2 className="font-pixel text-xl font-bold text-[#1E3124] mb-5">{st.fieldLogTitle}</h2>
          <div className="divide-y divide-[#D7E9CF]">
            {missionRecords.map((rec) => {
              const recMissionLoc = st.missions[rec.missionId];
              const recMissionObj = SNIPER_MISSIONS.find((m) => m.id === rec.missionId);
              const localizedCaught = rec.caughtNpcIds.map((nid, idx) => {
                const rawNpc = recMissionObj?.npcs.find((n) => n.id === nid);
                const locNpc = recMissionLoc?.npcs[nid];
                return {
                  codename: locNpc?.codename ?? rawNpc?.codename ?? rec.caughtDetails[idx]?.codename ?? '',
                  actionTag: locNpc?.actionTag ?? rawNpc?.actionTag ?? rec.caughtDetails[idx]?.actionTag ?? '',
                };
              });

              return (
                <div
                  key={rec.missionNumber}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3"
                >
                  {rec.passed ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3A7D54] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#1E3124] tabular-nums">
                      0{rec.missionNumber}. {recMissionLoc?.title ?? rec.title} —{' '}
                      <span className={rec.passed ? 'text-[#2E6744]' : 'text-[#9A3412]'}>
                        {st.fieldLogItemStats(
                          rec.offendersCaught,
                          rec.offendersTotal,
                          rec.friendlyHits
                        )}
                      </span>
                    </p>
                    <p className="text-sm text-[#3A5241] mt-0.5">
                      {localizedCaught.length > 0
                        ? localizedCaught.map((d) => `${d.codename} (${d.actionTag})`).join(' · ')
                        : st.fieldLogNone}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const latestDebrief = missionRecords.find((r) => r.missionNumber === mission.missionNumber);
  const indexedNpcs = mission.npcs
    .map((npc, origIdx) => ({ npc, origIdx }))
    .sort((a, b) => a.npc.y - b.npc.y);

  const scopeScale = isZoomed ? 2.15 : 1;
  const scopeRadius = Math.round(Math.max(66, Math.min(138, stageWidth * 0.155)));
  const svgDiameter = scopeRadius * 2 + 18;
  const halfSvg = svgDiameter / 2;

  const resolvedLastShot = lastShotNote
    ? lastShotNote.kind === 'miss'
      ? { kind: 'miss' as const, title: st.missTitle, detail: st.missDetail, quip: undefined }
      : (() => {
          const m = SNIPER_MISSIONS.find((x) => x.id === lastShotNote.missionId);
          const npc = m?.npcs.find((n) => n.id === lastShotNote.npcId);
          const loc = npc ? getNpcLoc(lastShotNote.missionId, npc) : null;
          const name = loc?.codename ?? '';
          const tag = loc?.actionTag ?? '';
          return {
            kind: lastShotNote.kind,
            title:
              lastShotNote.kind === 'hit'
                ? st.caughtTitle(name, tag)
                : st.friendlyTitle(name, tag),
            detail: loc?.ecoFact ?? '',
            quip: loc?.taggedQuip ? `"${loc.taggedQuip}"` : undefined,
          };
        })()
    : null;

  return (
    <div className="pixel-window bg-[#1E3124] overflow-hidden font-pixel">
      <div className="bg-[#1E3124] text-[#FAFDF8] px-3 sm:px-4 py-2 flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#36533E]">
        <div className="flex items-center gap-2 text-xs sm:text-sm">
          <span className="tabular-nums font-bold text-[#F4D35E] whitespace-nowrap">
            M{mission.missionNumber}/{SNIPER_MISSIONS.length}
          </span>
          <span aria-hidden="true" className="text-[#6F8F77]">
            ·
          </span>
          <span className="font-bold whitespace-nowrap">{missionLoc?.title ?? mission.title}</span>
          <span className="hidden md:inline text-[#C8DEC0] whitespace-nowrap">
            ({mission.indonesianTitle})
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
          <div className="flex items-center gap-1 tabular-nums">
            <Target className="w-3.5 h-3.5 text-[#F4D35E]" />
            <span>
              <strong className="text-[#F4D35E]">{remainingOffenders}</strong>/
              {offendersInMission.length} {st.hudLeft}
            </span>
          </div>

          <span aria-hidden="true" className="text-[#4B6B54]">
            |
          </span>

          <div className="flex items-center gap-1 tabular-nums">
            <span>{st.hudDarts}</span>
            <strong className={ammo <= 2 ? 'text-[#FCA5A5]' : 'text-[#86EFAC]'}>{ammo}</strong>
          </div>

          <span aria-hidden="true" className="text-[#4B6B54]">
            |
          </span>

          <div
            className="flex items-center gap-0.5"
            aria-label={`${hearts} / ${MAX_HEARTS}`}
          >
            {Array.from({ length: MAX_HEARTS }).map((_, idx) => (
              <Heart
                key={idx}
                className={`w-3.5 h-3.5 ${
                  idx < hearts ? 'fill-[#F87171] text-[#F87171]' : 'text-[#4B6B54]'
                }`}
              />
            ))}
          </div>

          <span aria-hidden="true" className="text-[#4B6B54]">
            |
          </span>

          <span className="tabular-nums font-bold text-[#F4D35E] whitespace-nowrap">
            {totalPoints} {st.hudPts}{streak >= 2 ? ` · ${streak}×` : ''}
          </span>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute' : 'Mute'}
            className="p-1.5 min-w-[34px] min-h-[34px] flex items-center justify-center bg-[#2E4936] hover:bg-[#3B5C45] border border-[#4B6B54] text-[#FAFDF8] cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={startNewCampaign}
            aria-label={t.game.restartBtn}
            className="inline-flex items-center gap-1 px-2 py-1.5 min-h-[34px] bg-[#2E4936] hover:bg-[#3B5C45] border border-[#4B6B54] text-[#FAFDF8] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden sm:inline">{t.game.restartBtn}</span>
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        onContextMenu={handleStageContextMenu}
        role="application"
        aria-label={`${missionLoc?.title ?? mission.title}`}
        className={`relative w-full aspect-[16/9] bg-[#E9F4E4] select-none touch-none overflow-hidden ${
          gameState === 'PLAYING' ? 'cursor-none' : 'cursor-default'
        } ${isRecoiling ? 'animate-sniper-recoil' : ''}`}
      >
        <div
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            transformOrigin: `${cursor.x}% ${cursor.y}%`,
            transform: `scale(${gameState === 'PLAYING' ? scopeScale : 1})`,
            transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
            willChange: 'transform',
          }}
        >
          {!imgError ? (
            <PixelCanvasImage
              src={mission.backdrop}
              alt={mission.title}
              pixelWidth={GAME_PIXEL_WIDTH}
              onError={handleImgError}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-b from-[#FEF9D7] via-[#E9F4E4] to-[#C8DEC0]" />
          )}

          {indexedNpcs.map(({ npc, origIdx }) => {
            const visualState = npcStates[npc.id] ?? 'active';
            const live = getNpcPositionAtTime(npc, origIdx, patrolTime, visualState);
            const isLocked = hoveredNpcId === npc.id && gameState === 'PLAYING';
            const widthPct = BASE_NPC_WIDTH_PCT * npc.scale;

            return (
              <div
                key={npc.id}
                style={{
                  left: `${live.x}%`,
                  top: `${npc.y}%`,
                  width: `${widthPct}%`,
                  aspectRatio: '46 / 42',
                  zIndex: Math.round(npc.y),
                  transform: 'translate(-50%, -92%)',
                }}
                className="absolute pointer-events-none"
              >
                <SniperNpcSprite
                  action={npc.action}
                  shirt={npc.shirt}
                  headStyle={npc.headStyle}
                  skin={npc.skin}
                  hasStripe={npc.hasStripe}
                  facing={live.facing}
                  state={visualState}
                  isScoped={isLocked}
                  frame={animFrame}
                />
              </div>
            );
          })}
        </div>

        {impacts.map((fx) => (
          <div
            key={fx.id}
            style={{ left: `${fx.x}%`, top: `${fx.y}%` }}
            className="absolute pointer-events-none z-30"
          >
            <span
              className={`block w-9 h-9 sm:w-11 sm:h-11 border-4 animate-splat-pop ${
                fx.kind === 'hit'
                  ? 'bg-[#4ADE80]/80 border-[#1E3124]'
                  : fx.kind === 'friendly'
                    ? 'bg-[#F59E0B]/80 border-[#7C2D12]'
                    : 'bg-[#E2E8F0]/70 border-[#475569]'
              }`}
            />
            <span
              className={`absolute -top-8 left-1/2 whitespace-nowrap px-2 py-0.5 text-xs font-bold border-2 border-[#1E3124] shadow-[2px_2px_0_#1E3124] animate-float-up ${
                fx.kind === 'hit'
                  ? 'bg-[#E9F4E4] text-[#1E3124]'
                  : fx.kind === 'friendly'
                    ? 'bg-[#FEF3C7] text-[#9A3412]'
                    : 'bg-[#FAFDF8] text-[#475569]'
              }`}
            >
              {fx.label}
            </span>
          </div>
        ))}

        {gameState === 'PLAYING' && (
          <div className="absolute inset-0 pointer-events-none z-25">
            {isZoomed && (
              <div
                className="absolute inset-0"
                style={{
                  backdropFilter: 'blur(7px) saturate(0.95)',
                  WebkitBackdropFilter: 'blur(7px) saturate(0.95)',
                  backgroundColor: 'rgba(238, 247, 233, 0.14)',
                  maskImage: `radial-gradient(circle ${scopeRadius}px at ${cursor.x}% ${cursor.y}%, transparent 0%, transparent 97%, black 100%)`,
                  WebkitMaskImage: `radial-gradient(circle ${scopeRadius}px at ${cursor.x}% ${cursor.y}%, transparent 0%, transparent 97%, black 100%)`,
                }}
              />
            )}

            <div
              style={{ left: `${cursor.x}%`, top: `${cursor.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <svg
                width={isZoomed ? svgDiameter : 60}
                height={isZoomed ? svgDiameter : 60}
                viewBox={
                  isZoomed
                    ? `${-halfSvg} ${-halfSvg} ${svgDiameter} ${svgDiameter}`
                    : '-30 -30 60 60'
                }
                className="overflow-visible"
              >
                {isZoomed ? (
                  <>
                    <circle
                      cx="0"
                      cy="0"
                      r={scopeRadius}
                      fill="none"
                      stroke="#1E3124"
                      strokeWidth="6"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r={scopeRadius - 3}
                      fill="none"
                      stroke={hoveredNpc ? '#F4D35E' : '#88D19A'}
                      strokeWidth="1.5"
                      strokeOpacity="0.85"
                    />
                    <line
                      x1={-(scopeRadius - 3)}
                      y1="0"
                      x2="-12"
                      y2="0"
                      stroke="#0B150E"
                      strokeWidth="1.8"
                    />
                    <line
                      x1="12"
                      y1="0"
                      x2={scopeRadius - 3}
                      y2="0"
                      stroke="#0B150E"
                      strokeWidth="1.8"
                    />
                    <line
                      x1="0"
                      y1={-(scopeRadius - 3)}
                      x2="0"
                      y2="-12"
                      stroke="#0B150E"
                      strokeWidth="1.8"
                    />
                    <line
                      x1="0"
                      y1="12"
                      x2="0"
                      y2={scopeRadius - 3}
                      stroke="#0B150E"
                      strokeWidth="1.8"
                    />
                    <line x1="-12" y1="0" x2="12" y2="0" stroke="#1E3124" strokeWidth="0.9" />
                    <line x1="0" y1="-12" x2="0" y2="12" stroke="#1E3124" strokeWidth="0.9" />
                    {[-0.6, -0.35, -0.18, 0.18, 0.35, 0.6].map((frac) => {
                      const pos = Math.round(scopeRadius * frac);
                      return (
                        <g key={frac}>
                          <line x1={pos} y1="-3.5" x2={pos} y2="3.5" stroke="#0B150E" strokeWidth="1.4" />
                          <line x1="-3.5" y1={pos} x2="3.5" y2={pos} stroke="#0B150E" strokeWidth="1.4" />
                        </g>
                      );
                    })}
                    <circle
                      cx="0"
                      cy="0"
                      r={hoveredNpc ? 4 : 2.5}
                      fill={hoveredNpc ? '#EF4444' : '#F4D35E'}
                      stroke="#0B150E"
                      strokeWidth="1"
                    />
                    {hoveredNpc && (
                      <polygon
                        points="0,-15 15,0 0,15 -15,0"
                        fill="none"
                        stroke="#F4D35E"
                        strokeWidth="2"
                      />
                    )}
                  </>
                ) : (
                  <>
                    <circle
                      cx="0"
                      cy="0"
                      r="18"
                      fill="none"
                      stroke={hoveredNpc ? '#F4D35E' : '#FAFDF8'}
                      strokeWidth="2"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r="20"
                      fill="none"
                      stroke="#1E3124"
                      strokeWidth="1.5"
                    />
                    <line x1="-26" y1="0" x2="-9" y2="0" stroke="#1E3124" strokeWidth="3" />
                    <line x1="9" y1="0" x2="26" y2="0" stroke="#1E3124" strokeWidth="3" />
                    <line x1="0" y1="-26" x2="0" y2="-9" stroke="#1E3124" strokeWidth="3" />
                    <line x1="0" y1="9" x2="0" y2="26" stroke="#1E3124" strokeWidth="3" />
                    <line x1="-25" y1="0" x2="-10" y2="0" stroke="#F4D35E" strokeWidth="1.5" />
                    <line x1="10" y1="0" x2="25" y2="0" stroke="#F4D35E" strokeWidth="1.5" />
                    <line x1="0" y1="-25" x2="0" y2="-10" stroke="#F4D35E" strokeWidth="1.5" />
                    <line x1="0" y1="10" x2="0" y2="25" stroke="#F4D35E" strokeWidth="1.5" />
                    <circle
                      cx="0"
                      cy="0"
                      r="2.5"
                      fill={hoveredNpc ? '#EF4444' : '#F4D35E'}
                    />
                  </>
                )}
              </svg>

              {hoveredNpc && hoveredNpcLoc && reconAssist && stageWidth >= 560 && (
                <div
                  className={`absolute left-1/2 -translate-x-1/2 px-2.5 py-1.5 bg-[#102016]/94 border-2 border-[#F4D35E] text-[#FAFDF8] shadow-[3px_3px_0_rgba(0,0,0,0.45)] w-60 text-center ${
                    cursor.y > 68 ? '-top-24' : isZoomed ? 'top-20' : 'top-9'
                  }`}
                >
                  <p className="text-[11px] font-bold text-[#F4D35E] leading-tight">
                    {st.scopeIntelPrefix} · {hoveredNpcLoc.codename}
                  </p>
                  <p className="font-sans text-[11px] text-[#FAFDF8] leading-snug mt-0.5">
                    {hoveredNpcLoc.hoverDescription}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {gameState === 'MISSION_DEBRIEF' && latestDebrief && (
          <div
            onPointerDown={(e) => e.stopPropagation()}
            className="absolute inset-0 z-40 bg-[#102116]/84 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          >
            <div className="pixel-panel bg-[#FAFDF8] text-[#1E3124] max-w-xl w-full p-4 sm:p-6 my-auto">
              <div className="flex items-center justify-between gap-3 border-b-2 border-[#1E3124] pb-2.5 mb-3">
                <div className="flex items-center gap-2">
                  {latestDebrief.passed ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3A7D54] shrink-0" />
                  ) : (
                    <ShieldAlert className="w-5 h-5 text-[#B45309] shrink-0" />
                  )}
                  <h2 className="font-pixel text-lg sm:text-2xl font-bold">
                    {latestDebrief.passed
                      ? st.debriefClear(mission.missionNumber)
                      : hearts <= 0
                        ? st.debriefFriendlyFail
                        : st.debriefAmmoFail}
                  </h2>
                </div>
                <span
                  className={`text-[11px] sm:text-xs font-bold px-2 py-0.5 border-2 border-[#1E3124] whitespace-nowrap ${
                    latestDebrief.passed
                      ? 'bg-[#E9F4E4] text-[#2E6744]'
                      : 'bg-[#FEF3C7] text-[#9A3412]'
                  }`}
                >
                  {latestDebrief.passed ? st.debriefStarClean : st.debriefNoStar}
                </span>
              </div>

              <p className="font-pixel tabular-nums text-xs sm:text-sm font-bold text-[#2F4536] mb-3">
                {st.debriefStats(
                  latestDebrief.offendersCaught,
                  latestDebrief.offendersTotal,
                  latestDebrief.friendlyHits,
                  latestDebrief.shotsFired
                )}
              </p>

              {latestDebrief.caughtNpcIds.length > 0 && (
                <div className="space-y-2 mb-4 max-h-28 sm:max-h-36 overflow-y-auto pr-1">
                  {latestDebrief.caughtNpcIds.map((nid, i) => {
                    const rawNpc = mission.npcs.find((n) => n.id === nid);
                    const loc = rawNpc ? getNpcLoc(mission.id, rawNpc) : null;
                    const fallback = latestDebrief.caughtDetails[i];
                    return (
                      <div
                        key={nid}
                        className="p-2 bg-[#E9F4E4] border-2 border-[#1E3124] text-xs"
                      >
                        <span className="font-bold text-[#1E3124]">
                          {loc?.codename ?? fallback?.codename} ({loc?.actionTag ?? fallback?.actionTag}):
                        </span>{' '}
                        <span className="font-sans text-[#2F4536]">
                          {loc?.ecoFact ?? fallback?.ecoFact}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={retryCurrentMission}
                  className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2 min-h-[44px] text-xs sm:text-sm font-bold text-[#1E3124] bg-[#FEF9D7] hover:bg-[#F4D35E] whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{st.retryMissionBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleAdvanceAfterDebrief}
                  className="pixel-btn inline-flex items-center gap-1.5 px-5 py-2 min-h-[44px] text-xs sm:text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                >
                  <span>
                    {missionIdx >= SNIPER_MISSIONS.length - 1
                      ? st.viewFinalBadgeBtn
                      : st.nextMissionBtn(mission.missionNumber + 1)}
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DEDICATED TOUCHSCREEN & TACTICAL SHOOT TRIGGER DECK */}
      <div className="bg-[#18291E] border-t-3 border-[#36533E] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setIsZoomed((prev) => {
                soundFx.scopeToggle(muted, !prev);
                return !prev;
              })
            }
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[46px] text-xs sm:text-sm font-bold border-2 border-[#0E1912] shadow-[2px_2px_0_#0E1912] whitespace-nowrap touch-manipulation cursor-pointer transition-colors ${
              isZoomed
                ? 'bg-[#F4D35E] text-[#1E3124]'
                : 'bg-[#2E4936] text-[#FAFDF8] hover:bg-[#3B5C45]'
            }`}
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
            <span>{isZoomed ? st.zoomScopeBtn : st.zoomWideBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => setReconAssist((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[46px] text-xs sm:text-sm font-bold border-2 border-[#0E1912] shadow-[2px_2px_0_#0E1912] whitespace-nowrap touch-manipulation cursor-pointer transition-colors ${
              reconAssist
                ? 'bg-[#3A7D54] text-white'
                : 'bg-[#2E4936] text-[#FAFDF8] hover:bg-[#3B5C45]'
            }`}
          >
            {reconAssist ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>{reconAssist ? st.intelToggleOn : st.intelToggleOff}</span>
          </button>

          <button
            type="button"
            onClick={() => setButtonOnlyFire((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[46px] text-xs font-bold border-2 border-[#0E1912] shadow-[2px_2px_0_#0E1912] whitespace-nowrap touch-manipulation cursor-pointer transition-colors ${
              buttonOnlyFire
                ? 'bg-[#E9F4E4] text-[#1E3124]'
                : 'bg-[#2E4936] text-[#C8DEC0] hover:bg-[#3B5C45]'
            }`}
          >
            {buttonOnlyFire ? (
              <Hand className="w-4 h-4 text-[#2E6744]" />
            ) : (
              <MousePointerClick className="w-4 h-4" />
            )}
            <span>{buttonOnlyFire ? st.buttonFireSafe : st.clickToShoot}</span>
          </button>
        </div>

        <button
          type="button"
          disabled={gameState !== 'PLAYING' || ammo <= 0 || hearts <= 0}
          onClick={() => fireAtCrosshair(cursor.x, cursor.y)}
          className={`flex-1 sm:flex-none min-w-[180px] sm:min-w-[230px] min-h-[52px] px-5 py-2.5 inline-flex items-center justify-center gap-2.5 text-sm sm:text-base font-bold border-[3px] border-[#0B150E] shadow-[3px_3px_0_#0B150E] active:translate-y-0.5 active:shadow-[1px_1px_0_#0B150E] whitespace-nowrap touch-manipulation transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
            hoveredNpc
              ? 'bg-[#DC2626] hover:bg-[#B91C1C] text-white'
              : 'bg-[#3A7D54] hover:bg-[#2E6744] text-white'
          }`}
        >
          <Crosshair className="w-5 h-5 shrink-0" />
          <span className="tabular-nums">
            {hoveredNpc ? st.shootLockedBtn(ammo) : st.shootDartBtn(ammo)}
          </span>
        </button>
      </div>

      <div className="border-t-4 border-[#1E3124] bg-[#FAFDF8] text-[#1E3124]">
        <div className="bg-[#E9F4E4] border-b-2 border-[#1E3124] px-4 py-1.5 flex items-center justify-between gap-2 text-xs font-bold">
          <span>
            {hoveredNpc && hoveredNpcLoc
              ? reconAssist
                ? `${st.targetInCrosshair} · ${hoveredNpcLoc.codename}`
                : `${st.targetInCrosshair} · ${st.inspectVisualAnim}`
              : resolvedLastShot
                ? resolvedLastShot.title
                : st.missionBriefingPrefix(
                    mission.missionNumber,
                    missionLoc?.location ?? mission.location
                  )}
          </span>
          <span className="text-[11px] text-[#2E6744] hidden sm:inline">
            {st.dragToLookHint}
          </span>
        </div>

        <div className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="shrink-0 p-1 bg-[#E9F4E4] border-2 border-[#1E3124]">
              <RakaSprite
                mood={
                  resolvedLastShot?.kind === 'friendly'
                    ? 'worried'
                    : resolvedLastShot?.kind === 'hit'
                      ? 'happy'
                      : 'idle'
                }
                facing="right"
                size={42}
              />
            </div>

            {hoveredNpc && hoveredNpcLoc ? (
              <div>
                <p className="font-sans text-sm font-semibold text-[#1E3124] leading-snug">
                  {reconAssist ? hoveredNpcLoc.hoverDescription : st.visualOnlyHint}
                </p>
                <p className="font-sans text-xs text-[#3A5241] mt-0.5">{st.shootPromptLine}</p>
              </div>
            ) : resolvedLastShot ? (
              <div>
                <p
                  className={`font-sans text-sm font-semibold leading-snug ${
                    resolvedLastShot.kind === 'hit'
                      ? 'text-[#2E6744]'
                      : resolvedLastShot.kind === 'friendly'
                        ? 'text-[#9A3412]'
                        : 'text-[#3A5241]'
                  }`}
                >
                  {resolvedLastShot.quip ? `${resolvedLastShot.quip} — ` : ''}
                  {resolvedLastShot.detail}
                </p>
              </div>
            ) : (
              <p className="font-sans text-sm text-[#1E3124] leading-relaxed">
                {missionLoc?.briefing ?? mission.briefing}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {SNIPER_MISSIONS.map((m) => {
              const rec = missionRecords.find((r) => r.missionNumber === m.missionNumber);
              const isCurrent = m.missionNumber === mission.missionNumber;
              const boxStyle = rec
                ? rec.passed
                  ? 'bg-[#3A7D54] text-white'
                  : 'bg-[#F4D35E] text-[#1E3124]'
                : isCurrent
                  ? 'bg-[#E9F4E4] text-[#1E3124] ring-2 ring-[#3A7D54]'
                  : 'bg-[#FAFDF8] text-[#6F8F77]';
              return (
                <span
                  key={m.id}
                  className={`w-6 h-6 flex items-center justify-center text-xs font-bold border-2 border-[#1E3124] tabular-nums ${boxStyle}`}
                  title={st.missions[m.id]?.title ?? m.title}
                >
                  {m.missionNumber}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
