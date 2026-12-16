import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  HeartHandshake,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  ECO_CHARITIES,
  type CharityCause,
  type CharityScope,
} from '../data/charityData';
import type { TranslationBundle } from '../i18n';
import {
  LeafSprigAccent,
  PixelCloud,
  PixelEcoMotif,
  PixelGrassStrip,
  PixelSun,
  type EcoMotifType,
} from './EcoDecorations';

const SCOPE_OPTIONS: ('All' | CharityScope)[] = ['All', 'Indonesia', 'Global & Indonesia'];

const CAUSE_OPTIONS: ('All Causes' | CharityCause)[] = [
  'All Causes',
  'Rivers & Oceans',
  'Waste & Recycling',
  'Wildlife & Forests',
  'Reforestation & Mangroves',
  'Climate & Advocacy',
];

const TIP_MOTIFS: EcoMotifType[] = ['sunflower', 'sprout', 'tree'];

const CAUSE_MOTIF: Record<CharityCause, EcoMotifType> = {
  'Rivers & Oceans': 'river',
  'Waste & Recycling': 'sprout',
  'Wildlife & Forests': 'tree',
  'Reforestation & Mangroves': 'tree',
  'Climate & Advocacy': 'sunflower',
};

interface CharitiesPageProps {
  t: TranslationBundle;
  onOpenVolunteer: () => void;
}

export function CharitiesPage({ t, onOpenVolunteer }: CharitiesPageProps) {
  const [selectedScope, setSelectedScope] = useState<'All' | CharityScope>('All');
  const [selectedCause, setSelectedCause] = useState<'All Causes' | CharityCause>('All Causes');
  const [searchQuery, setSearchQuery] = useState('');

  const c = t.charities;

  const filteredCharities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ECO_CHARITIES.filter((charity) => {
      const loc = c.items[charity.id];
      const locationText = loc?.locationDetail ?? charity.locationDetail;
      const summaryText = loc?.summary ?? charity.summary;
      const causeText = c.causes[charity.cause] ?? charity.cause;
      const scopeMatch = selectedScope === 'All' || charity.scope === selectedScope;
      const causeMatch = selectedCause === 'All Causes' || charity.cause === selectedCause;
      const queryMatch =
        !q ||
        charity.name.toLowerCase().includes(q) ||
        locationText.toLowerCase().includes(q) ||
        charity.locationDetail.toLowerCase().includes(q) ||
        summaryText.toLowerCase().includes(q) ||
        causeText.toLowerCase().includes(q) ||
        charity.cause.toLowerCase().includes(q);
      return scopeMatch && causeMatch && queryMatch;
    });
  }, [selectedScope, selectedCause, searchQuery, c]);

  const handleResetFilters = () => {
    setSelectedScope('All');
    setSelectedCause('All Causes');
    setSearchQuery('');
  };

  return (
    <div>
      {/* Sunlit Pixel Meadow Header — cohesive with VolunteerPage */}
      <section className="relative bg-sunlit-meadow py-12 sm:py-16 overflow-hidden">
        <PixelCloud size={80} className="hidden md:block absolute top-6 right-28 opacity-80" />
        <PixelSun size={60} className="hidden sm:block absolute top-5 right-8 opacity-90" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl eco-card p-6 sm:p-8 bg-[#FAFDF8]/95">
            <div className="flex items-center gap-3 mb-2">
              <p className="font-pixel text-sm font-bold text-[#2E6744]">{c.kicker}</p>
              <LeafSprigAccent className="w-16 h-6 hidden sm:block" />
            </div>
            <h1 className="font-pixel text-3xl sm:text-5xl font-bold tracking-tight text-[#1E3124] leading-[1.1] mb-4">
              {c.title}
            </h1>
            <p className="text-sm sm:text-base text-[#2F4536] leading-relaxed mb-5">{c.subtitle}</p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenVolunteer}
                className="pixel-btn inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#1E3124] bg-[#F4D35E] hover:bg-[#E8C13E] whitespace-nowrap cursor-pointer"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>{c.volunteerBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <span className="inline-flex items-center gap-1.5 text-xs font-pixel font-bold text-[#2E6744]">
                <ShieldCheck className="w-4 h-4" />
                <span>{c.directLinksBadge}</span>
              </span>
            </div>
          </div>

          {/* 3-Column Smart Giving Strip */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.tips.map((tip, idx) => (
              <div key={idx} className="eco-card p-5 flex items-start gap-4 bg-[#FAFDF8]">
                <div className="p-2.5 bg-[#FEF8CF] border-2 border-[#1E3124] shrink-0">
                  <PixelEcoMotif type={TIP_MOTIFS[idx % TIP_MOTIFS.length]} size={32} />
                </div>
                <div>
                  <p className="font-pixel tabular-nums text-xs font-bold text-[#9A3412] mb-1">
                    0{idx + 1}. {c.smartGivingLabel}
                  </p>
                  <h2 className="font-pixel text-base font-bold text-[#1E3124] mb-1">
                    {tip.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#3A5241] leading-relaxed">{tip.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PixelGrassStrip />

      {/* Search, Filters & Charity Directory */}
      <section className="bg-meadow-pattern pt-10 pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="eco-card p-5 sm:p-6 mb-8 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-[#3A5241] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={c.searchPlaceholder}
                  aria-label={c.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border-2 border-[#1E3124] text-[#1E3124] placeholder:text-[#5B7262]"
                />
              </div>

              <div className="flex items-center gap-4 text-sm text-[#2F4536]">
                <span className="font-pixel tabular-nums font-bold">
                  {c.showingCount(filteredCharities.length, ECO_CHARITIES.length)}
                </span>
                {(selectedScope !== 'All' ||
                  selectedCause !== 'All Causes' ||
                  searchQuery.trim() !== '') && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1.5 font-pixel text-sm font-bold text-[#2E6744] hover:text-[#1E3124] whitespace-nowrap cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{c.resetBtn}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Scope Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span className="font-pixel text-xs font-bold text-[#1E3124] sm:w-24 shrink-0">
                {c.scopeLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {SCOPE_OPTIONS.map((scope) => {
                  const active = selectedScope === scope;
                  return (
                    <button
                      key={scope}
                      type="button"
                      onClick={() => setSelectedScope(scope)}
                      className={`font-pixel px-3 py-1.5 text-xs font-bold border-2 border-[#1E3124] transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#3A7D54] text-white shadow-[2px_2px_0_#1E3124]'
                          : 'bg-[#E2F1DB] text-[#1E3124] hover:bg-[#CFE6C5]'
                      }`}
                    >
                      {scope === 'All' ? c.allScopes : c.scopes[scope]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cause Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
              <span className="font-pixel text-xs font-bold text-[#1E3124] sm:w-24 shrink-0">
                {c.causeLabel}
              </span>
              <div className="flex flex-wrap gap-2">
                {CAUSE_OPTIONS.map((cause) => {
                  const active = selectedCause === cause;
                  return (
                    <button
                      key={cause}
                      type="button"
                      onClick={() => setSelectedCause(cause)}
                      className={`font-pixel px-3 py-1.5 text-xs font-bold border-2 border-[#1E3124] transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#F3D158] text-[#1E3124] shadow-[2px_2px_0_#1E3124]'
                          : 'bg-[#FEF8CF] text-[#2F4536] hover:bg-[#F7E594]'
                      }`}
                    >
                      {cause === 'All Causes' ? c.allCauses : c.causes[cause]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {filteredCharities.length === 0 ? (
            <div className="eco-card p-12 text-center">
              <p className="font-pixel text-xl font-bold text-[#1E3124] mb-2">{c.noMatchTitle}</p>
              <p className="text-sm text-[#3A5241] mb-6">{c.noMatchBody}</p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="pixel-btn px-5 py-2.5 text-sm font-bold text-white bg-[#3A7D54] hover:bg-[#2E6744] cursor-pointer"
              >
                {c.showAllBtn}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCharities.map((charity, idx) => {
                const loc = c.items[charity.id];
                const locationDetail = loc?.locationDetail ?? charity.locationDetail;
                const summary = loc?.summary ?? charity.summary;
                const donationImpact = loc?.donationImpact ?? charity.donationImpact;
                const givingOptions = loc?.givingOptions ?? charity.givingOptions;
                const localizedCause = c.causes[charity.cause] ?? charity.cause;

                return (
                  <article
                    key={charity.id}
                    className="eco-card overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      {/* Colored Top Ribbon */}
                      <div
                        className={`px-5 py-2.5 border-b-2 border-[#1E3124] flex items-center justify-between gap-2 ${
                          idx % 2 === 0 ? 'bg-[#FEF8CF]' : 'bg-[#E2F1DB]'
                        }`}
                      >
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#1E3124] font-pixel font-bold">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-[#2E6744]" />
                            {locationDetail}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{localizedCause}</span>
                        </div>
                        <PixelEcoMotif type={CAUSE_MOTIF[charity.cause]} size={24} />
                      </div>

                      <div className="p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <h2 className="font-pixel text-xl sm:text-2xl font-bold text-[#1E3124]">
                            {charity.name}
                          </h2>
                        </div>

                        <p className="text-sm text-[#2F4536] leading-relaxed mb-5">{summary}</p>

                        <div className="p-4 bg-[#FAFDF8] border-2 border-[#C9DFC1]">
                          <p className="font-pixel text-xs font-bold text-[#2E6744] mb-2">
                            {c.supportsHeading}
                          </p>
                          <ul className="space-y-1.5 text-sm text-[#2F4536]">
                            {donationImpact.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <span className="text-[#D96B43] font-bold" aria-hidden="true">
                                  ♥
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                          <p className="mt-3 pt-2.5 border-t border-[#D7E9CF] font-pixel text-xs font-semibold text-[#4A6151]">
                            {c.givingOptionsPrefix} {givingOptions}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 py-4 bg-[#F4FAF0] border-t-2 border-[#1E3124] flex items-center justify-between gap-4">
                      <span className="font-pixel text-xs font-semibold text-[#3A5241] truncate">
                        {charity.websiteLabel}
                      </span>
                      <a
                        href={charity.donateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pixel-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#D96B43] hover:bg-[#B44B27] whitespace-nowrap shrink-0"
                      >
                        <span>{c.donateBtn}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
