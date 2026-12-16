export type PageRoute = 'home' | 'services' | 'cases' | 'clients' | 'contact';

export type BusinessCategory =
  | 'All'
  | 'Gyms'
  | 'Cafes'
  | 'Real Estate'
  | 'Jewellers & Saree Shops';

export interface ServiceOffering {
  id: string;
  index: string;
  name: string;
  outcome: string;
}

export interface AutomationOutcomeCard {
  id: string;
  title: string;
  problem: string;
  result: string;
}

export interface WhoItsForItem {
  id: string;
  business: string;
  useCase: string;
}

export interface CaseMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: string;
  clientName: string;
  location: string;
  initials: string;
  sector: Exclude<BusinessCategory, 'All'>;
  serviceUsed: string;
  headline: string;
  timeframe: string;
  primaryMetric: string;
  secondaryMetric: string;
  coverImage: string;
  summary: string;
  challenge: string;
  outcomes: string[];
  metrics: CaseMetric[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
  };
}

export interface ClientRosterItem {
  id: string;
  name: string;
  initials: string;
  sector: Exclude<BusinessCategory, 'All'>;
  location: string;
  serviceFocus: string;
  placeholderOutcome: string;
  linkedCaseId?: string;
}
