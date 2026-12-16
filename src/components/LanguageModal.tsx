import { Globe, Check, X } from 'lucide-react';
import { LANGUAGE_OPTIONS, type LanguageCode, type TranslationBundle } from '../i18n';
import { RakaSprite, KikoSprite } from './Sprites';
import { PixelEcoMotif } from './EcoDecorations';
import { soundFx } from '../utils/sound';

interface LanguageModalProps {
  isOpen: boolean;
  isFirstVisit: boolean;
  currentLanguage: LanguageCode;
  t: TranslationBundle;
  onSelectLanguage: (code: LanguageCode) => void;
  onClose: () => void;
}

export function LanguageModal({
  isOpen,
  isFirstVisit,
  currentLanguage,
  t,
  onSelectLanguage,
  onClose,
}: LanguageModalProps) {
  if (!isOpen) return null;

  const featuredLanguages = LANGUAGE_OPTIONS.filter((opt) => opt.code !== 'en');
  const englishOption = LANGUAGE_OPTIONS.find((opt) => opt.code === 'en');

  const handlePick = (code: LanguageCode) => {
    soundFx.inspect(false);
    onSelectLanguage(code);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="language-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E3124]/65 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-2xl pixel-window bg-[#FAFDF8] overflow-hidden my-auto">
        {/* Top Pixel Bar */}
        <div className="bg-[#1E3124] text-[#FAFDF8] px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-pixel text-xs sm:text-sm font-bold">
            <Globe className="w-4 h-4 text-[#F4D35E]" />
            <span>Bin There, Done That · {t.modal.kicker}</span>
          </div>
          {!isFirstVisit && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close language selector"
              className="p-1 bg-[#2B4332] hover:bg-[#3A7D54] border border-[#4B6B54] text-[#FAFDF8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Lush Sunlit Meadow Banner */}
        <div className="bg-sunlit-meadow border-b-[3px] border-[#1E3124] px-5 sm:px-7 py-5 flex flex-col sm:flex-row items-center gap-5">
          <div className="shrink-0 flex items-end gap-2 px-4 py-3 bg-[#FAFDF8]/92 border-2 border-[#1E3124] shadow-[3px_3px_0_#1E3124]">
            <RakaSprite mood="happy" facing="right" size={56} />
            <KikoSprite mood="happy" size={32} />
          </div>

          <div className="text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 mb-1">
              <PixelEcoMotif type="sunflower" size={20} />
              <span className="font-pixel text-xs font-bold text-[#2E6744]">
                Bahasa Indonesia · Basa Jawa · Deutsch · Batak · Русский · Español · Français · Patwa
              </span>
            </div>
            <h2
              id="language-modal-title"
              className="font-pixel text-2xl sm:text-3xl font-bold text-[#1E3124] leading-tight"
            >
              {t.modal.title}
            </h2>
            <p className="text-xs sm:text-sm text-[#2F4536] mt-1 leading-relaxed">
              {t.modal.subtitle}
            </p>
          </div>
        </div>

        {/* Featured Languages Grid + English Option */}
        <div className="p-5 sm:p-6 bg-[#FAFDF8]">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {featuredLanguages.map((lang) => {
              const isSelected = !isFirstVisit && currentLanguage === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handlePick(lang.code)}
                  className={`group text-left p-3.5 border-[2.5px] border-[#1E3124] transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#FEF8CF] shadow-[4px_4px_0_#1E3124] -translate-y-0.5'
                      : 'bg-white hover:bg-[#E2F1DB] shadow-[3px_3px_0_#B7D4AC] hover:shadow-[4px_4px_0_#1E3124] hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-pixel text-xs font-bold text-[#2E6744]">
                      {lang.greeting}
                    </span>
                    {isSelected && (
                      <span className="p-0.5 bg-[#3A7D54] text-white border border-[#1E3124]">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>

                  <div className="mt-2">
                    <p className="font-pixel text-lg font-bold text-[#1E3124] leading-tight">
                      {lang.nativeName}
                    </p>
                    <p className="text-xs text-[#3A5241] mt-0.5">
                      {lang.englishName} · {lang.regionNote}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {englishOption && (
            <div className="mt-4 pt-4 border-t-2 border-[#D7E9CF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handlePick('en')}
                className={`inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-2 border-2 border-[#1E3124] font-pixel text-sm font-bold transition-colors cursor-pointer ${
                  !isFirstVisit && currentLanguage === 'en'
                    ? 'bg-[#FEF8CF] text-[#1E3124] shadow-[3px_3px_0_#1E3124]'
                    : 'bg-[#EEF7E9] hover:bg-[#E2F1DB] text-[#1E3124]'
                }`}
              >
                <span>English (International)</span>
                {!isFirstVisit && currentLanguage === 'en' && (
                  <Check className="w-3.5 h-3.5 text-[#3A7D54]" />
                )}
              </button>

              {!isFirstVisit && (
                <button
                  type="button"
                  onClick={onClose}
                  className="pixel-btn px-4 py-2 text-xs font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] cursor-pointer"
                >
                  {t.modal.continueBtn}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface LanguageRibbonProps {
  currentLanguage: LanguageCode;
  t: TranslationBundle;
  onSelectLanguage: (code: LanguageCode) => void;
  onOpenModal: () => void;
}

export function LanguageRibbon({
  currentLanguage,
  t,
  onSelectLanguage,
  onOpenModal,
}: LanguageRibbonProps) {
  return (
    <div className="bg-[#E2F1DB] border-b-2 border-[#1E3124]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex items-center gap-1.5 font-pixel text-xs font-bold text-[#1E3124] hover:text-[#2E6744] transition-colors cursor-pointer"
        >
          <Globe className="w-3.5 h-3.5 text-[#2E6744]" />
          <span>
            {t.changeLanguage}: {t.languageName}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Language switcher">
          {LANGUAGE_OPTIONS.map((lang) => {
            const active = currentLanguage === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  soundFx.step(false);
                  onSelectLanguage(lang.code);
                }}
                aria-pressed={active}
                className={`font-pixel px-2 py-0.5 text-[11px] font-bold border border-[#1E3124] transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#F3D158] text-[#1E3124] shadow-[1.5px_1.5px_0_#1E3124]'
                    : 'bg-[#FAFDF8] text-[#2F4536] hover:bg-[#FEF8CF]'
                }`}
              >
                {lang.nativeName}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
