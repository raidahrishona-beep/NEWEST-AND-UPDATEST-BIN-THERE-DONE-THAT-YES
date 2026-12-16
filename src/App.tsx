import { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { Navbar, type ActivePage } from './components/Navbar';
import { LearnPage } from './components/LearnPage';
import { StoryGamePage } from './components/StoryGamePage';
import { VolunteerPage } from './components/VolunteerPage';
import { CharitiesPage } from './components/CharitiesPage';
import { LanguageModal, LanguageRibbon } from './components/LanguageModal';
import { PixelGrassStrip, PixelEcoMotif } from './components/EcoDecorations';
import {
  getTranslations,
  loadSavedLanguage,
  saveLanguage,
  type LanguageCode,
} from './i18n';
import {
  loadProgress,
  saveEndlessRecord,
  saveRunOutcome,
  saveSandboxScore,
  toggleDailyHabit,
  type BadgeId,
  type EcoGameId,
  type PlayerProgress,
} from './utils/storage';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('learn');
  const [progress, setProgress] = useState<PlayerProgress>(() => loadProgress());

  const [savedInitialLang] = useState<LanguageCode | null>(() => loadSavedLanguage());
  const [language, setLanguage] = useState<LanguageCode>(savedInitialLang ?? 'en');
  const [isFirstVisit, setIsFirstVisit] = useState<boolean>(savedInitialLang === null);
  const [showLanguageModal, setShowLanguageModal] = useState<boolean>(savedInitialLang === null);

  const t = getTranslations(language);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    saveLanguage(code);
    setIsFirstVisit(false);
    setShowLanguageModal(false);
  };

  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    if (page !== 'guide') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCompleteRun = (score: number, badge: BadgeId, gameId?: EcoGameId) => {
    const updated = saveRunOutcome(score, badge, gameId);
    setProgress(updated);
  };

  const handleUpdateSandboxScore = (correctCount: number) => {
    const updated = saveSandboxScore(correctCount);
    setProgress(updated);
  };

  const handleToggleHabit = (habitId: string) => {
    const updated = toggleDailyHabit(habitId);
    setProgress(updated);
  };

  const handleSaveEndlessRecord = (score: number, wave: number) => {
    const updated = saveEndlessRecord(score, wave);
    setProgress(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF7E9] text-[#1E3124]">
      <Navbar activePage={activePage} onNavigate={handleNavigate} t={t} />

      <LanguageRibbon
        currentLanguage={language}
        t={t}
        onSelectLanguage={handleSelectLanguage}
        onOpenModal={() => setShowLanguageModal(true)}
      />

      <main className="flex-1">
        {(activePage === 'learn' || activePage === 'guide') && (
          <LearnPage
            focusSection={activePage === 'guide' ? 'guide' : 'top'}
            progress={progress}
            t={t}
            onUpdateSandboxScore={handleUpdateSandboxScore}
            onToggleHabit={handleToggleHabit}
            onStartGame={() => handleNavigate('game')}
            onOpenVolunteer={() => handleNavigate('volunteer')}
          />
        )}

        {activePage === 'game' && (
          <StoryGamePage
            progress={progress}
            t={t}
            onCompleteRun={handleCompleteRun}
            onSaveEndlessRecord={handleSaveEndlessRecord}
            onOpenVolunteer={() => handleNavigate('volunteer')}
            onOpenGuide={() => handleNavigate('guide')}
          />
        )}

        {activePage === 'volunteer' && (
          <VolunteerPage t={t} onOpenCharities={() => handleNavigate('charities')} />
        )}

        {activePage === 'charities' && (
          <CharitiesPage t={t} onOpenVolunteer={() => handleNavigate('volunteer')} />
        )}
      </main>

      <PixelGrassStrip />

      <footer className="bg-[#E2F1DB] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#2F4536]">
          <div className="flex items-center gap-3">
            <PixelEcoMotif type="sunflower" size={30} />
            <div>
              <span className="font-pixel text-base font-bold text-[#1E3124]">
                Bin There, Done That
              </span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>{t.footer.tagline}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-pixel font-semibold">
            <button
              type="button"
              onClick={() => handleNavigate('learn')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              {t.nav.learn}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('guide')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              {t.nav.guide}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('game')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              {t.nav.game}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('volunteer')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              {t.nav.volunteer}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('charities')}
              className="hover:text-[#1E3124] transition-colors cursor-pointer"
            >
              {t.nav.charities}
            </button>
            <button
              type="button"
              onClick={() => setShowLanguageModal(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#FAFDF8] hover:bg-[#FEF8CF] border-2 border-[#1E3124] text-xs font-bold text-[#1E3124] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#2E6744]" />
              <span>{t.languageName}</span>
            </button>
          </div>
        </div>
      </footer>

      <LanguageModal
        isOpen={showLanguageModal}
        isFirstVisit={isFirstVisit}
        currentLanguage={language}
        t={t}
        onSelectLanguage={handleSelectLanguage}
        onClose={() => setShowLanguageModal(false)}
      />
    </div>
  );
}
