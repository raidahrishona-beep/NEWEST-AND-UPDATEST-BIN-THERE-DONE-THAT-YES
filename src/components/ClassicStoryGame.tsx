import { useState, useRef, useEffect, useCallback } from 'react';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Star,
  Search,
  HeartHandshake,
} from 'lucide-react';
import {
  STORY_CHAPTERS,
  type PathPoint,
  type SceneHotspot,
  type StoryChoice,
} from '../data/storyData';
import type { TranslationBundle } from '../i18n';
import {
  RakaSprite,
  KikoSprite,
  ScenePropSprite,
  EcoGuardianBadgeSvg,
  CautionaryBadgeSvg,
  type SpriteMood,
} from './Sprites';
import { PixelCanvasImage } from './PixelCanvasImage';
import { PixelEcoMotif } from './EcoDecorations';
import { soundFx } from '../utils/sound';
import type { BadgeId, PlayerProgress } from '../utils/storage';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ENDING';

interface ChapterResult {
  chapterId: string;
  chapterNumber: number;
  hotspotId: string;
  choiceId: string;
  isSmart: boolean;
}

interface ClassicStoryGameProps {
  progress: PlayerProgress;
  t: TranslationBundle;
  onCompleteRun: (score: number, badge: BadgeId) => void;
  onOpenVolunteer: () => void;
  onOpenGuide: () => void;
}

const GAME_PIXEL_WIDTH = 300;

function getSegmentLengths(waypoints: PathPoint[]): { cumLengths: number[]; totalLength: number } {
  const cumLengths: number[] = [0];
  let total = 0;
  for (let i = 1; i < waypoints.length; i++) {
    const dx = waypoints[i].x - waypoints[i - 1].x;
    const dy = waypoints[i].y - waypoints[i - 1].y;
    total += Math.hypot(dx, dy);
    cumLengths.push(total);
  }
  return { cumLengths, totalLength: total || 1 };
}

function samplePointAtT(waypoints: PathPoint[], t: number): PathPoint {
  const clamped = Math.max(0, Math.min(1, t));
  const { cumLengths, totalLength } = getSegmentLengths(waypoints);
  const targetDist = clamped * totalLength;

  for (let i = 1; i < waypoints.length; i++) {
    if (targetDist <= cumLengths[i] || i === waypoints.length - 1) {
      const segStart = cumLengths[i - 1];
      const segLen = cumLengths[i] - segStart || 1;
      const localT = Math.max(0, Math.min(1, (targetDist - segStart) / segLen));
      return {
        x: waypoints[i - 1].x + (waypoints[i].x - waypoints[i - 1].x) * localT,
        y: waypoints[i - 1].y + (waypoints[i].y - waypoints[i - 1].y) * localT,
      };
    }
  }
  return waypoints[0];
}

function projectPointToPathT(waypoints: PathPoint[], px: number, py: number): number {
  const { cumLengths, totalLength } = getSegmentLengths(waypoints);
  let bestDistSq = Infinity;
  let bestT = 0;

  for (let i = 1; i < waypoints.length; i++) {
    const ax = waypoints[i - 1].x;
    const ay = waypoints[i - 1].y;
    const bx = waypoints[i].x;
    const by = waypoints[i].y;
    const dx = bx - ax;
    const dy = by - ay;
    const lenSq = dx * dx + dy * dy || 1;
    const proj = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
    const cx = ax + dx * proj;
    const cy = ay + dy * proj;
    const distSq = (px - cx) ** 2 + (py - cy) ** 2;

    if (distSq < bestDistSq) {
      bestDistSq = distSq;
      const segDist = cumLengths[i - 1] + (cumLengths[i] - cumLengths[i - 1]) * proj;
      bestT = segDist / totalLength;
    }
  }

  return bestT;
}

export function ClassicStoryGame({
  progress,
  t,
  onCompleteRun,
  onOpenVolunteer,
  onOpenGuide,
}: ClassicStoryGameProps) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [chapterIdx, setChapterIdx] = useState(0);
  const [muted, setMuted] = useState(false);

  const [pathT, setPathT] = useState(STORY_CHAPTERS[0].startT);
  const pathTRef = useRef(STORY_CHAPTERS[0].startT);
  const [facing, setFacing] = useState<'left' | 'right'>('right');
  const [mood, setMood] = useState<SpriteMood>('idle');
  const [walkTarget, setWalkTarget] = useState<PathPoint | null>(null);

  const [activeHotspot, setActiveHotspot] = useState<SceneHotspot | null>(null);
  const [inspectedClues, setInspectedClues] = useState<string[]>([]);
  const [selectedChoice, setSelectedChoice] = useState<StoryChoice | null>(null);
  const [floatingNotice, setFloatingNotice] = useState<{ positive: boolean } | null>(null);
  const [results, setResults] = useState<ChapterResult[]>([]);
  const [imgError, setImgError] = useState(false);

  const rafRef = useRef<number | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const handleImgError = useCallback(() => setImgError(true), []);

  const chapter = STORY_CHAPTERS[chapterIdx];
  const chapterText = t.game.chapters[chapter.id];
  const smartCount = results.filter((r) => r.isSmart).length;
  const spritePos = samplePointAtT(chapter.pathWaypoints, pathT);

  const cancelWalkAnimation = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      cancelWalkAnimation();
      if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const clearTimers = () => {
    cancelWalkAnimation();
    if (noticeTimerRef.current) {
      window.clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = null;
    }
  };

  const startNewAdventure = () => {
    clearTimers();
    const initialT = STORY_CHAPTERS[0].startT;
    setChapterIdx(0);
    setPathT(initialT);
    pathTRef.current = initialT;
    setFacing('right');
    setMood('idle');
    setWalkTarget(null);
    setActiveHotspot(null);
    setInspectedClues([]);
    setSelectedChoice(null);
    setFloatingNotice(null);
    setResults([]);
    setImgError(false);
    setGameState('PLAYING');
    soundFx.inspect(muted);
  };

  const walkAlongPathToT = (targetT: number, onArrive?: () => void) => {
    cancelWalkAnimation();
    const clampedTarget = Math.max(0, Math.min(1, targetT));
    const startT = pathTRef.current;
    const deltaT = clampedTarget - startT;

    const targetPoint = samplePointAtT(chapter.pathWaypoints, clampedTarget);
    setWalkTarget(targetPoint);

    if (Math.abs(deltaT) < 0.015) {
      setPathT(clampedTarget);
      pathTRef.current = clampedTarget;
      setWalkTarget(null);
      onArrive?.();
      return;
    }

    const { totalLength } = getSegmentLengths(chapter.pathWaypoints);
    const travelDistance = Math.abs(deltaT) * totalLength;
    const durationMs = Math.min(1100, Math.max(220, travelDistance * 13));
    const startTime = performance.now();

    setMood('walking');
    soundFx.step(muted);

    const step = (now: number) => {
      const elapsed = now - startTime;
      const frac = Math.min(1, elapsed / durationMs);
      const nextT = startT + deltaT * frac;

      const prevPos = samplePointAtT(chapter.pathWaypoints, pathTRef.current);
      const nextPos = samplePointAtT(chapter.pathWaypoints, nextT);
      if (Math.abs(nextPos.x - prevPos.x) > 0.05) {
        setFacing(nextPos.x >= prevPos.x ? 'right' : 'left');
      }

      pathTRef.current = nextT;
      setPathT(nextT);

      if (frac < 1) {
        rafRef.current = window.requestAnimationFrame(step);
      } else {
        rafRef.current = null;
        setMood('idle');
        setWalkTarget(null);
        onArrive?.();
      }
    };

    rafRef.current = window.requestAnimationFrame(step);
  };

  const handleStageGroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;
    const targetT = projectPointToPathT(chapter.pathWaypoints, clickX, clickY);
    walkAlongPathToT(targetT);
  };

  const handleHotspotClick = (hotspot: SceneHotspot, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();

    const targetT = projectPointToPathT(
      chapter.pathWaypoints,
      hotspot.standPoint.x,
      hotspot.standPoint.y
    );

    walkAlongPathToT(targetT, () => {
      const arrivedPos = samplePointAtT(chapter.pathWaypoints, targetT);
      if (Math.abs(hotspot.xPercent - arrivedPos.x) > 2) {
        setFacing(hotspot.xPercent >= arrivedPos.x ? 'right' : 'left');
      }
      setActiveHotspot(hotspot);
      soundFx.inspect(muted);

      if (hotspot.kind === 'clue' && !inspectedClues.includes(hotspot.id)) {
        setInspectedClues((prev) => [...prev, hotspot.id]);
      }
    });
  };

  const handleSelectChoice = (hotspot: SceneHotspot, choice: StoryChoice) => {
    if (selectedChoice) return;
    setSelectedChoice(choice);
    setMood(choice.spriteReaction);

    if (choice.isSmart) {
      soundFx.goodChoice(muted);
      setFloatingNotice({ positive: true });
    } else {
      soundFx.badChoice(muted);
      setFloatingNotice({ positive: false });
    }

    if (noticeTimerRef.current) window.clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = window.setTimeout(() => {
      setFloatingNotice(null);
    }, 1700);

    setResults((prev) => [
      ...prev,
      {
        chapterId: chapter.id,
        chapterNumber: chapter.chapterNumber,
        hotspotId: hotspot.id,
        choiceId: choice.id,
        isSmart: choice.isSmart,
      },
    ]);
  };

  const handleAdvanceChapter = () => {
    clearTimers();
    const isLastChapter = chapterIdx >= STORY_CHAPTERS.length - 1;

    if (isLastChapter) {
      const finalSmartCount = results.filter((r) => r.isSmart).length;
      const earnedBadge: BadgeId =
        finalSmartCount >= 4 ? 'eco_guardian' : 'cautionary_callout';

      onCompleteRun(finalSmartCount, earnedBadge);
      if (earnedBadge === 'eco_guardian') {
        soundFx.victoryBadge(muted);
      } else {
        soundFx.cautionBadge(muted);
      }
      setGameState('ENDING');
      return;
    }

    const nextIdx = chapterIdx + 1;
    const nextStartT = STORY_CHAPTERS[nextIdx].startT;
    setChapterIdx(nextIdx);
    setPathT(nextStartT);
    pathTRef.current = nextStartT;
    setFacing('right');
    setMood('idle');
    setWalkTarget(null);
    setActiveHotspot(null);
    setSelectedChoice(null);
    setFloatingNotice(null);
    setImgError(false);
    soundFx.inspect(muted);
  };

  const resolveResultText = (res: ChapterResult) => {
    const chData = STORY_CHAPTERS.find((c) => c.id === res.chapterId);
    const chTrans = t.game.chapters[res.chapterId];
    const hsTrans = chTrans?.hotspots[res.hotspotId];
    const choiceTrans = hsTrans?.choices?.[res.choiceId];
    const choiceData = chData?.hotspots
      .find((h) => h.id === res.hotspotId)
      ?.choices?.find((c) => c.id === res.choiceId);

    return {
      chapterTitle: chTrans?.title ?? chData?.title ?? '',
      consequenceTag: choiceTrans?.consequenceTag ?? choiceData?.consequenceTag ?? '',
      lessonSummary: choiceTrans?.lessonSummary ?? choiceData?.lessonSummary ?? '',
    };
  };

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="pixel-window bg-[#FAFDF8] overflow-hidden font-pixel">
        <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm">
          <span>{t.game.cartridgeTitle}</span>
          <span className="tabular-nums text-[#F4D35E]">
            {t.game.bestLabel(progress.bestScore)}
          </span>
        </div>

        <div className="relative min-h-[540px] flex flex-col justify-between p-5 sm:p-9 overflow-hidden">
          <PixelCanvasImage
            src={STORY_CHAPTERS[0].backdrop}
            alt={t.game.titleHeading}
            pixelWidth={GAME_PIXEL_WIDTH}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-[#1E3124]/25 via-[#FAFDF8]/15 to-[#FEF9D7]/25 pointer-events-none"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center my-auto">
            <div className="lg:col-span-7 pixel-panel bg-[#FAFDF8]/88 backdrop-blur-xs p-6 sm:p-7">
              <div className="flex items-center gap-2.5 mb-2">
                <PixelEcoMotif type="sprout" size={24} />
                <p className="text-sm font-semibold text-[#2E6744]">{t.game.titleKicker}</p>
              </div>
              <h1 className="font-pixel text-3xl sm:text-5xl font-bold tracking-tight text-[#1E3124] leading-[1.12] mb-4">
                {t.game.titleHeading}
              </h1>
              <p className="font-sans text-sm sm:text-base text-[#1E3124] leading-relaxed mb-6">
                {t.game.titleBody}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={startNewAdventure}
                  className="pixel-btn inline-flex items-center gap-2 px-6 py-3 min-h-[48px] text-base font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                >
                  <span>{t.game.startBtn}</span>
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
              <div className="pixel-panel bg-[#FAFDF8]/90 backdrop-blur-xs p-5 flex items-end justify-center gap-6">
                <div className="flex flex-col items-center">
                  <RakaSprite mood="happy" facing="right" size={76} />
                  <span className="text-sm font-bold text-[#1E3124] mt-2">Raka</span>
                </div>
                <div className="flex flex-col items-center">
                  <KikoSprite mood="happy" size={44} />
                  <span className="text-sm font-bold text-[#1E3124] mt-2">Kiko</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="pixel-panel bg-[#E9F4E4]/92 backdrop-blur-xs p-3 flex flex-col items-center text-center">
                  <EcoGuardianBadgeSvg
                    size={54}
                    unlocked={Boolean(progress.unlockedBadges.eco_guardian)}
                  />
                  <span className="text-xs font-bold text-[#1E3124] mt-2">
                    {t.learn.ecoGuardianName}
                  </span>
                  <span className="font-sans text-[11px] text-[#364B3D]">
                    {progress.unlockedBadges.eco_guardian
                      ? t.game.unlockedLabel
                      : t.arcade.storyScoreLockHint}
                  </span>
                </div>
                <div className="pixel-panel bg-[#FEF9D7]/92 backdrop-blur-xs p-3 flex flex-col items-center text-center">
                  <CautionaryBadgeSvg
                    size={54}
                    unlocked={Boolean(progress.unlockedBadges.cautionary_callout)}
                  />
                  <span className="text-xs font-bold text-[#1E3124] mt-2">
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
    const finalSmartCount = results.filter((r) => r.isSmart).length;
    const isEcoGuardian = finalSmartCount >= 4;
    const missedChoices = results.filter((r) => !r.isSmart);

    return (
      <div>
        <div className="pixel-window bg-[#FAFDF8] mb-8 overflow-hidden">
          <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2.5 flex items-center justify-between text-xs sm:text-sm font-pixel">
            <span>
              Bin There, Done That ·{' '}
              {isEcoGuardian ? t.game.endingCartridgeGood : t.game.endingCartridgeBad}
            </span>
            <span className="tabular-nums text-[#F4D35E]">
              {t.game.endingScore(finalSmartCount, STORY_CHAPTERS.length)}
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
                  {isEcoGuardian ? t.game.endingGoodTitle : t.game.endingBadTitle}
                </h1>

                <p className="font-pixel tabular-nums text-sm font-semibold text-[#1E3124] mb-4">
                  {t.game.endingSmartSummary(finalSmartCount, STORY_CHAPTERS.length)}
                </p>

                <p className="font-sans text-sm sm:text-base text-[#364B3D] leading-relaxed mb-6">
                  {isEcoGuardian ? t.game.endingGoodBody : t.game.endingBadBody}
                </p>

                <div className="flex flex-wrap items-center gap-3 font-pixel">
                  <button
                    type="button"
                    onClick={startNewAdventure}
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

            {missedChoices.length > 0 && (
              <div className="mt-6 pt-6 border-t-2 border-[#E5D488]">
                <h3 className="font-pixel text-sm font-bold text-[#1E3124] mb-3">
                  {t.game.improveHeading}
                </h3>
                <ul className="space-y-2 text-sm text-[#364B3D]">
                  {missedChoices.map((miss) => {
                    const text = resolveResultText(miss);
                    return (
                      <li key={miss.chapterNumber} className="flex items-start gap-2.5">
                        <AlertTriangle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                        <span>
                          <strong>
                            {t.game.chapterWord} {miss.chapterNumber} ({text.chapterTitle}):
                          </strong>{' '}
                          {text.lessonSummary}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="eco-card p-6 sm:p-8">
          <h2 className="font-pixel text-xl font-bold text-[#1E3124] mb-5">
            {t.game.recapHeading}
          </h2>
          <div className="divide-y divide-[#D7E9CF]">
            {results.map((item) => {
              const text = resolveResultText(item);
              return (
                <div
                  key={item.chapterNumber}
                  className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3"
                >
                  {item.isSmart ? (
                    <CheckCircle2 className="w-5 h-5 text-[#3A7D54] shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#1E3124]">
                      0{item.chapterNumber}. {text.chapterTitle} —{' '}
                      <span className={item.isSmart ? 'text-[#2E6744]' : 'text-[#9A3412]'}>
                        {text.consequenceTag}
                      </span>
                    </p>
                    <p className="text-sm text-[#3A5241] mt-0.5">{text.lessonSummary}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const harmonyLabel =
    smartCount >= 3
      ? t.game.harmonyLabels.thriving
      : smartCount >= 1
        ? t.game.harmonyLabels.growing
        : t.game.harmonyLabels.starting;

  const activeHotspotText = activeHotspot ? chapterText?.hotspots[activeHotspot.id] : undefined;
  const selectedChoiceText =
    activeHotspot && selectedChoice
      ? activeHotspotText?.choices?.[selectedChoice.id]
      : undefined;

  return (
    <div className="pixel-window bg-[#1E3124] overflow-hidden font-pixel">
      <div className="bg-[#1E3124] text-[#FAFDF8] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#36533E]">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm">
          <span className="tabular-nums font-bold text-[#F4D35E]">
            {t.game.chPrefix} {chapter.chapterNumber}/{STORY_CHAPTERS.length}
          </span>
          <span aria-hidden="true" className="text-[#6F8F77]">
            ·
          </span>
          <span className="font-bold">{chapterText?.title ?? chapter.title}</span>
          <span className="hidden sm:inline text-[#C8DEC0]">({chapter.indonesianTitle})</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1" aria-hidden="true">
              {STORY_CHAPTERS.map((ch, idx) => {
                const res = results[idx];
                const boxColor = !res
                  ? 'bg-[#314A38] border-[#4B6B54]'
                  : res.isSmart
                    ? 'bg-[#7AC48E] border-[#FAFDF8]'
                    : 'bg-[#F4D35E] border-[#FAFDF8]';
                return <span key={ch.id} className={`w-3 h-3 border ${boxColor}`} />;
              })}
            </div>
            <span className="text-xs tabular-nums text-[#FAFDF8]">
              {smartCount}/5 · {harmonyLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute game sounds' : 'Mute game sounds'}
            className="p-1.5 bg-[#2B4332] hover:bg-[#3A5A43] border border-[#4B6B54] text-[#FAFDF8] cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={startNewAdventure}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs bg-[#2B4332] hover:bg-[#3A5A43] border border-[#4B6B54] text-[#FAFDF8] whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>{t.game.restartBtn}</span>
          </button>
        </div>
      </div>

      <div
        onClick={handleStageGroundClick}
        role="application"
        aria-label={chapterText?.title ?? chapter.title}
        className="relative w-full aspect-[16/9] bg-[#E9F4E4] select-none cursor-pointer overflow-hidden"
      >
        {!imgError ? (
          <PixelCanvasImage
            src={chapter.backdrop}
            alt={chapterText?.title ?? chapter.title}
            pixelWidth={GAME_PIXEL_WIDTH}
            onError={handleImgError}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-[#FEF9D7] via-[#E9F4E4] to-[#C8DEC0]" />
        )}

        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute top-2.5 inset-x-2.5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-auto"
        >
          <div className="px-2.5 py-1 bg-[#FAFDF8]/92 border-2 border-[#1E3124] text-[11px] sm:text-xs text-[#1E3124] shadow-[2px_2px_0_rgba(30,49,36,0.3)]">
            {t.game.pathHint}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {chapter.hotspots.map((hotspot) => {
              const isActive = activeHotspot?.id === hotspot.id;
              const isDecision = hotspot.kind === 'decision';
              const hsLabel = chapterText?.hotspots[hotspot.id]?.label ?? hotspot.label;
              return (
                <button
                  key={hotspot.id}
                  type="button"
                  onClick={() => handleHotspotClick(hotspot)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] sm:text-xs font-bold border-2 border-[#1E3124] shadow-[2px_2px_0_#1E3124] whitespace-nowrap cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#3A7D54] text-white'
                      : isDecision
                        ? 'bg-[#F4D35E] text-[#1E3124] hover:bg-[#E8C13E]'
                        : 'bg-[#FAFDF8] text-[#1E3124] hover:bg-[#E9F4E4]'
                  }`}
                >
                  {isDecision ? <Star className="w-3 h-3" /> : <Search className="w-3 h-3" />}
                  <span>{hsLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {walkTarget && (
          <div
            aria-hidden="true"
            style={{ left: `${walkTarget.x}%`, top: `${walkTarget.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10"
          >
            <span className="block w-4 h-2 bg-[#F4D35E]/90 border-2 border-[#1E3124] animate-pixel-bounce" />
          </div>
        )}

        {chapter.hotspots.map((hotspot) => {
          const isActive = activeHotspot?.id === hotspot.id;
          const isClueDone = inspectedClues.includes(hotspot.id);
          const isDecision = hotspot.kind === 'decision';
          const hsLabel = chapterText?.hotspots[hotspot.id]?.label ?? hotspot.label;

          return (
            <button
              key={hotspot.id}
              type="button"
              onClick={(e) => handleHotspotClick(hotspot, e)}
              style={{
                left: `${hotspot.xPercent}%`,
                top: `${hotspot.yPercent}%`,
              }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none cursor-pointer z-10 transition-transform ${
                isActive ? 'scale-108 z-20' : 'hover:scale-108'
              }`}
            >
              {isDecision && !selectedChoice && (
                <span
                  aria-hidden="true"
                  className="mb-1 px-1.5 py-0.5 bg-[#F4D35E] border-2 border-[#1E3124] text-[10px] font-bold text-[#1E3124] animate-pixel-bounce"
                >
                  {t.game.questBadge}
                </span>
              )}

              <div
                className={`p-1 border-2 border-[#1E3124] shadow-[3px_3px_0_rgba(30,49,36,0.4)] ${
                  isDecision
                    ? 'bg-[#FEF9D7]'
                    : isClueDone
                      ? 'bg-[#E9F4E4]'
                      : 'bg-[#FAFDF8]'
                }`}
              >
                <ScenePropSprite prop={hotspot.prop} />
              </div>

              <span
                className={`mt-1 px-2 py-0.5 text-[10px] sm:text-[11px] font-bold border-2 border-[#1E3124] whitespace-nowrap ${
                  isDecision
                    ? 'bg-[#F4D35E] text-[#1E3124]'
                    : 'bg-[#FAFDF8] text-[#1E3124]'
                }`}
              >
                {hsLabel}
              </span>
            </button>
          );
        })}

        <div
          style={{
            left: `${spritePos.x}%`,
            top: `${spritePos.y}%`,
          }}
          className="absolute -translate-x-1/2 -translate-y-[92%] flex items-end pointer-events-none z-20"
        >
          {floatingNotice && (
            <div
              className={`absolute -top-9 left-1/2 whitespace-nowrap px-2.5 py-1 text-xs font-bold border-2 border-[#1E3124] shadow-[2px_2px_0_#1E3124] animate-float-up ${
                floatingNotice.positive
                  ? 'bg-[#E9F4E4] text-[#1E3124]'
                  : 'bg-[#FEF3C7] text-[#9A3412]'
              }`}
            >
              {floatingNotice.positive ? t.game.floatingSmart : t.game.floatingCaution}
            </div>
          )}

          <div
            className={`mb-6 ${
              facing === 'right' ? '-mr-2 order-first' : '-ml-2 order-last'
            }`}
          >
            <KikoSprite mood={mood} size={34} />
          </div>

          <RakaSprite mood={mood} facing={facing} size={70} />
        </div>
      </div>

      <div className="border-t-4 border-[#1E3124] bg-[#FAFDF8] text-[#1E3124]">
        <div className="bg-[#E9F4E4] border-b-2 border-[#1E3124] px-4 py-1.5 flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#1E3124]">
            {!activeHotspot
              ? `Raka · ${chapterText?.location ?? chapter.location}`
              : activeHotspot.kind === 'clue'
                ? `${activeHotspot.speaker} · ${t.game.cluePrefix}: ${activeHotspotText?.label ?? activeHotspot.label}`
                : `${t.game.questionPrefix(chapter.chapterNumber)} · ${activeHotspotText?.label ?? activeHotspot.label}`}
          </span>
          <span className="text-[11px] font-bold text-[#2E6744] hidden sm:inline">
            {t.game.pathGuidedTag}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {!activeHotspot ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 p-1 bg-[#E9F4E4] border-2 border-[#1E3124]">
                  <RakaSprite mood="idle" facing="right" size={44} />
                </div>
                <p className="font-sans text-sm text-[#1E3124] leading-relaxed">
                  {chapterText?.introLine ?? chapter.introLine}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const decisionSpot = chapter.hotspots.find((h) => h.kind === 'decision');
                  if (decisionSpot) handleHotspotClick(decisionSpot);
                }}
                className="pixel-btn px-4 py-2 text-xs sm:text-sm font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.game.goToQuestionBtn}
              </button>
            </div>
          ) : activeHotspot.kind === 'clue' ? (
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="shrink-0 p-1 bg-[#FEF9D7] border-2 border-[#1E3124]">
                  {activeHotspot.speaker === 'Kiko' ? (
                    <KikoSprite mood="happy" size={40} />
                  ) : (
                    <RakaSprite mood="idle" facing="right" size={44} />
                  )}
                </div>
                <p className="font-sans text-sm text-[#1E3124] leading-relaxed">
                  {activeHotspotText?.dialogue ?? activeHotspot.dialogue}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (selectedChoice) {
                    handleAdvanceChapter();
                    return;
                  }
                  const decisionSpot = chapter.hotspots.find((h) => h.kind === 'decision');
                  if (decisionSpot) handleHotspotClick(decisionSpot);
                }}
                className={`pixel-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedChoice
                    ? 'text-white bg-[#3A7D54] hover:bg-[#2E6744]'
                    : 'text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E]'
                }`}
              >
                <span>
                  {selectedChoice
                    ? chapterIdx >= STORY_CHAPTERS.length - 1
                      ? t.game.unlockBadgeBtn
                      : t.game.nextChapterBtn
                    : t.game.answerQuestionBtn}
                </span>
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-start gap-3 mb-3.5">
                <div className="shrink-0 p-1 bg-[#E9F4E4] border-2 border-[#1E3124]">
                  <RakaSprite
                    mood={selectedChoice ? selectedChoice.spriteReaction : 'idle'}
                    facing="right"
                    size={44}
                  />
                </div>
                <p className="font-sans text-sm sm:text-[15px] font-semibold text-[#1E3124] leading-snug">
                  {activeHotspotText?.dialogue ?? activeHotspot.dialogue}
                </p>
              </div>

              {!selectedChoice ? (
                <div className="grid grid-cols-1 gap-2">
                  {activeHotspot.choices?.map((choice, idx) => {
                    const cText = activeHotspotText?.choices?.[choice.id];
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => handleSelectChoice(activeHotspot, choice)}
                        className="group w-full text-left px-3.5 py-2.5 bg-white hover:bg-[#E9F4E4] border-2 border-[#1E3124] shadow-[2px_2px_0_rgba(30,49,36,0.25)] hover:shadow-[3px_3px_0_#1E3124] transition-all flex items-center gap-2.5 cursor-pointer"
                      >
                        <span className="font-pixel text-xs font-bold text-[#3A7D54] shrink-0">
                          ▶ {idx + 1}.
                        </span>
                        <span className="font-sans text-xs sm:text-sm font-medium text-[#1E3124]">
                          {cText?.label ?? choice.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div
                  className={`border-2 border-[#1E3124] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    selectedChoice.isSmart ? 'bg-[#E9F4E4]' : 'bg-[#FEF9D7]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {selectedChoice.isSmart ? (
                      <CheckCircle2 className="w-5 h-5 text-[#3A7D54] shrink-0 mt-0.5" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <p className="font-pixel text-xs sm:text-sm font-bold text-[#1E3124]">
                        {selectedChoice.isSmart
                          ? `${t.game.smartChoicePrefix} · ${selectedChoiceText?.consequenceTag ?? selectedChoice.consequenceTag}`
                          : `${t.game.ecoCautionPrefix} · ${selectedChoiceText?.consequenceTag ?? selectedChoice.consequenceTag}`}
                      </p>
                      <p className="font-sans text-xs sm:text-sm text-[#364B3D] mt-0.5 leading-snug">
                        {selectedChoiceText?.outcomeText ?? selectedChoice.outcomeText}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdvanceChapter}
                    className="pixel-btn inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {chapterIdx >= STORY_CHAPTERS.length - 1
                        ? t.game.unlockBadgeBtn
                        : t.game.nextChapterBtn}
                    </span>
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
