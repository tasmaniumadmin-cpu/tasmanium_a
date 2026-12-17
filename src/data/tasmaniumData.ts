import hero640 from '../assets/images/hero-640.webp';
import hero1152 from '../assets/images/hero-1152.webp';
import {
  AutomationOutcomeCard,
  ServiceOffering,
  WhoItsForItem,
} from '../types';

export {
  CASE_STUDIES,
  CLIENT_ROSTER,
  COVER_ARCHITECTURE,
  VISUAL_KESTREL,
  VISUAL_MERIDIAN,
  VISUAL_VERVE,
} from './portfolioData';

export const COVER_STUDIO = hero1152;
export const HERO_IMAGE = {
  src: hero1152,
  srcSet: `${hero640} 640w, ${hero1152} 1152w`,
  sizes: '(max-width: 1200px) calc(100vw - 48px), 1152px',
  width: 1152,
  height: 643,
};

export const CONTACT_EMAIL = 'admin@tasmanium.com';
export const CONTACT_WHATSAPP_NUMBER = '919831369608';
export const CONTACT_PHONE_DISPLAY = '+91 98313 69608';
export const CONTACT_PHONE_HREF = 'tel:+919831369608';
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hello Tasmanium, I would like to discuss a growth strategy and audit for my business.',
)}`;

export const SERVICES: ServiceOffering[] = [
  {
    id: 'google-meta-ads',
    index: '01',
    name: 'Google Ads & Meta Ads Management',
    outcome:
      'Capture ready-to-buy customers through precision-targeted campaigns that drive consistent calls, messages, and showroom visits.',
  },
  {
    id: 'lead-generation',
    index: '02',
    name: 'Lead Generation & Performance Marketing',
    outcome:
      'Build a dependable stream of qualified, high-intent customer enquiries delivered straight to your sales desk every week.',
  },
  {
    id: 'website-design-dev',
    index: '03',
    name: 'Website Design & Development',
    outcome:
      'Establish immediate credibility with a fast, modern website engineered to turn first-time visitors into paying clients.',
  },
  {
    id: 'seo-solutions',
    index: '04',
    name: 'Search Engine Optimisation (SEO)',
    outcome:
      'Strengthen your long-term search authority and optimise your Google Business Profile for greater visibility where local buyers search first.',
  },
  {
    id: 'landing-page-cro',
    index: '05',
    name: 'Landing Page Design & Optimisation',
    outcome:
      'Maximise the return on every ad click with focused campaign pages structured to convert traffic into direct bookings and enquiries.',
  },
  {
    id: 'business-automation',
    index: '06',
    name: 'Business Automation & Digital Solutions',
    outcome:
      'Eliminate missed revenue with instant WhatsApp responses, structured follow-ups, and automated customer retention.',
  },
];

export const AUTOMATION_HEADLINE =
  'We help local businesses stop losing customers they already have.';

export const AUTOMATION_CARDS: AutomationOutcomeCard[] = [
  {
    id: 'never-miss',
    title: 'Never Miss an Enquiry',
    problem: 'Prospects message after business hours and receive no reply until the following day.',
    result:
      'Every enquiry receives an immediate response and structured follow-ups until they book or buy.',
  },
  {
    id: 'bring-back',
    title: 'Bring Customers Back',
    problem: 'Past buyers and lapsed members rarely hear from your business once a transaction ends.',
    result:
      'Renewal reminders, birthday and anniversary offers, and win-back messages go out automatically.',
  },
  {
    id: 'more-reviews',
    title: 'Get More Reviews',
    problem: 'Satisfied clients leave without sharing their experience publicly.',
    result:
      'A timely review invitation goes out after every visit or purchase, building verified trust and stronger Google Maps rankings.',
  },
  {
    id: 'know-numbers',
    title: 'Know Your Numbers',
    problem: 'Without clear visibility, it is impossible to measure which enquiries became sales.',
    result:
      'Receive a clear weekly summary directly on your phone: enquiries, bookings, and revenue recovered.',
  },
];

export const WHO_ITS_FOR: WhoItsForItem[] = [
  {
    id: 'gyms',
    business: 'Gyms',
    useCase: 'Membership renewals, trial follow-ups, and lapsed member reactivation.',
  },
  {
    id: 'cafes',
    business: 'Cafes',
    useCase: 'Repeat weekday visits, slow-hour promotions, and customer loyalty offers.',
  },
  {
    id: 'real-estate',
    business: 'Real estate',
    useCase: 'Immediate buyer lead follow-up, qualification, and scheduled site-visit reminders.',
  },
  {
    id: 'jewellers-sarees',
    business: 'Jewellers & saree shops',
    useCase: 'Festive occasion campaigns, new collection previews, and scheme reminders.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '1',
    text: 'We configure everything directly on your WhatsApp—no new software for your team to learn.',
  },
  {
    step: '2',
    text: 'It operates reliably in the background: instant replies, reminders, and timely follow-ups.',
  },
  {
    step: '3',
    text: 'You receive a clear weekly performance summary straight to your phone.',
  },
];

export const PROOF_PLACEHOLDERS = {
  metrics: [
    { value: '[X renewals recovered]', label: 'Past members & clients reactivated' },
    { value: '[Y enquiries followed up]', label: 'Leads answered & nurtured promptly' },
    { value: '[Z new Google reviews]', label: 'Verified reviews earned post-visit' },
  ],
  testimonial: {
    quote:
      '"[Owner testimonial detailing recovered renewals, faster enquiry response, and measurable revenue impact.]"',
    author: '[Business Owner Name]',
    business: '[Company Name, City]',
  },
  auditLine: "Free audit: we'll show you where you're losing customers.",
};
