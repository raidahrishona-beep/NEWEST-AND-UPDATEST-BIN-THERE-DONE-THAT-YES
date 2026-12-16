import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Crosshair,
  Flame,
  Footprints,
  Infinity as InfinityIcon,
  LayoutGrid,
  Lock,
  Maximize2,
  Minimize2,
  Music2,
  Skull,
  Sparkles,
} from 'lucide-react';
import type { TranslationBundle } from '../i18n';
import type { BadgeId, EcoGameId, PlayerProgress } from '../utils/storage';
import { ClassicStoryGame } from './ClassicStoryGame';
import { SniperGame } from './SniperGame';
import { PlatformerGame } from './PlatformerGame';
import { TrashBossGame, type BossGameMode } from './TrashBossGame';
import { RakaSprite, KikoSprite, EcoGuardianBadgeSvg, CautionaryBadgeSvg } from './Sprites';
import { SniperNpcSprite } from './SniperSprites';
import { PixelCanvasImage } from './PixelCanvasImage';
import { PixelBinSvg, PixelEcoMotif, PixelSandboxItemSvg } from './EcoDecorations';
import { STORY_CHAPTERS } from '../data/storyData';
import { SNIPER_MISSIONS } from '../data/sniperData';

type SelectedGameMode = 'choose' | 'story' | 'sniper' | 'platformer' | 'boss';

interface StoryGamePageProps {
  progress: PlayerProgress;
  t: TranslationBundle;
  onCompleteRun: (score: number, badge: BadgeId, gameId?: EcoGameId) => void;
  onSaveEndlessRecord: (score: number, wave: number) => void;
  onOpenVolunteer: () => void;
  onOpenGuide: () => void;
}

export function StoryGamePage({
  progress,
  t,
  onCompleteRun,
  onSaveEndlessRecord,
  onOpenVolunteer,
  onOpenGuide,
}: StoryGamePageProps) {
  const [selectedMode, setSelectedMode] = useState<SelectedGameMode>('choose');
  const [bossInitialMode, setBossInitialMode] = useState<BossGameMode>('story');
  const [previewFrame, setPreviewFrame] = useState(0);
  const [justUnlockedBoss, setJustUnlockedBoss] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const gameStageRef = useRef<HTMLElement | null>(null);

  const cleared = progress.completedGames;
  const clearedCount =
    (cleared.story ? 1 : 0) + (cleared.sniper ? 1 : 0) + (cleared.platformer ? 1 : 0);
  const bossUnlocked = cleared.story && cleared.sniper && cleared.platformer;

  const exitFullscreen = useCallback(() => {
    setIsFullscreen(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (isFullscreen) {
      exitFullscreen();
    } else {
      setIsFullscreen(true);
      const el = gameStageRef.current;
      if (el && typeof el.requestFullscreen === 'function') {
        el.requestFullscreen().catch(() => {
          // Iframe or mobile browser fallback: full-viewport theater overlay stays active!
        });
      }
    }
  }, [isFullscreen, exitFullscreen]);

  // Keep native Fullscreen API, Escape key, and body scroll lock cleanly in sync
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        exitFullscreen();
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen, exitFullscreen]);

  useEffect(() => {
    if (!isFullscreen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isFullscreen]);

  // Exit fullscreen if returning to hub or unmounting
  useEffect(() => {
    if (selectedMode === 'choose' && isFullscreen) {
      exitFullscreen();
    }
  }, [selectedMode, isFullscreen, exitFullscreen]);

  useEffect(() => {
    return () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (selectedMode !== 'choose') return;
    const id = window.setInterval(() => {
      setPreviewFrame((f) => (f + 1) % 4);
    }, 280);
    return () => window.clearInterval(id);
  }, [selectedMode]);

  const handleOpenVolunteer = () => {
    exitFullscreen();
    onOpenVolunteer();
  };

  const handleOpenGuide = () => {
    exitFullscreen();
    onOpenGuide();
  };

  const handleGameComplete = (score: number, badge: BadgeId, gameId: EcoGameId) => {
    const wasUnlocked = bossUnlocked;
    const willBeUnlocked =
      (cleared.story || gameId === 'story') &&
      (cleared.sniper || gameId === 'sniper') &&
      (cleared.platformer || gameId === 'platformer');

    onCompleteRun(score, badge, gameId);

    if (!wasUnlocked && willBeUnlocked) {
      setJustUnlockedBoss(true);
    }
  };

  const a = t.arcade;

  if (selectedMode === 'choose') {
    return (
      <section className="bg-meadow-pattern py-8 sm:py-10 min-h-[calc(100vh-140px)] font-pixel">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Hub Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <PixelEcoMotif type="sprout" size={22} />
                <p className="text-sm font-bold text-[#2E6744]">{a.hubKicker}</p>
              </div>
              <h1 className="font-pixel text-3xl sm:text-4xl font-bold tracking-tight text-[#1E3124]">
                {a.hubTitle}
              </h1>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm text-[#2F4536] tabular-nums">
              <span>{t.game.bestLabel(progress.bestScore)}</span>
              <span aria-hidden="true">·</span>
              <span>
                {bossUnlocked ? a.bossUnlockedCount : a.bossLockedCount(clearedCount)}
              </span>
            </div>
          </div>

          {/* 3-Card Side-by-Side Game Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-6">
            {/* GAME 1: ORIGINAL CLICK-AND-POINT STORY ADVENTURE */}
            <article className="eco-card overflow-hidden flex flex-col justify-between">
              <div>
                <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F4D35E]">{a.storyTag}</span>
                  {cleared.story ? (
                    <span className="inline-flex items-center gap-1 text-[#7AC48E] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{a.clearedTag}</span>
                    </span>
                  ) : (
                    <span>{a.storyMeta}</span>
                  )}
                </div>

                {/* Live Pixel Backdrop & Sprites Preview */}
                <div className="relative aspect-[16/9] bg-[#E9F4E4] overflow-hidden border-b-[2.5px] border-[#1E3124]">
                  <PixelCanvasImage
                    src={STORY_CHAPTERS[0].backdrop}
                    alt={t.game.titleHeading}
                    pixelWidth={240}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E3124]/40 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-end gap-3">
                    <KikoSprite mood="happy" size={38} />
                    <RakaSprite mood="happy" facing="right" size={72} />
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold text-[#2E6744] mb-1">
                    {t.game.titleKicker}
                  </p>
                  <h2 className="font-pixel text-2xl font-bold text-[#1E3124] mb-2">
                    {t.game.titleHeading}
                  </h2>
                  <p className="font-sans text-sm text-[#3A5241] leading-relaxed">
                    {a.storyDesc}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <button
                  type="button"
                  onClick={() => setSelectedMode('story')}
                  className="pixel-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  <span>{cleared.story ? a.storyReplayBtn : a.storyPlayBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* GAME 2: ECO-SCOPE 8-BIT SNIPER */}
            <article className="eco-card-yellow overflow-hidden flex flex-col justify-between">
              <div>
                <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#F4D35E]">{a.sniperTag}</span>
                  {cleared.sniper ? (
                    <span className="inline-flex items-center gap-1 text-[#7AC48E] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{a.clearedTag}</span>
                    </span>
                  ) : (
                    <span>{a.sniperMeta}</span>
                  )}
                </div>

                {/* Live Pixel Backdrop & Animated NPC Preview */}
                <div className="relative aspect-[16/9] bg-[#E9F4E4] overflow-hidden border-b-[2.5px] border-[#1E3124]">
                  <PixelCanvasImage
                    src={SNIPER_MISSIONS[2].backdrop}
                    alt={a.sniperTitle}
                    pixelWidth={240}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#1E3124]/40 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-2 inset-x-4 flex items-end justify-center gap-6">
                    <SniperNpcSprite
                      action="toss_litter"
                      shirt="sky"
                      headStyle="bob_hair"
                      skin="warm"
                      hasStripe={true}
                      facing="right"
                      state="active"
                      isScoped={true}
                      frame={previewFrame}
                      className="w-[74px] h-[68px]"
                    />
                    <SniperNpcSprite
                      action="sort_bin"
                      shirt="crimson"
                      headStyle="hijab"
                      skin="medium"
                      facing="left"
                      state="active"
                      isScoped={false}
                      frame={previewFrame}
                      className="w-[74px] h-[68px]"
                    />
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold text-[#9A3412] mb-1">{a.sniperKicker}</p>
                  <h2 className="font-pixel text-2xl font-bold text-[#1E3124] mb-2">
                    {a.sniperTitle}
                  </h2>
                  <p className="font-sans text-sm text-[#3A5241] leading-relaxed">
                    {a.sniperDesc}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <button
                  type="button"
                  onClick={() => setSelectedMode('sniper')}
                  className="pixel-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
                >
                  <Crosshair className="w-4 h-4" />
                  <span>{cleared.sniper ? a.sniperReplayBtn : a.sniperPlayBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>

            {/* GAME 3: TRASH DASH FUNKY ECO PLATFORMER */}
            <article className="eco-card overflow-hidden flex flex-col justify-between md:col-span-2 lg:col-span-1">
              <div>
                <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#7AC48E]">{a.platformerTag}</span>
                  {cleared.platformer ? (
                    <span className="inline-flex items-center gap-1 text-[#7AC48E] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{a.clearedTag}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1">
                      <Music2 className="w-3 h-3 text-[#F4D35E]" />
                      <span>{a.platformerMeta}</span>
                    </span>
                  )}
                </div>

                {/* Live Pixel Runner Scene Preview */}
                <div className="relative aspect-[16/9] bg-gradient-to-b from-[#CFEBF5] via-[#E5F4EC] to-[#D9CEB8] overflow-hidden border-b-[2.5px] border-[#1E3124]">
                  <div className="absolute inset-x-0 bottom-0 h-8 bg-[#D9CEB8] border-t-2 border-[#1E3124]" />
                  <div className="absolute inset-x-0 bottom-8 h-3 bg-[#6DB47E]" />

                  <div
                    className="absolute top-5 left-1/2 -translate-x-1/2 flex items-center gap-4 transition-transform duration-200"
                    style={{
                      transform: `translate(-50%, ${previewFrame % 2 === 0 ? '0px' : '-4px'})`,
                    }}
                  >
                    <PixelSandboxItemSvg itemId="pet-bottle" size={28} />
                    <PixelSandboxItemSvg itemId="banana-peel" size={28} />
                    <PixelSandboxItemSvg itemId="used-battery" size={28} />
                  </div>

                  <div className="absolute bottom-3 inset-x-4 flex items-end justify-between">
                    <div
                      className="flex items-end gap-1.5 transition-transform duration-200"
                      style={{
                        transform: `translateY(${previewFrame % 2 === 1 ? '-6px' : '0px'})`,
                      }}
                    >
                      <KikoSprite mood="happy" size={34} />
                      <RakaSprite mood="happy" facing="right" size={68} />
                    </div>
                    <div className="flex items-end gap-1.5">
                      <PixelBinSvg bin="organic" size={34} />
                      <PixelBinSvg bin="recyclable" size={34} />
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold text-[#2E6744] mb-1">{a.platformerKicker}</p>
                  <h2 className="font-pixel text-2xl font-bold text-[#1E3124] mb-2">
                    {a.platformerTitle}
                  </h2>
                  <p className="font-sans text-sm text-[#3A5241] leading-relaxed">
                    {a.platformerDesc}
                  </p>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                <button
                  type="button"
                  onClick={() => setSelectedMode('platformer')}
                  className="pixel-btn w-full inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm sm:text-base font-bold text-white bg-[#2E6744] hover:bg-[#1E4F33] whitespace-nowrap cursor-pointer"
                >
                  <Footprints className="w-4 h-4" />
                  <span>{cleared.platformer ? a.platformerReplayBtn : a.platformerPlayBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          </div>

          {/* GAME 4: SECRET FINAL BOSS VAULT (UNLOCKS AFTER BEATING ALL 3 GAMES!) */}
          <div className="mb-6">
            {bossUnlocked ? (
              <article className="border-[3px] border-[#1E3124] shadow-[5px_5px_0_#1E3124] bg-gradient-to-r from-[#FDF4F0] via-[#FEFCE8] to-[#EAF7E6] text-[#1E3124] overflow-hidden">
                <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#F4D35E]">
                    <Flame className="w-4 h-4 text-[#D96B43]" />
                    <span>{a.bossUnlockedHeader}</span>
                  </span>
                  <span className="font-bold text-[#7AC48E]">
                    {cleared.boss ? a.bossClearedTrue : a.bossSealsBroken}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-[#FDE8E2] border-[2.5px] border-[#1E3124] shadow-[3px_3px_0_#1E3124] flex items-center justify-center shrink-0">
                      <Skull className="w-9 h-9 text-[#B44B27]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#B44B27] mb-1">{a.bossKicker}</p>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#1E3124] mb-1.5">
                        {a.bossTitle}
                      </h2>
                      <p className="font-sans text-sm text-[#3A5241] max-w-2xl leading-relaxed">
                        {a.bossDesc}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 w-full lg:w-auto shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setJustUnlockedBoss(false);
                        setBossInitialMode('story');
                        setSelectedMode('boss');
                      }}
                      className="pixel-btn w-full lg:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[50px] text-sm sm:text-base font-bold text-white bg-[#D96B43] hover:bg-[#B44B27] whitespace-nowrap cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>{cleared.boss ? a.bossRematchBtn : a.bossPlayBtn}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    {cleared.boss && (
                      <button
                        type="button"
                        onClick={() => {
                          setJustUnlockedBoss(false);
                          setBossInitialMode('endless');
                          setSelectedMode('boss');
                        }}
                        className="pixel-btn w-full lg:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] text-xs sm:text-sm font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
                      >
                        <InfinityIcon className="w-4 h-4" />
                        <span>
                          {a.endlessBtn}
                          {progress.endlessBestWave > 0
                            ? a.endlessBestSuffix(progress.endlessBestWave)
                            : ''}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ) : (
              <div className="eco-card-yellow p-5 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-[#1E3124] border-2 border-[#1E3124] flex items-center justify-center shrink-0">
                      <Lock className="w-7 h-7 text-[#F4D35E]" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#9A3412] uppercase tracking-wider mb-1">
                        {a.bossLockedKicker(clearedCount)}
                      </p>
                      <h2 className="text-xl sm:text-2xl font-bold text-[#1E3124] mb-1">
                        {a.bossLockedTitle}
                      </h2>
                      <p className="font-sans text-xs sm:text-sm text-[#3A5241]">
                        {a.bossLockedDesc}
                      </p>
                    </div>
                  </div>

                  {/* 3 Seal Checkboxes */}
                  <div className="grid grid-cols-3 gap-2 shrink-0 text-xs">
                    {[
                      { id: 'story', label: a.sealStory, done: cleared.story },
                      { id: 'sniper', label: a.sealSniper, done: cleared.sniper },
                      { id: 'platformer', label: a.sealDash, done: cleared.platformer },
                    ].map((seal) => (
                      <div
                        key={seal.id}
                        className={`px-3 py-2 border-2 border-[#1E3124] text-center font-bold whitespace-nowrap ${
                          seal.done
                            ? 'bg-[#DDF3E4] text-[#2E6744]'
                            : 'bg-[#FAFDF8] text-[#647769]'
                        }`}
                      >
                        <div>{seal.label}</div>
                        <div className="text-[11px] mt-0.5">
                          {seal.done ? a.sealCleared : a.sealLocked}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Shared Badge Progress Footer Strip */}
          <div className="eco-card-sage p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <EcoGuardianBadgeSvg
                  size={44}
                  unlocked={Boolean(progress.unlockedBadges.eco_guardian)}
                />
                <CautionaryBadgeSvg
                  size={44}
                  unlocked={Boolean(progress.unlockedBadges.cautionary_callout)}
                />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1E3124]">{a.footerTitle}</p>
                <p className="font-sans text-xs text-[#3A5241]">{a.footerBody}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenGuide}
              className="pixel-btn px-4 py-2 min-h-[44px] text-xs sm:text-sm font-bold text-[#1E3124] bg-[#FAFDF8] hover:bg-[#FEF8CF] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.game.guideBtn}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={gameStageRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 bg-[#17281D] overflow-y-auto p-2 sm:p-4 flex flex-col'
          : 'bg-meadow-pattern py-4 sm:py-6 min-h-[calc(100vh-140px)]'
      }
    >
      <div
        className={
          isFullscreen
            ? 'w-full max-w-[1360px] mx-auto flex-1 flex flex-col justify-center'
            : 'max-w-5xl mx-auto px-3 sm:px-6'
        }
      >
        {/* Instant Celebration Banner the moment the player clears their 3rd game! */}
        {justUnlockedBoss && selectedMode !== 'boss' && (
          <div className="mb-4 border-[3px] border-[#1E3124] shadow-[4px_4px_0_#1E3124] bg-gradient-to-r from-[#FEF8CF] via-[#FDF4F0] to-[#EAF7E6] text-[#1E3124] p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-pixel">
            <div className="flex items-center gap-3">
              <Flame className="w-7 h-7 text-[#D96B43] shrink-0" />
              <div>
                <p className="text-sm sm:text-base font-bold text-[#B44B27]">
                  {a.unlockBannerTitle}
                </p>
                <p className="font-sans text-xs sm:text-sm text-[#3A5241]">
                  {a.unlockBannerBody}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setJustUnlockedBoss(false);
                setBossInitialMode('story');
                setSelectedMode('boss');
              }}
              className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold text-white bg-[#D96B43] hover:bg-[#B44B27] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Skull className="w-4 h-4" />
              <span>{a.unlockBannerBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Compact Top Game Switcher & Fullscreen Bar */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 font-pixel ${
            isFullscreen ? 'mb-2.5' : 'mb-4'
          }`}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                exitFullscreen();
                setSelectedMode('choose');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-xs sm:text-sm font-bold text-[#1E3124] bg-[#FAFDF8] hover:bg-[#FEF8CF] border-2 border-[#1E3124] shadow-[2px_2px_0_#BDD7B3] whitespace-nowrap cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#2E6744]" />
              <span>{a.allGamesBtn}</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-pressed={isFullscreen}
              title={isFullscreen ? a.exitFullscreenBtn : a.fullscreenBtn}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] text-xs sm:text-sm font-bold border-2 border-[#1E3124] whitespace-nowrap cursor-pointer transition-colors ${
                isFullscreen
                  ? 'bg-[#F4D35E] text-[#1E3124] hover:bg-[#E8C13E] shadow-[2px_2px_0_#0D1711]'
                  : 'bg-[#1E3124] text-[#FAFDF8] hover:bg-[#2E6744] shadow-[2px_2px_0_#BDD7B3]'
              }`}
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" />
                  <span>{a.exitFullscreenBtn}</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5 text-[#F4D35E]" />
                  <span>{a.fullscreenBtn}</span>
                </>
              )}
            </button>
          </div>

          <div
            role="tablist"
            aria-label={a.hubTitle}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E2F1DB] border-2 border-[#1E3124]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'story'}
              onClick={() => setSelectedMode('story')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                selectedMode === 'story'
                  ? 'bg-[#3A7D54] text-white'
                  : 'text-[#1E3124] hover:bg-[#FAFDF8]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{a.tabStory}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'sniper'}
              onClick={() => setSelectedMode('sniper')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                selectedMode === 'sniper'
                  ? 'bg-[#F4D35E] text-[#1E3124]'
                  : 'text-[#1E3124] hover:bg-[#FAFDF8]'
              }`}
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>{a.tabSniper}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={selectedMode === 'platformer'}
              onClick={() => setSelectedMode('platformer')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                selectedMode === 'platformer'
                  ? 'bg-[#2E6744] text-white'
                  : 'text-[#1E3124] hover:bg-[#FAFDF8]'
              }`}
            >
              <Footprints className="w-3.5 h-3.5" />
              <span>{a.tabPlatformer}</span>
            </button>

            {bossUnlocked && (
              <button
                type="button"
                role="tab"
                aria-selected={selectedMode === 'boss'}
                onClick={() => {
                  setJustUnlockedBoss(false);
                  setBossInitialMode('story');
                  setSelectedMode('boss');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs sm:text-sm font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  selectedMode === 'boss'
                    ? 'bg-[#B44B27] text-[#FEF8CF]'
                    : 'bg-[#1E3124] text-[#F4D35E] hover:bg-[#2B4333]'
                }`}
              >
                <Skull className="w-3.5 h-3.5" />
                <span>{a.tabBoss}</span>
              </button>
            )}
          </div>
        </div>

        {selectedMode === 'story' && (
          <ClassicStoryGame
            progress={progress}
            t={t}
            onCompleteRun={(score, badge) => handleGameComplete(score, badge, 'story')}
            onOpenVolunteer={handleOpenVolunteer}
            onOpenGuide={handleOpenGuide}
          />
        )}

        {selectedMode === 'sniper' && (
          <SniperGame
            progress={progress}
            t={t}
            onCompleteRun={(score, badge) => handleGameComplete(score, badge, 'sniper')}
            onOpenVolunteer={handleOpenVolunteer}
            onOpenGuide={handleOpenGuide}
          />
        )}

        {selectedMode === 'platformer' && (
          <PlatformerGame
            progress={progress}
            t={t}
            onCompleteRun={(score, badge) => handleGameComplete(score, badge, 'platformer')}
            onOpenVolunteer={handleOpenVolunteer}
            onOpenGuide={handleOpenGuide}
          />
        )}

        {selectedMode === 'boss' && bossUnlocked && (
          <TrashBossGame
            key={bossInitialMode}
            progress={progress}
            t={t}
            initialMode={bossInitialMode}
            onCompleteRun={(score, badge) => handleGameComplete(score, badge, 'boss')}
            onSaveEndlessRecord={onSaveEndlessRecord}
            onOpenVolunteer={handleOpenVolunteer}
            onOpenGuide={handleOpenGuide}
          />
        )}
      </div>
    </section>
  );
}
