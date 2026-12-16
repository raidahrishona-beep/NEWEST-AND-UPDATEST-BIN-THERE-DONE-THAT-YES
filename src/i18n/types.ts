import type { CharityCause, CharityScope } from '../data/charityData';
import type { WasteBinId } from '../data/educationData';
import type { VolunteerFocus, VolunteerRegion } from '../data/volunteerData';
import type { PowerupKind } from '../components/BossPowerupSprites';

export type LanguageCode = 'id' | 'jv' | 'de' | 'btk' | 'ru' | 'es' | 'fr' | 'jam' | 'en';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  greeting: string;
  regionNote: string;
}

export interface CharitiesTranslations {
  volunteerBannerCta: string;
  kicker: string;
  title: string;
  subtitle: string;
  volunteerBtn: string;
  directLinksBadge: string;
  smartGivingLabel: string;
  tips: { title: string; detail: string }[];
  searchPlaceholder: string;
  showingCount: (shown: number, total: number) => string;
  resetBtn: string;
  scopeLabel: string;
  allScopes: string;
  scopes: Record<CharityScope, string>;
  causeLabel: string;
  allCauses: string;
  causes: Record<CharityCause, string>;
  noMatchTitle: string;
  noMatchBody: string;
  showAllBtn: string;
  supportsHeading: string;
  givingOptionsPrefix: string;
  donateBtn: string;
  items: Record<
    string,
    {
      locationDetail: string;
      summary: string;
      donationImpact: string[];
      givingOptions: string;
    }
  >;
}

export interface ArcadeHubTranslations {
  hubKicker: string;
  hubTitle: string;
  bossUnlockedCount: string;
  bossLockedCount: (cleared: number) => string;
  clearedTag: string;
  storyTag: string;
  storyMeta: string;
  storyDesc: string;
  storyPlayBtn: string;
  storyReplayBtn: string;
  storyScoreLockHint: string;
  sniperTag: string;
  sniperMeta: string;
  sniperKicker: string;
  sniperTitle: string;
  sniperDesc: string;
  sniperPlayBtn: string;
  sniperReplayBtn: string;
  platformerTag: string;
  platformerMeta: string;
  platformerKicker: string;
  platformerTitle: string;
  platformerDesc: string;
  platformerPlayBtn: string;
  platformerReplayBtn: string;
  bossUnlockedHeader: string;
  bossClearedTrue: string;
  bossSealsBroken: string;
  bossKicker: string;
  bossTitle: string;
  bossDesc: string;
  bossPlayBtn: string;
  bossRematchBtn: string;
  endlessBtn: string;
  endlessBestSuffix: (wave: number) => string;
  bossLockedKicker: (cleared: number) => string;
  bossLockedTitle: string;
  bossLockedDesc: string;
  sealStory: string;
  sealSniper: string;
  sealDash: string;
  sealCleared: string;
  sealLocked: string;
  footerTitle: string;
  footerBody: string;
  unlockBannerTitle: string;
  unlockBannerBody: string;
  unlockBannerBtn: string;
  allGamesBtn: string;
  fullscreenBtn: string;
  exitFullscreenBtn: string;
  tabStory: string;
  tabSniper: string;
  tabPlatformer: string;
  tabBoss: string;
}

export interface SniperNpcTranslation {
  codename: string;
  hoverDescription: string;
  actionTag: string;
  ecoFact: string;
  taggedQuip: string;
}

export interface SniperTranslations {
  cartridgeTitle: string;
  titleKicker: string;
  titleHeading: string;
  titleBody: string;
  intelModeLabel: string;
  intelOnTitle: string;
  intelOnDesc: string;
  intelOffTitle: string;
  intelOffDesc: string;
  controlsTouch: string;
  controlsMouse: string;
  controlsZoom: string;
  startBtn: string;
  targetGuideTitle: string;
  tagPolluters: string;
  tagPollutersDesc: string;
  protectCitizens: string;
  protectCitizensDesc: string;
  badgeLockHint: string;
  hudLeft: string;
  hudDarts: string;
  hudPts: string;
  scopeIntelPrefix: string;
  visualOnlyHint: string;
  shootPromptLine: string;
  zoomScopeBtn: string;
  zoomWideBtn: string;
  intelToggleOn: string;
  intelToggleOff: string;
  buttonFireSafe: string;
  clickToShoot: string;
  shootLockedBtn: (ammo: number) => string;
  shootDartBtn: (ammo: number) => string;
  targetInCrosshair: string;
  inspectVisualAnim: string;
  missionBriefingPrefix: (n: number, loc: string) => string;
  dragToLookHint: string;
  missTag: string;
  missTitle: string;
  missDetail: string;
  bustedTag: (pts: number, streak: number) => string;
  caughtTitle: (name: string, tag: string) => string;
  friendlyTag: string;
  friendlyTitle: (name: string, tag: string) => string;
  debriefClear: (n: number) => string;
  debriefFriendlyFail: string;
  debriefAmmoFail: string;
  debriefStarClean: string;
  debriefNoStar: string;
  debriefStats: (caught: number, total: number, friendly: number, shots: number) => string;
  retryMissionBtn: string;
  nextMissionBtn: (n: number) => string;
  viewFinalBadgeBtn: string;
  endingHeaderPrefix: string;
  endingScoreMeta: (passed: number, total: number, pts: number) => string;
  endingGoodTitle: string;
  endingBadTitle: string;
  endingStatsLine: (passed: number, total: number, pts: number, acc: number) => string;
  endingGoodBody: string;
  endingBadBody: string;
  fieldLogTitle: string;
  fieldLogItemStats: (caught: number, total: number, friendly: number) => string;
  fieldLogNone: string;
  missions: Record<
    string,
    {
      title: string;
      location: string;
      briefing: string;
      npcs: Record<string, SniperNpcTranslation>;
    }
  >;
}

export interface PlatformerTranslations {
  chromeTitle: string;
  collectedHud: (n: number) => string;
  musicOff: string;
  musicOn: string;
  restartBtn: string;
  titleKicker: string;
  titleHeading: string;
  titleBody: string;
  keyboardTitle: string;
  keyboardJump: string;
  keyboardDuck: string;
  touchTitle: string;
  touchBody: string;
  startBtn: string;
  binsGuideBtn: string;
  binsAheadLabel: string;
  bpmLabel: string;
  bestLabel: (score: number) => string;
  introCutsceneLabel: string;
  toEcoBinsLabel: string;
  bagLabel: (n: number) => string;
  dodgedLabel: (n: number) => string;
  skipIntroBtn: string;
  canvasSpeaker: string;
  canvasIntroLine1: (itemName: string) => string;
  canvasIntroLine2: string;
  canvasStationSign: string;
  canvasStationToast: string;
  canvasDuckSign: string;
  canvasOuchToast: string;
  koTitle: string;
  koBody: (dodged: number, collected: number) => string;
  retryDashBtn: string;
  sortCollectedBtn: string;
  duckPad: string;
  jumpPad: string;
  controlsHint: string;
  lastPickedPrefix: string;
  sortReachedKicker: string;
  sortBonusKicker: string;
  sortTitle: string;
  sortItemCounter: (cur: number, total: number) => string;
  sortCorrectCounter: (n: number) => string;
  sortBackpackLabel: string;
  sortPrompt: string;
  sortSpotOn: string;
  sortWrongPrefix: string;
  sortNextBtn: string;
  sortFinalScoreBtn: string;
  badgeEcoGuardian: string;
  badgeWakeUp: string;
  resultsGoodTitle: string;
  resultsBadTitle: string;
  resultsGoodBody: string;
  resultsBadBody: string;
  statEcoScore: string;
  statTrashPicked: string;
  statDodged: string;
  statBinsSorted: string;
  playAgainBtn: string;
  joinCleanupBtn: string;
}

export interface BossTranslations {
  chromeStoryTitle: string;
  chromeEndlessTitle: (wave: number, score: string) => string;
  musicOff: string;
  musicOn: string;
  retryBtn: string;
  briefingKicker: string;
  briefingTitle: string;
  briefingBody: string;
  keyboardTitle: string;
  keyboardMove: string;
  keyboardBomb: string;
  touchTitle: string;
  touchBody: string;
  fightBossBtn: string;
  rematchBossBtn: string;
  playEndlessBtn: string;
  endlessLockHint: string;
  radarHeader: string;
  radarSub: string;
  survivalTipTitle: string;
  survivalTipBody: string;
  endlessUnlockedTitle: string;
  bestWaveLabel: string;
  wavePrefix: (w: number) => string;
  highScoreLabel: string;
  powerups: Record<PowerupKind, { label: string; desc: string }>;
  hudShield: string;
  hudBombs: (n: number) => string;
  hudGraze: (g: number, pct: number) => string;
  holdFocusPad: string;
  ecoNovaPad: (n: number) => string;
  controlsLine1: string;
  controlsLine2: string;
  bannerPhase1: string;
  bannerPhase2: string;
  bannerPhase3: string;
  bannerDesperation: string;
  bannerEcoNova: string;
  bannerPurified: string;
  toastArmorCracked: string;
  toastMeltdown: string;
  toastOverdrive: string;
  toastShieldBlock: string;
  toastHit: string;
  toastExtraBomb: string;
  waveWord: string;
  enragedWord: string;
  waveClearedBanner: (w: number, bonus: string) => string;
  waveClearToast: (w: number) => string;
  hudStoryOverdrive: string;
  waveArchetypes: [string, string, string, string];
  endlessRunComplete: string;
  reachedWave: (w: number) => string;
  newRecordBadge: string;
  finalScoreLabel: string;
  survivalTimeLabel: string;
  maxMultiplierLabel: string;
  grazesWord: string;
  allTimeBestLabel: string;
  runEndlessAgainBtn: string;
  briefingBtn: string;
  defeatedTitle: string;
  defeatedBody: (hpPct: number, phaseText: string, grazes: number) => string;
  finalDesperationLabel: string;
  phaseLabel: (p: number) => string;
  flyBackInBtn: string;
}

export interface EpilogueTranslations {
  progressBar: (act: number, total: number) => string;
  act1Kicker: string;
  act1Title: string;
  act1P1: string;
  act1Quote: string;
  act1P3: string;
  act2Kicker: string;
  act2Title: string;
  act2Intro: string;
  act2Cards: { tag: string; title: string; body: string; lesson: string }[];
  act3Kicker: string;
  act3Title: string;
  act3Intro: string;
  act4Kicker: string;
  act4Title: string;
  act4Stats: { title: string; desc: string }[];
  act4P1: string;
  act4P2: string;
  act5Kicker: string;
  act5Title: string;
  act5Intro: string;
  pledges: { id: string; title: string; detail: string }[];
  act6ClearTag: string;
  act6Kicker: string;
  act6Title: string;
  act6Body: (count: number) => string;
  statClearTime: string;
  statBulletGrazes: string;
  statPowerupsUsed: string;
  statFinalScore: string;
  endlessBonusKicker: string;
  endlessBonusTitle: string;
  endlessBonusDesc: string;
  playEndlessBtn: string;
  volunteerCta: string;
  guideCta: string;
  rematchCta: string;
  prevBtn: string;
  certUnlocked: string;
  fullMessageNote: string;
  lockPledgeBtn: string;
  continueStoryBtn: string;
  replayEndingBtn: string;
}

export interface ExtendedTranslationBundle {
  charities: CharitiesTranslations;
  arcade: ArcadeHubTranslations;
  sniper: SniperTranslations;
  platformer: PlatformerTranslations;
  boss: BossTranslations;
  epilogue: EpilogueTranslations;
}

export interface CoreTranslationBundle {
  code: LanguageCode;
  languageName: string;
  changeLanguage: string;
  modal: {
    kicker: string;
    title: string;
    subtitle: string;
    continueBtn: string;
  };
  nav: {
    learn: string;
    guide: string;
    game: string;
    volunteer: string;
    charities: string;
    playStory: string;
  };
  footer: {
    tagline: string;
  };
  learn: {
    heroKicker: string;
    heroTitle: string;
    heroBody: string;
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroStats: [string, string, string];
    heroSceneHeader: string;
    heroSceneTag: string;
    natureImpact: Record<string, { stat: string; title: string; detail: string }>;
    guideKicker: string;
    guideTitle: string;
    guideSubtitle: string;
    breakdownPrefix: string;
    commonItemsHeading: string;
    prepStepsHeading: string;
    breakdownLabel: string;
    transformsLabel: string;
    whyMattersLabel: string;
    categories: Record<
      WasteBinId,
      {
        name: string;
        binLabel: string;
        tagline: string;
        decompositionTime: string;
        examples: string[];
        prepSteps: string[];
        whatItBecomes: string;
        whyItMatters: string;
      }
    >;
    sandboxKicker: string;
    sandboxTitle: string;
    sortedLabel: string;
    resetLabel: string;
    sandboxBoxTitle: string;
    itemCounter: (current: number, total: number) => string;
    sandboxPrompt: string;
    sandboxEmptyHint: string;
    correctBinText: string;
    wrongBinPrefix: string;
    nextItemBtn: string;
    sandboxItems: Record<string, { name: string; tip: string; decomposeNote: string }>;
    gardenHeader: string;
    gardenBloomed: (count: number, total: number) => string;
    gardenTitle: string;
    gardenStages: [string, string, string, string, string];
    habits: Record<string, string>;
    play32BitBtn: string;
    bankKicker: string;
    bankTitle: string;
    bankSteps: { step: string; detail: string }[];
    trophyHeader: string;
    bestScore: (score: number) => string;
    ecoGuardianName: string;
    ecoGuardianLocked: string;
    wakeUpName: string;
    wakeUpLocked: string;
    unlockedPrefix: string;
  };
  game: {
    cartridgeTitle: string;
    titleKicker: string;
    titleHeading: string;
    titleBody: string;
    startBtn: string;
    guideBtn: string;
    bestLabel: (score: number) => string;
    unlockedLabel: string;
    chPrefix: string;
    harmonyLabels: { starting: string; growing: string; thriving: string };
    restartBtn: string;
    pathHint: string;
    questBadge: string;
    pathGuidedTag: string;
    goToQuestionBtn: string;
    answerQuestionBtn: string;
    nextChapterBtn: string;
    unlockBadgeBtn: string;
    cluePrefix: string;
    questionPrefix: (chapterNum: number) => string;
    smartChoicePrefix: string;
    ecoCautionPrefix: string;
    floatingSmart: string;
    floatingCaution: string;
    endingCartridgeGood: string;
    endingCartridgeBad: string;
    endingScore: (score: number, total: number) => string;
    endingGoodKicker: string;
    endingBadKicker: string;
    endingGoodTitle: string;
    endingBadTitle: string;
    endingSmartSummary: (score: number, total: number) => string;
    endingGoodBody: string;
    endingBadBody: string;
    playAgainBtn: string;
    replayBadgeBtn: string;
    volunteerBtn: string;
    whySortKicker: string;
    whySortTitle: string;
    whySortIntro: string;
    improveHeading: string;
    chapterWord: string;
    recapHeading: string;
    cautionaryReasons: { title: string; body: string }[];
    chapters: Record<
      string,
      {
        title: string;
        location: string;
        introLine: string;
        hotspots: Record<
          string,
          {
            label: string;
            dialogue: string;
            choices?: Record<
              string,
              {
                label: string;
                outcomeText: string;
                lessonSummary: string;
                consequenceTag: string;
              }
            >;
          }
        >;
      }
    >;
  };
  volunteer: {
    kicker: string;
    title: string;
    subtitle: string;
    prepLabel: string;
    prepTips: { title: string; detail: string }[];
    searchPlaceholder: string;
    showingCount: (shown: number, total: number) => string;
    resetBtn: string;
    regionLabel: string;
    focusLabel: string;
    allRegions: string;
    allFocus: string;
    regions: Record<VolunteerRegion, string>;
    focuses: Record<VolunteerFocus, string>;
    noMatchTitle: string;
    noMatchBody: string;
    showAllBtn: string;
    howHelpLabel: string;
    visitWebsiteBtn: string;
    orgs: Record<
      string,
      {
        summary: string;
        activities: string[];
      }
    >;
  };
}

export type TranslationBundle = CoreTranslationBundle & ExtendedTranslationBundle;
