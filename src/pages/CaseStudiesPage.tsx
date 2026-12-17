import { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import { CaseStudyView } from '../components/CaseStudyView';
import { MonogramAvatar } from '../components/MonogramAvatar';
import { CASE_STUDIES } from '../data/portfolioData';
import { BusinessCategory, CaseStudy } from '../types';

interface CaseStudiesPageProps {
  caseStudies?: CaseStudy[];
  selectedCaseId: string | null;
  onSelectCase: (caseId: string | null) => void;
  onContact: (topic?: string) => void;
}

const SECTORS: BusinessCategory[] = [
  'All',
  'Gyms',
  'Cafes',
  'Real Estate',
  'Jewellers & Saree Shops',
];

export function CaseStudiesPage({
  caseStudies = CASE_STUDIES,
  selectedCaseId,
  onSelectCase,
  onContact,
}: CaseStudiesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSector, setActiveSector] = useState<BusinessCategory>('All');

  const selectedStudy = selectedCaseId
    ? caseStudies.find((c) => c.id === selectedCaseId) || null
    : null;

  if (selectedStudy) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 pt-12 pb-24">
        <CaseStudyView
          study={selectedStudy}
          onBack={() => onSelectCase(null)}
          onContact={onContact}
        />
      </div>
    );
  }

  const filteredStudies = caseStudies.filter((study) => {
    const matchesSector = activeSector === 'All' || study.sector === activeSector;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      study.clientName.toLowerCase().includes(q) ||
      study.headline.toLowerCase().includes(q) ||
      study.sector.toLowerCase().includes(q);
    return matchesSector && matchesQuery;
  });

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-24 md:pt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm text-[#8E8E93] mb-3">Client Outcomes</p>
          <h1
            className="font-display font-semibold tracking-tight text-white leading-[1.08]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Results
          </h1>
          <p className="mt-3 text-sm md:text-base text-[#9A9AA0] leading-relaxed">
            Built around measurable commercial impact: enquiries answered, bookings confirmed, and
            customers retained. The next best result could be yours!
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search
            size={15}
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E8E93]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by sector or outcome..."
            aria-label="Search results"
            className="w-full bg-[#0A0A0C] border border-white/15 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#8E8E93] focus:border-white focus:outline-none"
          />
        </div>
      </div>

      {/* Sector Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter results by sector"
        className="mt-8 flex flex-wrap items-center gap-1 p-1 border border-white/10 bg-[#0A0A0C] w-fit"
      >
        {SECTORS.map((sector) => {
          const isSelected = activeSector === sector;
          return (
            <button
              key={sector}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveSector(sector)}
              className={`px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[36px] ${
                isSelected ? 'bg-white text-[#050505]' : 'text-[#8E8E93] hover:text-white'
              }`}
            >
              {sector}
            </button>
          );
        })}
      </div>

      {filteredStudies.length === 0 ? (
        <div className="mt-12 border border-white/10 bg-[#0A0A0C] p-12 text-center">
          <p className="text-base font-medium text-white">No case examples match your filter.</p>
          <button
            type="button"
            onClick={() => {
              setActiveSector('All');
              setSearchQuery('');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium border border-white/20 text-white hover:bg-white hover:text-[#050505] cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredStudies.map((study) => (
            <article
              key={study.id}
              className="border border-white/10 bg-[#0A0A0C] p-6 md:p-7 flex flex-col justify-between hover:border-white/25 transition-colors duration-150"
            >
              <div>
                <div className="flex items-center gap-4">
                  <MonogramAvatar initials={study.initials} size="md" variant="brand" />
                  <div>
                    <p className="font-mono text-xs text-[#8E8E93]">{study.sector}</p>
                    <h2 className="font-display text-lg font-semibold text-white mt-0.5">
                      {study.clientName}
                    </h2>
                    <p className="text-xs text-[#8E8E93] mt-0.5">{study.location}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm text-[#C7C7CC] leading-relaxed">{study.headline}</p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-5 font-mono text-xs tabular-nums">
                  <div>
                    <span className="text-white font-medium block">{study.primaryMetric}</span>
                    <span className="text-[#8E8E93]">Primary Outcome</span>
                  </div>
                  <div>
                    <span className="text-white font-medium block">{study.secondaryMetric}</span>
                    <span className="text-[#8E8E93]">Follow-Up</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectCase(study.id)}
                  className="px-4 py-2 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
                >
                  Inspect Case
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Next Result Callout */}
      <div className="mt-12 border border-white/10 bg-[#0A0A0C] p-7 md:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <p className="text-xs text-[#8E8E93] mb-1.5">Partner With Tasmanium</p>
          <h2 className="font-display text-xl md:text-2xl font-semibold text-white">
            The next best result could be yours!
          </h2>
          <p className="mt-2 text-sm text-[#9A9AA0]">
            Free audit: we&apos;ll show you where you&apos;re losing customers.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onContact('Growth Audit')}
          className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] self-start sm:self-auto"
        >
          <span>Contact us</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
