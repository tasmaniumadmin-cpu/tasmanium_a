import { memo, useState } from 'react';
import { Mail, MessageCircle, Phone, X } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_WHATSAPP_URL,
} from '../data/tasmaniumData';

interface FloatingContactProps {
  onOpenContactPage: () => void;
}

export const FloatingContact = memo(function FloatingContact({
  onOpenContactPage,
}: FloatingContactProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Direct contact options"
          className="w-72 border border-white/20 bg-[#0A0A0C] p-5 shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
            <p className="font-display text-sm font-semibold text-white">Contact us</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close contact options"
              className="w-8 h-8 inline-flex items-center justify-center text-[#8E8E93] hover:text-white cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>

          <p className="mt-3 text-xs text-[#9A9AA0] leading-relaxed">
            Connect directly with our growth team on WhatsApp, phone, or email to claim your free
            audit.
          </p>

          <div className="mt-4 space-y-2.5">
            <a
              href={CONTACT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 min-h-[40px]"
            >
              <MessageCircle size={15} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>

            <a
              href={CONTACT_PHONE_HREF}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-white/20 text-white hover:border-white transition-colors duration-150 min-h-[40px]"
            >
              <Phone size={14} aria-hidden="true" />
              <span>Call {CONTACT_PHONE_DISPLAY}</span>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-medium border border-white/15 text-[#C7C7CC] hover:text-white hover:border-white/40 transition-colors duration-150 min-h-[40px]"
            >
              <Mail size={14} aria-hidden="true" />
              <span>{CONTACT_EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenContactPage();
              }}
              className="w-full py-2 text-xs text-[#9A9AA0] hover:text-white transition-colors cursor-pointer"
            >
              Request free audit online →
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Contact us on WhatsApp, Phone, or Email"
        className="inline-flex items-center gap-2.5 px-5 py-3 text-xs font-semibold bg-white text-[#050505] border border-white hover:bg-[#E5E5E7] transition-colors duration-150 shadow-xl whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
      >
        <MessageCircle size={16} aria-hidden="true" />
        <span>Contact us</span>
      </button>
    </div>
  );
});
