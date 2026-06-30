export type InvestorType =
  | "VC"
  | "Seed"
  | "Series A"
  | "Angel"
  | "Corporate"
  | "Late Stage"
  | "Family Office"
  | "Operator";

export interface Investor {
  id: string;
  name: string;
  shortName: string;
  type: InvestorType;
  focus: string[];
  description: string;
  portfolioCount: number;
  gradient: string; // tailwind gradient classes
  logoColor: string;
  founded: number;
  hq: string;
}

export interface Company {
  id: string;
  name: string;
  category: string;
  valuation?: string;
  backers: string[]; // investor shortNames
}

export interface Collection {
  id: string;
  title: string;
  count: number;
  image: string;
  span?: "wide" | "normal";
  tone: "dark" | "light";
}

export interface InvestorTypeCard {
  id: string;
  label: string;
  count: number;
  icon: string; // lucide name
  tint: string; // tailwind bg
  iconColor: string;
  gradient: string; // soft pastel gradient classes
  ring: string; // ring color classes
  description: string;
}

export interface ActiveInvestor {
  shortName: string;
  name: string;
  portfolioCount: number;
  companies: { name: string; color: string }[];
  monogram: string;
  logoGradient: string;
  focus: string;
  aum: string;
}

export interface BackedWinner {
  company: string;
  monogram: string;
  logoGradient: string;
  tagline: string;
  valuation: string;
  lastRound: string;
  investors: { name: string; color: string; monogram: string; gradient: string }[];
}

export interface CapitalTheme {
  id: string;
  label: string;
  count: number;
  tint: string;
  iconColor: string;
  icon: string;
  gradient: string;
  ring: string;
  trend: string;
}

export interface EmergingInvestor {
  id: string;
  name: string;
  stage: string;
  focus: string;
  icon: string;
  monogram: string;
  gradient: string;
  checkSize: string;
}

export interface ResearchReport {
  id: string;
  title: string;
  date: string;
  category: string;
  gradient: string;
  readTime: string;
  author: string;
}

export interface Fund {
  id: string;
  name: string;
  size: string;
  vintage: number;
}
