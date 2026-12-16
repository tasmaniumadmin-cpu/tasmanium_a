import { ArrowRight } from 'lucide-react';
import { ServiceOffering } from '../types';

interface ServicesPageProps {
  services: ServiceOffering[];
  onContact: (serviceName?: string) => void;
}

export function ServicesPage({ services, onContact }: ServicesPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-24 md:pt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
        <div className="max-w-2xl">
          <p className="text-sm text-[#8E8E93] mb-3">Core Capabilities</p>
          <h1
            className="font-display font-semibold tracking-tight text-white leading-[1.08]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            What we do
          </h1>
          <p className="mt-4 text-sm md:text-base text-[#9A9AA0] leading-relaxed">
            Six focused services built to capture active demand, convert website traffic into
            qualified enquiries, and retain existing customers. We also optimise your Google Business
            Profile for greater visibility across Google Search and Maps.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onContact()}
          className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[42px] self-start md:self-auto"
        >
          <span>Contact us</span>
          <ArrowRight size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <article
            key={service.id}
            className="border border-white/10 bg-[#0A0A0C] p-6 md:p-7 flex flex-col justify-between hover:border-white/25 transition-colors duration-150"
          >
            <div>
              <p className="font-mono text-xs text-[#8E8E93]">{service.index}</p>
              <h2 className="mt-3 font-display text-xl font-semibold text-white leading-snug">
                {service.name}
              </h2>
              <p className="mt-3 text-sm text-[#9A9AA0] leading-relaxed">{service.outcome}</p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
              <span className="text-xs text-[#8E8E93]">Custom scope</span>
              <button
                type="button"
                onClick={() => onContact(service.name)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Contact us</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
