import { memo, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import {
  AUTOMATION_CARDS,
  AUTOMATION_HEADLINE,
  HERO_IMAGE,
  HOW_IT_WORKS_STEPS,
  PROOF_PLACEHOLDERS,
  WHO_ITS_FOR,
} from '../data/tasmaniumData';
import { PageRoute, ServiceOffering } from '../types';

interface HomePageProps {
  services: ServiceOffering[];
  onNavigate: (route: PageRoute) => void;
  onContact: (topic?: string) => void;
}

export const HomePage = memo(function HomePage({ services, onNavigate, onContact }: HomePageProps) {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>(WHO_ITS_FOR[0].id);
  const activeBusiness =
    WHO_ITS_FOR.find((item) => item.id === selectedBusinessId) || WHO_ITS_FOR[0];

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-[1200px] mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-24">
        <div className="max-w-3xl">
          <h1
            className="font-display font-semibold tracking-tight text-white leading-[1.06]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.25rem)' }}
          >
            Command attention. Capture demand. Convert every enquiry.
          </h1>
          <p className="mt-6 text-base md:text-lg text-[#9A9AA0] leading-relaxed max-w-2xl">
            Tasmanium builds complete customer acquisition and retention systems—combining targeted
            Google and Meta advertising, modern websites, Google Business Profile optimisation, and
            automated WhatsApp engagement.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onContact()}
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-white text-[#050505] rounded-sm hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
            >
              <span>Contact us</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#9A9AA0] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore What We Do</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Monochrome Studio Hero Visual (LCP element) */}
        <div className="mt-14 border border-white/10 bg-[#0D0D0F] overflow-hidden">
          <div className="relative aspect-[16/9] w-full">
            <ResilientImage
              src={HERO_IMAGE.src}
              srcSet={HERO_IMAGE.srcSet}
              sizes={HERO_IMAGE.sizes}
              width={HERO_IMAGE.width}
              height={HERO_IMAGE.height}
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              alt="Minimalist monochrome studio representing Tasmanium growth systems"
              className="w-full h-full object-cover"
              fallbackTitle="Tasmanium"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#050505]/75 via-transparent to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Google Business Profile Highlight Strip */}
      <section className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm md:text-base text-[#E5E5E7]">
            <span className="font-medium text-white">Local Search Authority:</span> We also
            optimise your Google Business Profile for greater visibility across Google Search and
            Google Maps, putting your business in front of high-intent buyers first.
          </p>
          <button
            type="button"
            onClick={() => onContact('Google Business Profile Optimisation')}
            className="text-xs font-semibold text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Contact us →
          </button>
        </div>
      </section>

      {/* PART A: WHAT WE DO (ONLY these 6 services) */}
      <section id="what-we-do" className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-xl">
              <p className="text-sm text-[#8E8E93] mb-2">Core Capabilities</p>
              <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-white">
                What we do
              </h2>
              <p className="mt-3 text-sm text-[#9A9AA0] leading-relaxed">
                Six focused disciplines designed to attract qualified buyers, convert online
                attention into enquiries, and compound long-term business growth.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onContact()}
              className="px-5 py-2.5 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] self-start sm:self-auto"
            >
              Contact us
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <article
                key={service.id}
                className="border border-white/10 bg-[#0A0A0C] p-6 md:p-7 flex flex-col justify-between hover:border-white/25 transition-colors duration-150"
              >
                <div>
                  <p className="font-mono text-xs text-[#8E8E93]">{service.index}</p>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white leading-snug">
                    {service.name}
                  </h3>
                  <p className="mt-3 text-sm text-[#9A9AA0] leading-relaxed">{service.outcome}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => onContact(service.name)}
                    className="text-xs font-medium text-white hover:underline cursor-pointer"
                  >
                    Contact us →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PART B: AUTOMATION SECTION */}
      <section id="automation" className="border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-28 space-y-16">
          {/* 1. Headline */}
          <div className="max-w-2xl">
            <p className="text-sm text-[#8E8E93] mb-3">Automation</p>
            <h2 className="font-display text-2xl md:text-4xl font-semibold tracking-tight text-white leading-[1.12]">
              {AUTOMATION_HEADLINE}
            </h2>
            <p className="mt-4 text-sm md:text-base text-[#9A9AA0] leading-relaxed">
              Generating enquiries is only half the equation. Most growing businesses leak revenue
              through delayed responses, inconsistent follow-ups, and silent customer churn.
            </p>
          </div>

          {/* 2. Four outcome cards (problem line + result line each) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AUTOMATION_CARDS.map((card) => (
              <article
                key={card.id}
                className="border border-white/10 bg-[#0A0A0C] p-6 md:p-7 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm text-[#8E8E93]">{card.problem}</p>
                </div>
                <p className="pt-4 border-t border-white/10 text-sm text-[#E5E5E7] leading-relaxed">
                  {card.result}
                </p>
              </article>
            ))}
          </div>

          {/* 3. "Who it's for" row */}
          <div className="border border-white/10 bg-[#0A0A0C] p-6 md:p-8">
            <p className="text-xs text-[#8E8E93] mb-4">Who it&apos;s for</p>

            <div
              role="tablist"
              aria-label="Industries we serve"
              className="flex flex-wrap items-center gap-2 mb-6"
            >
              {WHO_ITS_FOR.map((item) => {
                const isSelected = item.id === activeBusiness.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedBusinessId(item.id)}
                    className={`px-4 py-2 text-xs font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                      isSelected
                        ? 'bg-white text-[#050505] border-white'
                        : 'bg-[#050505] text-[#C7C7CC] border-white/15 hover:border-white/40'
                    }`}
                  >
                    {item.business}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5 border-t border-white/10">
              {WHO_ITS_FOR.map((item) => {
                const isHighlighted = item.id === activeBusiness.id;
                return (
                  <div
                    key={item.id}
                    className={`text-sm ${isHighlighted ? 'text-white' : 'text-[#8E8E93]'}`}
                  >
                    <span className="font-medium text-white">{item.business}:</span> {item.useCase}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. "How it works" (3-step strip) */}
          <div>
            <p className="text-xs text-[#8E8E93] mb-4">How it works</p>
            <div className="grid grid-cols-1 md:grid-cols-3 border border-white/10 bg-[#0A0A0C] divide-y md:divide-y-0 md:divide-x divide-white/10">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div key={item.step} className="p-6">
                  <p className="font-mono text-xs text-[#8E8E93] mb-2">Step 0{item.step}</p>
                  <p className="text-sm text-white leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Proof block */}
          <div className="border border-white/10 bg-[#0A0A0C] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-white/10 flex flex-col justify-between gap-8">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {PROOF_PLACEHOLDERS.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono text-base font-medium text-white tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs text-[#8E8E93]">{metric.label}</p>
                  </div>
                ))}
              </div>

              <div className="pt-6 border-t border-white/10">
                <blockquote className="text-sm text-[#E5E5E7] leading-relaxed">
                  {PROOF_PLACEHOLDERS.testimonial.quote}
                </blockquote>
                <p className="mt-3 text-xs text-[#8E8E93]">
                  {PROOF_PLACEHOLDERS.testimonial.author} · {PROOF_PLACEHOLDERS.testimonial.business}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5 p-6 md:p-8 bg-[#070708] flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs text-[#8E8E93] mb-2">
                  The next best result could be yours!
                </p>
                <h3 className="font-display text-xl font-semibold text-white leading-snug">
                  {PROOF_PLACEHOLDERS.auditLine}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onContact('Free Business Audit')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
                >
                  <span>Contact us</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('cases')}
                  className="text-xs font-medium text-[#9A9AA0] hover:text-white transition-colors cursor-pointer"
                >
                  View Results →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
});
