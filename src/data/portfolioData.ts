import aboutArchitecture960 from '../assets/images/about-960.webp';
import caseKestrel960 from '../assets/images/case-kestrel-960.webp';
import caseMeridian960 from '../assets/images/case-meridian-960.webp';
import caseVerve960 from '../assets/images/case-verve-960.webp';
import { CaseStudy, ClientRosterItem } from '../types';

export const COVER_ARCHITECTURE = aboutArchitecture960;
export const VISUAL_MERIDIAN = caseMeridian960;
export const VISUAL_KESTREL = caseKestrel960;
export const VISUAL_VERVE = caseVerve960;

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
