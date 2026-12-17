import { memo } from 'react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_WHATSAPP_URL,
} from '../data/tasmaniumData';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

const FOOTER_LINKS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'services', label: 'What We Do' },
  { route: 'cases', label: 'Results' },
  { route: 'clients', label: 'Clients' },
  { route: 'contact', label: 'Contact us' },
];

export const Footer = memo(function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/10 bg-[#050505] text-[#A1A1A6]">
      <div className="max-w-[1200px] mx-auto px-6 py-14">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-white/10">
          <div className="max-w-xs">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-lg font-semibold tracking-tight text-white inline-block"
            >
              Tasmanium
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1A6]">
              Performance advertising, conversion websites, Google Business Profile optimisation,
              and WhatsApp automation built for measurable revenue growth.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div>
              <p className="text-xs font-medium text-white mb-3">Navigation</p>
              <ul className="space-y-2.5 text-sm">
                {FOOTER_LINKS.map((item) => (
                  <li key={item.route}>
                    <a
                      href={`#${item.route}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route);
                      }}
                      className="text-[#A1A1A6] hover:text-white transition-colors duration-150"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-white mb-3">Capabilities</p>
              <ul className="space-y-2.5 text-sm text-[#A1A1A6]">
                <li>Google Ads &amp; Meta Ads</li>
                <li>Lead Generation</li>
                <li>Websites &amp; Landing Pages</li>
                <li>SEO &amp; Google Business Profile</li>
                <li>Business Automation</li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-medium text-white mb-3">Direct Desk</p>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href={CONTACT_WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:underline"
                  >
                    WhatsApp — Contact us
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_PHONE_HREF}
                    className="text-[#A1A1A6] hover:text-white transition-colors duration-150 font-mono"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[#A1A1A6] hover:text-white transition-colors duration-150"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="text-[#A1A1A6]">India</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#A1A1A6]">
          <p>© 2026 Tasmanium. All rights reserved.</p>
          <p>Paid Advertising · Websites · Google Business Visibility · Automation</p>
        </div>
      </div>
    </footer>
  );
});
