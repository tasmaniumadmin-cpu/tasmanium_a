import {
  AutomationOutcomeCard,
  CaseStudy,
  ClientRosterItem,
  ServiceOffering,
  WhoItsForItem,
} from '../types';

export const COVER_STUDIO = '/src/assets/images/hero_click_studio_1796501759433.jpg';
export const COVER_ARCHITECTURE = '/src/assets/images/about_architecture_1796501760365.jpg';
export const VISUAL_MERIDIAN = '/src/assets/images/case_meridian_web_1796501760645.jpg';
export const VISUAL_KESTREL = '/src/assets/images/case_kestrel_search_1796501761499.jpg';
export const VISUAL_VERVE = '/src/assets/images/case_verve_ads_1796501762658.jpg';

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

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'gym-case',
    clientName: '[Fitness Club / Gym Name]',
    location: '[City, India]',
    initials: 'GY',
    sector: 'Gyms',
    serviceUsed: 'Google & Meta Ads + WhatsApp Follow-Up + Google Business Profile',
    headline:
      '[X renewals recovered] and [Y enquiries followed up] through disciplined ad targeting and instant response.',
    timeframe: '[Engagement Period]',
    primaryMetric: '[X renewals recovered]',
    secondaryMetric: '[Y enquiries followed up]',
    coverImage: VISUAL_MERIDIAN,
    summary:
      'A growing fitness club seeking higher membership retention alongside consistent daily trial bookings from local paid campaigns.',
    challenge:
      'Evening enquiries from paid ads went unanswered until the next afternoon, and expired memberships received no structured renewal outreach.',
    outcomes: [
      'Deployed instant WhatsApp responses and follow-up sequences for every ad and website enquiry.',
      'Automated membership renewal reminders and reactivation offers for inactive members.',
      'Optimised Google Business Profile for greater visibility across local search and Maps.',
    ],
    metrics: [
      { label: 'Renewals Recovered', value: '[X renewals recovered]' },
      { label: 'Enquiries Followed Up', value: '[Y enquiries followed up]' },
      { label: 'Google Reviews Added', value: '[Z reviews]' },
      { label: 'Trial Bookings', value: '[N bookings]' },
    ],
    testimonial: {
      quote: '[Client testimonial on recovered renewals and faster enquiry conversion.]',
      author: '[Owner Name]',
      role: '[Fitness Club, City]',
    },
  },
  {
    id: 'cafe-case',
    clientName: '[Hospitality / Cafe Brand]',
    location: '[City, India]',
    initials: 'CF',
    sector: 'Cafes',
    serviceUsed: 'Google Business Profile + Meta Ads + Customer Retention',
    headline:
      'Stronger weekday table turnover and [Z new Google reviews] driven by local visibility and repeat offers.',
    timeframe: '[Engagement Period]',
    primaryMetric: '[Z Google reviews]',
    secondaryMetric: '[X repeat visits]',
    coverImage: VISUAL_KESTREL,
    summary:
      'An established neighbourhood cafe aiming to strengthen weekday footfall and capture top local discovery on Google Maps.',
    challenge:
      'Weekend demand was strong, yet mid-week afternoons remained under-booked and satisfied diners rarely submitted Google reviews.',
    outcomes: [
      'Optimised Google Business Profile for greater visibility so nearby diners discover the venue first.',
      'Introduced targeted slow-hour promotions and milestone rewards for returning guests on WhatsApp.',
      'Established post-visit review requests that steadily compounded local rating authority.',
    ],
    metrics: [
      { label: 'Repeat Visits', value: '[X repeat visits]' },
      { label: 'New Google Reviews', value: '[Z reviews]' },
      { label: 'Maps Direction Clicks', value: '[N% lift]' },
      { label: 'Enquiries Followed Up', value: '[Y enquiries]' },
    ],
    testimonial: {
      quote: '[Client testimonial on weekday growth and Maps visibility.]',
      author: '[Owner Name]',
      role: '[Cafe Brand, City]',
    },
  },
  {
    id: 'real-estate-case',
    clientName: '[Real Estate Advisory Name]',
    location: '[City, India]',
    initials: 'RE',
    sector: 'Real Estate',
    serviceUsed: 'Google Ads, Landing Page + Site-Visit Reminders',
    headline:
      '[Y enquiries followed up] immediately with higher scheduled site-visit attendance.',
    timeframe: '[Engagement Period]',
    primaryMetric: '[Y enquiries followed up]',
    secondaryMetric: '[N site visits booked]',
    coverImage: VISUAL_VERVE,
    summary:
      'A residential property advisory investing in paid search and requiring stronger lead qualification and site-visit attendance.',
    challenge:
      'After-hours property enquiries cooled off before morning callbacks, and confirmed site visits experienced frequent cancellations.',
    outcomes: [
      'Designed a focused campaign landing page built to convert high-intent property searches into verified enquiries.',
      'Implemented instant WhatsApp engagement and automated site-visit reminders prior to scheduled tours.',
      'Delivered clear weekly reporting on phone tracking enquiries, bookings, and pipeline momentum.',
    ],
    metrics: [
      { label: 'Enquiries Followed Up', value: '[Y enquiries followed up]' },
      { label: 'Site Visits Booked', value: '[N site visits]' },
      { label: 'Attendance Rate', value: '[P% show-up]' },
      { label: 'Investment', value: 'Contact us' },
    ],
    testimonial: {
      quote: '[Client testimonial on lead response speed and site-visit turnout.]',
      author: '[Director Name]',
      role: '[Real Estate Advisory, City]',
    },
  },
  {
    id: 'jeweller-saree-case',
    clientName: '[Jewellery & Saree House]',
    location: '[City, India]',
    initials: 'JS',
    sector: 'Jewellers & Saree Shops',
    serviceUsed: 'Meta Ads, Website + Occasion & Scheme Reminders',
    headline:
      'Sustained showroom appointments across festive seasons, bridal collections, and savings schemes.',
    timeframe: '[Engagement Period]',
    primaryMetric: '[X repeat buyers]',
    secondaryMetric: '[Y enquiries followed up]',
    coverImage: COVER_ARCHITECTURE,
    summary:
      'A heritage jewellery and bridal saree house looking to build year-round showroom traffic and deepen repeat family patronage.',
    challenge:
      'High-value shoppers purchased for a single milestone event and lacked timely updates when new seasonal collections or schemes opened.',
    outcomes: [
      'Launched curated Meta ad campaigns paired with a modern website built for private showroom bookings.',
      'Automated occasion reminders, new arrival previews, and monthly scheme notifications on WhatsApp.',
      'Optimised Google Business Profile for greater visibility among regional bridal and festive shoppers.',
    ],
    metrics: [
      { label: 'Repeat Buyers', value: '[X repeat buyers]' },
      { label: 'Enquiries Followed Up', value: '[Y enquiries followed up]' },
      { label: 'Google Reviews Added', value: '[Z reviews]' },
      { label: 'Showroom Bookings', value: '[N appointments]' },
    ],
    testimonial: {
      quote: '[Client testimonial on festive footfall and repeat customer engagement.]',
      author: '[Owner Name]',
      role: '[Showroom Name, City]',
    },
  },
];

export const CLIENT_ROSTER: ClientRosterItem[] = [
  {
    id: 'cl-gym',
    name: '[Fitness Club / Gym Name]',
    initials: 'GY',
    sector: 'Gyms',
    location: '[City, India]',
    serviceFocus: 'Paid Ads · WhatsApp Renewals · Google Business Profile',
    placeholderOutcome: '[X renewals recovered]',
    linkedCaseId: 'gym-case',
  },
  {
    id: 'cl-cafe',
    name: '[Hospitality / Cafe Brand]',
    initials: 'CF',
    sector: 'Cafes',
    location: '[City, India]',
    serviceFocus: 'Google Business Profile · Meta Ads · Repeat Visits',
    placeholderOutcome: '[Z new Google reviews]',
    linkedCaseId: 'cafe-case',
  },
  {
    id: 'cl-realestate',
    name: '[Real Estate Advisory Name]',
    initials: 'RE',
    sector: 'Real Estate',
    location: '[City, India]',
    serviceFocus: 'Google Ads · Landing Page · Site-Visit Reminders',
    placeholderOutcome: '[Y enquiries followed up]',
    linkedCaseId: 'real-estate-case',
  },
  {
    id: 'cl-jeweller',
    name: '[Jewellery & Saree House]',
    initials: 'JS',
    sector: 'Jewellers & Saree Shops',
    location: '[City, India]',
    serviceFocus: 'Meta Ads · Website · Occasion & Scheme Reminders',
    placeholderOutcome: '[X repeat buyers]',
    linkedCaseId: 'jeweller-saree-case',
  },
];
