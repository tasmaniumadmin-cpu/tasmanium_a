import { ArrowUpRight } from 'lucide-react';
import { MonogramAvatar } from '../components/MonogramAvatar';
import { ResilientImage } from '../components/ResilientImage';
import { CLIENT_ROSTER, COVER_ARCHITECTURE } from '../data/portfolioData';
import { WHO_ITS_FOR } from '../data/tasmaniumData';
import { ClientRosterItem } from '../types';

interface ClientsPageProps {
  clients?: ClientRosterItem[];
  onOpenCase: (caseId: string) => void;
  onContact: (topic?: string) => void;
}

export function ClientsPage({ clients = CLIENT_ROSTER, onOpenCase, onContact }: ClientsPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-24 md:pt-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <p className="text-sm text-[#8E8E93] mb-3">Client Partnerships</p>
            <h1
              className="font-display font-semibold tracking-tight text-white leading-[1.08]"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
            >
              Built for leadership teams measured on real revenue.
            </h1>
            <p className="mt-5 text-sm md:text-base text-[#9A9AA0] leading-relaxed max-w-2xl">
              Your team stays focused on delivering excellence in person. Tasmanium drives new
              demand through targeted advertising, strengthens your Google Business Profile for
              greater visibility, and protects every enquiry directly on WhatsApp.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-[#E5E5E7]">
              Free audit: we&apos;ll show you where you&apos;re losing customers.
            </p>
            <button
              type="button"
              onClick={() => onContact('Free Business Audit')}
              className="px-5 py-2.5 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
            >
              Contact us
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 border border-white/10 bg-[#0D0D0F] overflow-hidden min-h-[260px]">
          <ResilientImage
            src={COVER_ARCHITECTURE}
            width={960}
            height={536}
            loading="lazy"
            decoding="async"
            alt="Tasmanium workspace"
            className="w-full h-full object-cover"
            fallbackTitle="Tasmanium"
          />
        </div>
      </div>

      {/* Sectors & Use Cases */}
      <section className="pt-16">
        <div className="mb-8">
          <p className="text-sm text-[#8E8E93] mb-2">Focused Execution</p>
          <h2 className="font-display text-2xl font-semibold text-white">
            Tailored to how your business wins customers
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WHO_ITS_FOR.map((item) => (
            <div key={item.id} className="border border-white/10 bg-[#0A0A0C] p-6">
              <h3 className="font-display text-lg font-semibold text-white">{item.business}</h3>
              <p className="mt-2 text-sm text-[#9A9AA0]">{item.useCase}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Client Placeholder Roster */}
      <section className="pt-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-sm text-[#8E8E93] mb-2">Active Portfolio</p>
            <h2 className="font-display text-2xl font-semibold text-white">
              Client Deployments
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onContact()}
            className="px-4 py-2.5 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
          >
            Contact us
          </button>
        </div>

        <div className="border border-white/10 bg-[#0A0A0C] divide-y divide-white/10">
          {clients.map((client) => (
            <div
              key={client.id}
              className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <MonogramAvatar initials={client.initials} size="sm" variant="brand" />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <h3 className="font-display text-base font-medium text-white">
                      {client.name}
                    </h3>
                    <span className="text-xs text-[#8E8E93]">· {client.location}</span>
                  </div>
                  <p className="mt-1 text-xs text-[#9A9AA0]">{client.serviceFocus}</p>
                </div>
              </div>

              <div className="flex items-center justify-between md:justify-end gap-6 shrink-0">
                <span className="font-mono text-xs text-[#C7C7CC] tabular-nums">
                  {client.placeholderOutcome}
                </span>
                {client.linkedCaseId && (
                  <button
                    type="button"
                    onClick={() => onOpenCase(client.linkedCaseId!)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:underline whitespace-nowrap cursor-pointer"
                  >
                    <span>Inspect Case</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
