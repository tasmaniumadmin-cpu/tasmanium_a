import { FormEvent, useEffect, useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_WHATSAPP_NUMBER,
  CONTACT_WHATSAPP_URL,
  PROOF_PLACEHOLDERS,
} from '../data/tasmaniumData';

interface AuditPageProps {
  initialTopic?: string;
}

export function AuditPage({ initialTopic }: AuditPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [businessType, setBusinessType] = useState('Fitness & Wellness');
  const [topic, setTopic] = useState(initialTopic || 'Google Ads & Meta Ads Management');
  const [notes, setNotes] = useState('');
  const [botField, setBotField] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialTopic) {
      setTopic(initialTopic);
    }
  }, [initialTopic]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || phone.trim().length < 6 || !businessName.trim()) {
      setErrorMsg('Please provide your name, a valid WhatsApp or phone number, and your business name.');
      return;
    }

    const enquiryPayload = {
      name: name.trim(),
      phone: phone.trim(),
      businessName: businessName.trim(),
      businessType,
      topic: topic.trim(),
      notes: notes.trim(),
    };

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(enquiryPayload),
      });

      const contentType = response.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        const payload = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
        if (response.ok && payload.ok) {
          setSubmitted(true);
          return;
        }
        if (response.status !== 404 && response.status !== 405) {
          setErrorMsg(
            payload.error || 'Unable to save your enquiry right now. Please message us on WhatsApp.',
          );
          return;
        }
      }

      // Static hosting fallback (Netlify Forms)
      const formBody = new URLSearchParams({
        'form-name': 'audit-enquiry',
        'bot-field': botField,
        ...enquiryPayload,
      });

      const netlifyResponse = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formBody.toString(),
      });

      if (!netlifyResponse.ok) {
        setErrorMsg('Unable to save your enquiry right now. Please message us on WhatsApp.');
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg('Connection issue while saving your enquiry. Please call or message us on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const formattedMessage = [
    `Hello Tasmanium,`,
    `Name: ${name.trim()}`,
    `Phone / WhatsApp: ${phone.trim()}`,
    `Business: ${businessName.trim()} (${businessType})`,
    `Objective: ${topic.trim()}`,
    notes.trim() ? `Notes: ${notes.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const prefilledWhatsappHref = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formattedMessage,
  )}`;

  const prefilledEmailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Free Audit Request — ${businessName.trim() || 'New Business'}`,
  )}&body=${encodeURIComponent(formattedMessage)}`;

  return (
    <div className="max-w-[1200px] mx-auto px-6 pt-16 pb-24 md:pt-20">
      <div className="max-w-2xl pb-10 border-b border-white/10">
        <p className="text-sm text-[#8E8E93] mb-3">Contact us</p>
        <h1
          className="font-display font-semibold tracking-tight text-white leading-[1.08]"
          style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
        >
          {PROOF_PLACEHOLDERS.auditLine}
        </h1>
        <p className="mt-4 text-sm md:text-base text-[#9A9AA0] leading-relaxed">
          Submit your details below to register your request with our team, or reach out directly
          on WhatsApp, by phone, or by email.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Executive Consultation Form */}
        <div className="lg:col-span-7 border border-white/10 bg-[#0A0A0C] p-6 md:p-8">
          {submitted ? (
            <div className="py-4 space-y-5">
              <div>
                <p className="font-mono text-xs text-[#8E8E93]">Enquiry Recorded</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                  Thank you, {name}
                </h2>
                <p className="mt-3 text-sm text-[#C7C7CC] leading-relaxed">
                  Your details for <span className="text-white">{businessName}</span> have been
                  saved. Our team will reach out on{' '}
                  <span className="font-mono text-white">{phone}</span> shortly. If you prefer an
                  immediate reply, you can also send your summary directly below.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={prefilledWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 min-h-[44px]"
                >
                  <MessageCircle size={15} aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={prefilledEmailHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium border border-white/20 text-white hover:border-white transition-colors duration-150 min-h-[44px]"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>Email {CONTACT_EMAIL}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setPhone('');
                  setBusinessName('');
                  setNotes('');
                }}
                className="text-xs text-[#8E8E93] hover:text-white transition-colors cursor-pointer"
              >
                Submit another enquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <p className="hidden" aria-hidden="true">
                <label>
                  Leave blank:
                  <input
                    type="text"
                    name="bot-field"
                    tabIndex={-1}
                    autoComplete="off"
                    value={botField}
                    onChange={(e) => setBotField(e.target.value)}
                  />
                </label>
              </p>
              <h2 className="font-display text-lg font-semibold text-white">
                Request Your Growth Audit
              </h2>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3.5 border border-white/30 bg-[#050505] text-xs text-white"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-[#C7C7CC] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rajesh Sharma"
                    className="w-full bg-[#050505] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#55555A] focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-xs text-[#C7C7CC] mb-1.5">
                    WhatsApp / Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    maxLength={30}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98313 69608"
                    className="w-full bg-[#050505] border border-white/15 px-3.5 py-2.5 text-sm text-white font-mono placeholder:text-[#55555A] focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-biz" className="block text-xs text-[#C7C7CC] mb-1.5">
                    Business Name
                  </label>
                  <input
                    id="contact-biz"
                    type="text"
                    required
                    maxLength={160}
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Registered business name"
                    className="w-full bg-[#050505] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#55555A] focus:border-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-type" className="block text-xs text-[#C7C7CC] mb-1.5">
                    Industry Sector
                  </label>
                  <select
                    id="contact-type"
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full bg-[#050505] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-white focus:outline-none"
                  >
                    <option value="Fitness & Wellness">Gym &amp; Fitness</option>
                    <option value="Hospitality & Cafes">Cafe &amp; Hospitality</option>
                    <option value="Real Estate">Real Estate Advisory</option>
                    <option value="Jewellery & Bridal">Jewellery &amp; Saree Showroom</option>
                    <option value="Other Growth Business">Other Business</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="block text-xs text-[#C7C7CC] mb-1.5">
                  Primary Objective
                </label>
                <input
                  id="contact-topic"
                  type="text"
                  maxLength={160}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full bg-[#050505] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:border-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="contact-notes" className="block text-xs text-[#C7C7CC] mb-1.5">
                  Business Context &amp; City (Optional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  maxLength={1000}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your city, current website, or primary growth target..."
                  className="w-full bg-[#050505] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-[#55555A] focus:border-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] disabled:opacity-60 transition-colors duration-150 cursor-pointer min-h-[44px]"
              >
                {submitting ? 'Saving...' : 'Contact us'}
              </button>
            </form>
          )}
        </div>

        {/* Right: Direct WhatsApp, Phone & Email */}
        <div className="lg:col-span-5 space-y-6">
          <section className="border border-white/10 bg-[#0A0A0C] p-6">
            <h2 className="font-display text-base font-semibold text-white">
              Direct Priority Line
            </h2>
            <p className="mt-2 text-xs text-[#9A9AA0] leading-relaxed">
              Prefer an immediate conversation? Message us on WhatsApp, call us, or write directly
              to our desk.
            </p>

            <div className="mt-5 space-y-3">
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold bg-white text-[#050505] hover:bg-[#E5E5E7] transition-colors duration-150 min-h-[44px]"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={CONTACT_PHONE_HREF}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium border border-white/20 text-white hover:border-white transition-colors duration-150 min-h-[44px]"
              >
                <Phone size={15} aria-hidden="true" />
                <span>Call {CONTACT_PHONE_DISPLAY}</span>
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-medium border border-white/15 text-[#C7C7CC] hover:text-white hover:border-white/40 transition-colors duration-150 min-h-[44px]"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{CONTACT_EMAIL}</span>
              </a>
            </div>
          </section>

          <section className="border border-white/10 bg-[#0A0A0C] p-6">
            <h2 className="font-display text-base font-semibold text-white">
              Commercial Scope &amp; Plans
            </h2>
            <p className="mt-2 text-xs text-[#9A9AA0] leading-relaxed">
              Every engagement is tailored to your market, customer volume, and growth goals.
              Contact us to receive a clear recommendation following your free audit.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
