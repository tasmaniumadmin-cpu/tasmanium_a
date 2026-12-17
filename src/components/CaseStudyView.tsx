import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CaseStudy } from '../types';
import { MonogramAvatar } from './MonogramAvatar';
import { ResilientImage } from './ResilientImage';

interface CaseStudyViewProps {
  study: CaseStudy;
  onBack: () => void;
  onContact: (topic?: string) => void;
}

export function CaseStudyView({ study, onBack, onContact }: CaseStudyViewProps) {
  return (
    <div className="space-y-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#8E8E93] hover:text-white transition-colors duration-150 cursor-pointer"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        <span>Back to Results</span>
      </button>

      {/* Header Dossier Card */}
      <section className="border border-white/10 bg-[#0A0A0C]">
        <div className="h-48 md:h-64 w-full border-b border-white/10 bg-[#0D0D0F] overflow-hidden relative">
          <ResilientImage
            src={study.coverImage}
            width={960}
            height={717}
            loading="lazy"
            decoding="async"
            alt={`${study.clientName} visual`}
            className="w-full h-full object-cover"
            fallbackTitle={study.clientName}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/25 to-transparent"
          />
        </div>

        <div className="px-6 pb-8 md:px-10 md:pb-10 -mt-10 relative">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-5">
              <MonogramAvatar initials={study.initials} size="lg" variant="brand" />
              <div className="pt-2">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#8E8E93]">
                  <span className="text-white">{study.sector}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.location}</span>
                  <span aria-hidden="true">·</span>
                  <span>{study.serviceUsed}</span>
                </div>
                <h1 className="mt-1.5 font-display text-2xl md:text-3xl font-semibold tracking-tight text-white">
                  {study.clientName}
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onContact(study.sector)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              <span>Contact us</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6">
            <p className="text-base md:text-xl text-[#E5E5E7] max-w-3xl leading-relaxed">
              {study.headline}
            </p>
            <p className="mt-2 font-mono text-xs text-[#8E8E93]">{study.timeframe}</p>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-white/10">
          {study.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`p-5 md:p-6 ${
                idx < 2 ? 'border-b sm:border-b-0' : ''
              } ${idx < 3 ? 'border-r border-white/10' : ''}`}
            >
              <p className="font-mono text-base md:text-lg font-medium text-white tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-[#8E8E93]">{metric.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Main Two-Column Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <section className="border border-white/10 bg-[#0A0A0C] p-6 md:p-8">
            <h2 className="font-display text-lg font-semibold text-white">Commercial Challenge</h2>
            <p className="mt-3 text-sm md:text-[15px] text-[#9A9AA0] leading-relaxed">
              {study.summary}
            </p>
            <p className="mt-3 text-sm md:text-[15px] text-[#C7C7CC] leading-relaxed">
              {study.challenge}
            </p>
          </section>

          <section className="border border-white/10 bg-[#0A0A0C] p-6 md:p-8">
            <h2 className="font-display text-lg font-semibold text-white">Execution &amp; Impact</h2>
            <ul className="mt-5 space-y-3 text-sm md:text-[15px] text-[#C7C7CC] leading-relaxed">
              {study.outcomes.map((item) => (
                <li key={item} className="flex items-baseline gap-3">
                  <span className="text-[#6E6E73]" aria-hidden="true">
                    —
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <section className="border border-white/10 bg-[#0A0A0C] p-6">
            <p className="text-xs text-[#8E8E93] mb-3">Client Perspective</p>
            <blockquote className="text-sm md:text-[15px] text-[#E5E5E7] leading-relaxed">
              {study.testimonial.quote}
            </blockquote>
            <div className="mt-5 pt-4 border-t border-white/10">
              <p className="text-sm font-medium text-white">{study.testimonial.author}</p>
              <p className="text-xs text-[#8E8E93] mt-0.5">{study.testimonial.role}</p>
            </div>
          </section>

          <section className="border border-white/10 bg-[#0A0A0C] p-6">
            <p className="text-xs text-[#8E8E93] mb-1.5">The next best result could be yours!</p>
            <h2 className="font-display text-base font-semibold text-white">
              Request Your Free Audit
            </h2>
            <p className="mt-2.5 text-sm text-[#9A9AA0] leading-relaxed">
              Free audit: we&apos;ll show you where you&apos;re losing customers.
            </p>
            <button
              type="button"
              onClick={() => onContact(study.sector)}
              className="mt-5 w-full py-2.5 px-4 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 cursor-pointer min-h-[40px]"
            >
              Contact us
            </button>
          </section>
        </div>
      </div>
    </div>
  );
}
