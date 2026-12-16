import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Crosshair,
  Footprints,
  HeartHandshake,
  Infinity as InfinityIcon,
  Leaf,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { WASTE_CATEGORIES } from '../data/educationData';
import type { TranslationBundle } from '../i18n';
import { PixelBinSvg, PixelEcoMotif, PixelGrowingPlant } from './EcoDecorations';
import { EcoGuardianBadgeSvg, KikoSprite, RakaSprite } from './Sprites';

export interface BossBattleStats {
  elapsedSec: number;
  grazes: number;
  bombsUsed: number;
  powerupsGrabbed: number;
  heartsLeft: number;
  score: number;
}

interface GrandFinaleEpilogueProps {
  stats: BossBattleStats;
  t: TranslationBundle;
  onRematch: () => void;
  onStartEndless: () => void;
  onOpenVolunteer: () => void;
  onOpenGuide: () => void;
}

const TOTAL_ACTS = 6;

export function GrandFinaleEpilogue({
  stats,
  t,
  onRematch,
  onStartEndless,
  onOpenVolunteer,
  onOpenGuide,
}: GrandFinaleEpilogueProps) {
  const [act, setAct] = useState(0);
  const [pledgedIds, setPledgedIds] = useState<string[]>([
    'carry-reusables',
    'separate-wet-dry',
  ]);
  const [sparkTick, setSparkTick] = useState(0);

  const ep = t.epilogue;

  useEffect(() => {
    const id = window.setInterval(() => setSparkTick((s) => (s + 1) % 4), 420);
    return () => window.clearInterval(id);
  }, []);

  const togglePledge = (id: string) => {
    setPledgedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const nextAct = () => setAct((a) => Math.min(TOTAL_ACTS - 1, a + 1));
  const prevAct = () => setAct((a) => Math.max(0, a - 1));

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const act2Icons = [Compass, Crosshair, Footprints];
  const act2Styles = [
    { card: 'eco-card', tag: 'text-[#2E6744]', border: 'border-[#D7E9CF]', lesson: 'text-[#2E6744]' },
    { card: 'eco-card-yellow', tag: 'text-[#9A3412]', border: 'border-[#EFE2A4]', lesson: 'text-[#9A3412]' },
    { card: 'eco-card-sage', tag: 'text-[#2E6744]', border: 'border-[#CFE3C8]', lesson: 'text-[#2E6744]' },
  ];

  const act4Visuals = [
    { bg: 'bg-[#EAF7E6]', motif: 'sprout' as const, titleColor: 'text-[#2E6744]' },
    { bg: 'bg-[#E5F4F8]', motif: 'river' as const, titleColor: 'text-[#1E3124]' },
    { bg: 'bg-[#FEFCE8]', motif: 'sunflower' as const, titleColor: 'text-[#9A3412]' },
  ];

  return (
    <div className="bg-gradient-to-b from-[#EAF7E6] via-[#FAFDF8] to-[#FEFCE8] text-[#1E3124] font-pixel">
      {/* Top Sunlit Epilogue Progress Bar */}
      <div className="px-4 sm:px-6 py-3 bg-[#E2F1DB] border-b-2 border-[#1E3124] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#2E6744]" />
          <span className="text-xs sm:text-sm font-bold text-[#1E3124] tracking-wide">
            {ep.progressBar(act + 1, TOTAL_ACTS)}
          </span>
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label={ep.progressBar(act + 1, TOTAL_ACTS)}>
          {Array.from({ length: TOTAL_ACTS }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setAct(idx)}
              aria-label={ep.progressBar(idx + 1, TOTAL_ACTS)}
              className={`h-2.5 transition-all cursor-pointer border-2 border-[#1E3124] ${
                idx === act
                  ? 'w-8 bg-[#F4D35E]'
                  : idx < act
                    ? 'w-4 bg-[#3A7D54]'
                    : 'w-4 bg-[#FAFDF8]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Main Illustrated Story Stage */}
      <div className="p-5 sm:p-8 md:p-10 min-h-[470px] flex flex-col justify-between">
        {/* ==================== ACT 1: THE MONSTER DISSOLVES ==================== */}
        {act === 0 && (
          <div className="max-w-3xl mx-auto w-full">
            <div className="bg-gradient-to-b from-[#BCE6F2] via-[#E1F4EC] to-[#FEF8CF] border-[3px] border-[#1E3124] shadow-[5px_5px_0_#BDD7B3] p-6 mb-6 relative overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex items-end gap-3">
                  <KikoSprite mood="happy" size={48} />
                  <RakaSprite mood="happy" facing="right" size={92} />
                </div>

                <div className="flex items-center gap-3">
                  <div
                    className="transition-transform duration-300"
                    style={{ transform: `translateY(${sparkTick % 2 === 0 ? '-4px' : '2px'})` }}
                  >
                    <PixelEcoMotif type="sunflower" size={52} />
                  </div>
                  <div
                    className="transition-transform duration-300"
                    style={{ transform: `translateY(${sparkTick % 2 === 1 ? '-4px' : '2px'})` }}
                  >
                    <PixelGrowingPlant stage={4} />
                  </div>
                  <div
                    className="transition-transform duration-300"
                    style={{ transform: `translateY(${sparkTick % 2 === 0 ? '-4px' : '2px'})` }}
                  >
                    <PixelEcoMotif type="tree" size={54} />
                  </div>
                </div>
              </div>
              <div className="mt-4 h-3 bg-[#4E9467] border-t-2 border-[#1E3124]" />
            </div>

            <p className="text-xs font-bold text-[#2E6744] uppercase tracking-widest mb-1.5">
              {ep.act1Kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1E3124] mb-4 leading-tight">
              {ep.act1Title}
            </h2>

            <div className="bg-[#FAFDF8] border-[2.5px] border-[#1E3124] shadow-[4px_4px_0_#BDD7B3] p-5 space-y-3 font-sans text-sm sm:text-base text-[#2F4536] leading-relaxed">
              <p>{ep.act1P1}</p>
              <p className="text-[#2E6744] font-medium italic">{ep.act1Quote}</p>
              <p className="font-semibold text-[#1E3124]">{ep.act1P3}</p>
            </div>
          </div>
        )}

        {/* ==================== ACT 2: CALLBACK TO ALL 3 GAMES ==================== */}
        {act === 1 && (
          <div className="max-w-4xl mx-auto w-full">
            <p className="text-xs font-bold text-[#2E6744] uppercase tracking-widest mb-1.5">
              {ep.act2Kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1E3124] mb-3 leading-tight">
              {ep.act2Title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#3A5241] mb-6 leading-relaxed">
              {ep.act2Intro}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ep.act2Cards.map((card, i) => {
                const Icon = act2Icons[i] ?? Compass;
                const style = act2Styles[i] ?? act2Styles[0];
                return (
                  <div key={card.tag} className={`${style.card} p-4 flex flex-col justify-between`}>
                    <div>
                      <div className={`flex items-center gap-2 ${style.tag} text-xs font-bold mb-2`}>
                        <Icon className="w-4 h-4" />
                        <span>{card.tag}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#1E3124] mb-2">{card.title}</h3>
                      <p className="font-sans text-xs sm:text-sm text-[#3A5241] leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                    <div className={`mt-4 pt-2 border-t-2 ${style.border} text-xs ${style.lesson} font-bold`}>
                      {card.lesson}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== ACT 3: THE 4 ECO STREAMS ==================== */}
        {act === 2 && (
          <div className="max-w-4xl mx-auto w-full">
            <p className="text-xs font-bold text-[#2E6744] uppercase tracking-widest mb-1.5">
              {ep.act3Kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1E3124] mb-3 leading-tight">
              {ep.act3Title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#3A5241] mb-5 leading-relaxed">
              {ep.act3Intro}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {WASTE_CATEGORIES.map((cat) => {
                const loc = t.learn.categories[cat.id];
                return (
                  <div
                    key={cat.id}
                    className="bg-[#FAFDF8] text-[#1E3124] border-[2.5px] border-[#1E3124] shadow-[4px_4px_0_#BDD7B3] p-4 flex items-start gap-3.5"
                  >
                    <PixelBinSvg bin={cat.id} size={46} />
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-0.5">
                        <h3 className="text-base font-bold">{loc?.name ?? cat.name}</h3>
                        <span className="text-xs font-bold text-[#2E6744]">
                          ({loc?.binLabel ?? cat.binLabel})
                        </span>
                      </div>
                      <p className="font-sans text-xs sm:text-sm text-[#3A5241] leading-snug">
                        {loc?.whatItBecomes ?? cat.whatItBecomes}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== ACT 4: REAL INDONESIA IMPACT ==================== */}
        {act === 3 && (
          <div className="max-w-3xl mx-auto w-full">
            <p className="text-xs font-bold text-[#9A3412] uppercase tracking-widest mb-1.5">
              {ep.act4Kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1E3124] mb-4 leading-tight">
              {ep.act4Title}
            </h2>

            <div className="bg-[#FAFDF8] border-[2.5px] border-[#1E3124] shadow-[4px_4px_0_#BDD7B3] p-5 sm:p-6 space-y-4 font-sans text-sm sm:text-base text-[#2F4536] leading-relaxed">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center font-pixel">
                {ep.act4Stats.map((item, i) => {
                  const vis = act4Visuals[i] ?? act4Visuals[0];
                  return (
                    <div key={item.title} className={`${vis.bg} border-2 border-[#1E3124] p-3`}>
                      <div className="flex justify-center mb-1.5">
                        <PixelEcoMotif type={vis.motif} size={34} />
                      </div>
                      <p className={`text-lg font-bold ${vis.titleColor}`}>{item.title}</p>
                      <p className="font-sans text-xs text-[#3A5241]">{item.desc}</p>
                    </div>
                  );
                })}
              </div>

              <p>{ep.act4P1}</p>
              <p className="text-[#2E6744] font-medium">{ep.act4P2}</p>
            </div>
          </div>
        )}

        {/* ==================== ACT 5: YOUR PERSONAL ECO PLEDGE ==================== */}
        {act === 4 && (
          <div className="max-w-3xl mx-auto w-full">
            <p className="text-xs font-bold text-[#2E6744] uppercase tracking-widest mb-1.5">
              {ep.act5Kicker}
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#1E3124] mb-2 leading-tight">
              {ep.act5Title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#3A5241] mb-5">{ep.act5Intro}</p>

            <div className="space-y-3">
              {ep.pledges.map((pledge) => {
                const selected = pledgedIds.includes(pledge.id);
                return (
                  <button
                    key={pledge.id}
                    type="button"
                    onClick={() => togglePledge(pledge.id)}
                    className={`w-full text-left p-4 border-[2.5px] border-[#1E3124] transition-all flex items-start gap-3.5 cursor-pointer ${
                      selected
                        ? 'bg-[#FEF8CF] shadow-[4px_4px_0_#1E3124] -translate-y-0.5'
                        : 'bg-[#FAFDF8] hover:bg-[#EAF7E6] shadow-[3px_3px_0_#BDD7B3]'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 mt-0.5 border-2 border-[#1E3124] flex items-center justify-center shrink-0 ${
                        selected ? 'bg-[#3A7D54] text-white' : 'bg-white'
                      }`}
                    >
                      {selected && <Check className="w-4 h-4 stroke-[3]" />}
                    </div>
                    <div>
                      <p className="text-sm sm:text-base font-bold text-[#1E3124]">
                        {pledge.title}
                      </p>
                      <p className="font-sans text-xs sm:text-sm text-[#3A5241] mt-0.5">
                        {pledge.detail}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== ACT 6: GRAND CHAMPION CREDITS & CTA ==================== */}
        {act === 5 && (
          <div className="max-w-3xl mx-auto w-full text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <RakaSprite mood="happy" facing="right" size={84} />
              <div className="relative">
                <EcoGuardianBadgeSvg size={94} unlocked={true} />
                <div className="absolute -top-2 -right-2 bg-[#F4D35E] text-[#1E3124] border-2 border-[#1E3124] px-1.5 py-0.5 text-[10px] font-bold">
                  {ep.act6ClearTag}
                </div>
              </div>
              <KikoSprite mood="happy" size={50} />
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2E6744] mb-1">
              <Trophy className="w-4 h-4 text-[#D9AE34]" />
              <span>{ep.act6Kicker}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#1E3124] mb-2">{ep.act6Title}</h2>
            <p className="font-sans text-sm sm:text-base text-[#3A5241] max-w-xl mx-auto mb-6">
              {ep.act6Body(pledgedIds.length)}
            </p>

            {/* Boss Battle Final Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6 tabular-nums">
              <div className="bg-[#FAFDF8] border-2 border-[#1E3124] shadow-[3px_3px_0_#BDD7B3] p-3">
                <p className="text-[11px] text-[#4A6151]">{ep.statClearTime}</p>
                <p className="text-xl font-bold text-[#1E3124]">{formatTime(stats.elapsedSec)}</p>
              </div>
              <div className="bg-[#FAFDF8] border-2 border-[#1E3124] shadow-[3px_3px_0_#BDD7B3] p-3">
                <p className="text-[11px] text-[#4A6151]">{ep.statBulletGrazes}</p>
                <p className="text-xl font-bold text-[#9A3412]">{stats.grazes}</p>
              </div>
              <div className="bg-[#FAFDF8] border-2 border-[#1E3124] shadow-[3px_3px_0_#BDD7B3] p-3">
                <p className="text-[11px] text-[#4A6151]">{ep.statPowerupsUsed}</p>
                <p className="text-xl font-bold text-[#2E6744]">{stats.powerupsGrabbed}</p>
              </div>
              <div className="bg-[#FEF8CF] border-2 border-[#1E3124] shadow-[3px_3px_0_#1E3124] p-3">
                <p className="text-[11px] text-[#7C5E10]">{ep.statFinalScore}</p>
                <p className="text-xl font-bold text-[#1E3124]">{stats.score.toLocaleString()}</p>
              </div>
            </div>

            {/* Endless Mode Unlock Callout Banner */}
            <div className="mb-6 bg-gradient-to-r from-[#FEF8CF] via-[#EAF7E6] to-[#E0F2FE] border-[2.5px] border-[#1E3124] shadow-[4px_4px_0_#1E3124] p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#1E3124] text-[#F4D35E] flex items-center justify-center shrink-0">
                  <InfinityIcon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#B44B27] uppercase tracking-wider">
                    {ep.endlessBonusKicker}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#1E3124]">
                    {ep.endlessBonusTitle}
                  </p>
                  <p className="font-sans text-xs text-[#3A5241]">{ep.endlessBonusDesc}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onStartEndless}
                className="pixel-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[48px] text-sm font-bold text-white bg-[#D96B43] hover:bg-[#B44B27] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <InfinityIcon className="w-4 h-4" />
                <span>{ep.playEndlessBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Real Action CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={onOpenVolunteer}
                className="pixel-btn inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[50px] text-sm sm:text-base font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>{ep.volunteerCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenGuide}
                className="pixel-btn inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[50px] text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
              >
                <Leaf className="w-4 h-4" />
                <span>{ep.guideCta}</span>
              </button>

              <button
                type="button"
                onClick={onRematch}
                className="pixel-btn inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[50px] text-sm font-bold text-[#1E3124] bg-[#FAFDF8] hover:bg-[#FEF8CF] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>{ep.rematchCta}</span>
              </button>
            </div>
          </div>
        )}

        {/* Bottom Navigation Bar */}
        <div className="mt-8 pt-4 border-t-2 border-[#D7E9CF] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={prevAct}
            disabled={act === 0}
            className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold text-[#1E3124] bg-[#FAFDF8] hover:bg-[#E2F1DB] disabled:opacity-35 disabled:cursor-default whitespace-nowrap cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{ep.prevBtn}</span>
          </button>

          <div className="hidden sm:flex items-center gap-2 text-xs text-[#2E6744] font-bold">
            <ShieldCheck className="w-4 h-4 text-[#3A7D54]" />
            <span>{act === TOTAL_ACTS - 1 ? ep.certUnlocked : ep.fullMessageNote}</span>
          </div>

          {act < TOTAL_ACTS - 1 ? (
            <button
              type="button"
              onClick={nextAct}
              className="pixel-btn inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] whitespace-nowrap cursor-pointer"
            >
              <span>{act === 4 ? ep.lockPledgeBtn : ep.continueStoryBtn}</span>
              {act === 4 ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <ArrowRight className="w-4 h-4" />
              )}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setAct(0)}
              className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] text-xs sm:text-sm font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
            >
              <span>{ep.replayEndingBtn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
