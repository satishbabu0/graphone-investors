import type {
  ActiveInvestor,
  BackedWinner,
  CapitalTheme,
  Collection,
  Company,
  EmergingInvestor,
  Fund,
  Investor,
  InvestorTypeCard,
  ResearchReport,
} from "@/types/graphone";

const firmNames = [
  "Andreessen Horowitz", "Sequoia Capital", "Lightspeed Venture Partners", "Khosla Ventures",
  "Accel Partners", "General Catalyst", "Founders Fund", "Bessemer Venture Partners",
  "Greylock Partners", "Index Ventures", "Insight Partners", "Tiger Global", "Coatue",
  "Thrive Capital", "ICONIQ Capital", "NEA", "Kleiner Perkins", "Benchmark", "GV",
  "CRV", "Battery Ventures", "Menlo Ventures", "Spark Capital", "Redpoint Ventures",
  "Foundation Capital", "Madrona Venture Group", "Norwest Venture Partners", "DCVC",
  "Lux Capital", "Founders Collective", "First Round Capital", "Initialized Capital",
  "Y Combinator", "Pear VC", "Conviction Partners", "Theory Ventures", "Radical Ventures",
  "NFDG", "South Park Commons", "Felicis Ventures", "Costanoa Ventures", "Susa Ventures",
  "8VC", "Mayfield", "Scale Venture Partners", "Section 32", "Playground Global",
  "Obvious Ventures", "Long Journey Ventures", "Inovia Capital", "Point Nine",
  "Atomico", "Balderton Capital", "Northzone", "Creandum", "EQT Ventures",
  "Speedinvest", "HV Capital", "Cherry Ventures", "Earlybird", "Project A",
  "Blume Ventures", "Matrix Partners India", "Nexus Venture Partners", "Kalaari Capital",
  "Elevation Capital", "Chiratae Ventures", "Stellaris Venture Partners", "Together Fund",
  "Peak XV Partners", "Lightspeed India", "3one4 Capital", "Prime Venture Partners",
  "Inflection Point Ventures", "Venture Highway", "Endiya Partners", "Fireside Ventures",
  "Cowboy Ventures", "Forerunner Ventures", "Female Founders Fund", "BoxGroup",
  "SV Angel", "Slow Ventures", "Homebrew", "Bloomberg Beta", "Heavybit",
  "Defy Partners", "Acrew Capital", "Renegade Partners", "Footwork", "Coatue Growth",
  "D1 Capital", "Whale Rock Capital", "Dragoneer", "TCV", "Silver Lake",
  "Vista Equity Partners", "Thoma Bravo", "Goldman Sachs", "Morgan Stanley", "JPMorgan",
  "Microsoft Ventures",
];

const hqs = ["Menlo Park, CA", "San Francisco, CA", "New York, NY", "Boston, MA",
  "London, UK", "Bangalore, IN", "Singapore", "Berlin, DE", "Paris, FR", "Tel Aviv, IL"];

const focusPool = [
  "AI Infrastructure", "AI Agents", "Developer Tools", "Enterprise AI", "Consumer AI",
  "AI/ML", "Deep Tech", "Frontier", "Healthcare AI", "Robotics", "Defense AI",
  "Vision AI", "AI Coding", "Seed", "Growth", "Global Scale", "AI First Platform",
];

const gradients = [
  "from-orange-400 via-rose-500 to-red-500",
  "from-emerald-700 via-emerald-800 to-slate-900",
  "from-sky-500 via-blue-600 to-indigo-700",
  "from-slate-700 via-slate-800 to-slate-900",
  "from-rose-400 via-fuchsia-500 to-purple-600",
  "from-violet-600 via-purple-700 to-indigo-900",
  "from-amber-400 via-orange-500 to-rose-500",
  "from-teal-500 via-cyan-600 to-blue-700",
  "from-pink-500 via-rose-500 to-red-600",
  "from-lime-500 via-emerald-600 to-teal-700",
];

const investorTypes = ["VC", "Seed", "Series A", "Angel", "Corporate", "Late Stage", "Family Office", "Operator"] as const;

function rand<T>(arr: readonly T[], i: number): T {
  return arr[i % arr.length];
}

export const investors: Investor[] = firmNames.map((name, i) => {
  const focus = [rand(focusPool, i), rand(focusPool, i + 3), rand(focusPool, i + 7)];
  return {
    id: `inv-${i + 1}`,
    name,
    shortName: name.split(" ")[0],
    type: rand(investorTypes, i),
    focus,
    description: focus.slice(0, 2).join(", "),
    portfolioCount: 30 + ((i * 17) % 180),
    gradient: rand(gradients, i),
    logoColor: rand(["#ef4444", "#0f172a", "#1d4ed8", "#7c3aed", "#0d9488", "#ea580c"], i),
    founded: 1985 + (i % 35),
    hq: rand(hqs, i),
  };
});

// Trending investors — 12 with bespoke focus + stage + themes + monogram
export interface TrendingInvestor extends Investor {
  monogram: string;
  stage: string;
  themes: string[];
  aum: string;
}

export const trendingInvestors: TrendingInvestor[] = [
  { ...investors[0], shortName: "a16z", monogram: "a16z", stage: "Seed → Growth", themes: ["AI Agents", "DevTools", "Infra"], aum: "$45B AUM", focus: ["AI Infrastructure", "AI Agents", "Developer Tools"], gradient: "from-orange-400 via-rose-500 to-red-600" },
  { ...investors[1], shortName: "Sequoia", monogram: "S", stage: "Seed → Series C", themes: ["Enterprise AI", "Infra", "Global"], aum: "$85B AUM", focus: ["AI Infra", "Enterprise AI", "Global Scale"], gradient: "from-emerald-700 via-emerald-900 to-slate-900" },
  { ...investors[2], shortName: "Lightspeed", monogram: "L", stage: "Early → Growth", themes: ["AI/ML", "Enterprise", "Consumer"], aum: "$25B AUM", focus: ["Early Stage", "AI/ML", "Enterprise"], gradient: "from-sky-500 via-blue-600 to-indigo-700" },
  { ...investors[3], shortName: "Khosla", monogram: "K", stage: "Seed → Series B", themes: ["Deep Tech", "AI", "Climate"], aum: "$15B AUM", focus: ["Deep Tech", "AI", "Frontier"], gradient: "from-slate-700 via-slate-800 to-slate-900" },
  { ...investors[4], shortName: "Accel", monogram: "A", stage: "Early Stage", themes: ["Consumer AI", "Enterprise", "Fintech"], aum: "$30B AUM", focus: ["Early Stage", "Consumer AI", "Enterprise"], gradient: "from-rose-400 via-fuchsia-500 to-purple-600" },
  { ...investors[5], shortName: "General", monogram: "GC", stage: "Seed → Growth", themes: ["AI First", "Platform", "Health"], aum: "$33B AUM", focus: ["Seed to Growth", "AI First", "Platform"], gradient: "from-violet-600 via-purple-700 to-indigo-900" },
  { ...investors[6], shortName: "Founders", monogram: "FF", stage: "Series A → C", themes: ["Frontier", "Defense", "AI"], aum: "$12B AUM", focus: ["Frontier Tech", "Defense", "AI"], gradient: "from-amber-500 via-orange-600 to-red-700" },
  { ...investors[7], shortName: "Bessemer", monogram: "B", stage: "Seed → Growth", themes: ["Cloud", "AI Infra", "SaaS"], aum: "$22B AUM", focus: ["Cloud", "AI Infrastructure", "SaaS"], gradient: "from-teal-500 via-cyan-600 to-blue-800" },
  { ...investors[8], shortName: "Greylock", monogram: "G", stage: "Seed → Series A", themes: ["AI Agents", "Enterprise", "DevTools"], aum: "$3.5B Fund", focus: ["AI Agents", "Enterprise", "Developer Tools"], gradient: "from-emerald-500 via-green-700 to-emerald-900" },
  { ...investors[9], shortName: "Index", monogram: "I", stage: "Seed → Growth", themes: ["AI/ML", "Fintech", "Infra"], aum: "$15B AUM", focus: ["AI/ML", "Fintech", "Infrastructure"], gradient: "from-pink-500 via-rose-600 to-red-700" },
  { ...investors[15], shortName: "NEA", monogram: "N", stage: "Seed → Late", themes: ["Healthcare AI", "Enterprise"], aum: "$25B AUM", focus: ["Healthcare AI", "Enterprise", "Tech"], gradient: "from-indigo-600 via-blue-800 to-slate-900" },
  { ...investors[17], shortName: "Benchmark", monogram: "BM", stage: "Series A focused", themes: ["Consumer", "AI Coding"], aum: "$425M Fund", focus: ["Series A", "Consumer", "AI Coding"], gradient: "from-fuchsia-500 via-purple-600 to-indigo-800" },
];

export const collections: Collection[] = [
  { id: "c1", title: "Investors Backing AI Agents", count: 129, image: "https://images.unsplash.com/photo-1535378917042-10a22c95931a?w=900&q=80", span: "wide", tone: "dark" },
  { id: "c2", title: "Investors Backing Indian AI Startups", count: 96, image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=900&q=80", tone: "dark" },
  { id: "c3", title: "Top Seed Investors", count: 214, image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80", tone: "dark" },
  { id: "c4", title: "Operator Angels", count: 178, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&q=80", tone: "dark" },
  { id: "c5", title: "OpenAI Alumni Investors", count: 85, image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=80", tone: "dark" },
  { id: "c6", title: "Enterprise AI Investors", count: 64, image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80", span: "wide", tone: "dark" },
  { id: "c7", title: "Developer Tool Specialists", count: 92, image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&q=80", tone: "dark" },
  { id: "c8", title: "Healthcare AI Investors", count: 58, image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=80", tone: "dark" },
];

export const investorTypeCards: InvestorTypeCard[] = [
  { id: "t1", label: "Seed Investors", count: 1245, icon: "Sprout", tint: "bg-emerald-50", iconColor: "text-emerald-600", gradient: "from-emerald-100 via-emerald-50 to-teal-50", ring: "ring-emerald-200/60", description: "Pre-seed & seed checks $250K–$3M" },
  { id: "t2", label: "Series A Investors", count: 896, icon: "TrendingUp", tint: "bg-violet-50", iconColor: "text-violet-600", gradient: "from-violet-100 via-purple-50 to-fuchsia-50", ring: "ring-violet-200/60", description: "Lead Series A rounds $5M–$20M" },
  { id: "t3", label: "Angel Investors", count: 2734, icon: "Users", tint: "bg-sky-50", iconColor: "text-sky-600", gradient: "from-sky-100 via-cyan-50 to-blue-50", ring: "ring-sky-200/60", description: "Operators & individual investors" },
  { id: "t4", label: "Corporate Venture Funds", count: 612, icon: "Building2", tint: "bg-blue-50", iconColor: "text-blue-600", gradient: "from-blue-100 via-indigo-50 to-sky-50", ring: "ring-blue-200/60", description: "Strategic capital from Fortune 500" },
  { id: "t5", label: "Late Stage Investors", count: 432, icon: "BarChart3", tint: "bg-rose-50", iconColor: "text-rose-600", gradient: "from-rose-100 via-pink-50 to-orange-50", ring: "ring-rose-200/60", description: "Growth & pre-IPO rounds $50M+" },
  { id: "t6", label: "Family Offices", count: 218, icon: "Briefcase", tint: "bg-amber-50", iconColor: "text-amber-600", gradient: "from-amber-100 via-yellow-50 to-orange-50", ring: "ring-amber-200/60", description: "Private wealth & multi-gen capital" },
];


const portfolioByInvestor: Record<string, { name: string; color: string }[]> = {
  Andreessen: [
    { name: "OpenAI", color: "text-slate-900" },
    { name: "CURSOR", color: "text-slate-900" },
    { name: "perplexity", color: "text-rose-500" },
    { name: "Harvey", color: "text-slate-900" },
    { name: "Anysphere", color: "text-slate-900" },
  ],
  Sequoia: [
    { name: "ANTHROPIC", color: "text-slate-900" },
    { name: "Glean", color: "text-slate-900" },
    { name: "Decagon", color: "text-slate-900" },
    { name: "Mercor", color: "text-slate-900" },
    { name: "Pika", color: "text-slate-900" },
  ],
  Lightspeed: [
    { name: "MISTRAL AI", color: "text-orange-500" },
    { name: "Cohere", color: "text-slate-900" },
    { name: "Gamma", color: "text-violet-600" },
    { name: "RIPPLING", color: "text-yellow-600" },
    { name: "Browserbase", color: "text-slate-900" },
  ],
  Accel: [
    { name: "knutrim", color: "text-slate-900" },
    { name: "meesho", color: "text-rose-500" },
    { name: "Shiprocket", color: "text-slate-900" },
    { name: "Kloud", color: "text-slate-900" },
    { name: "Razorpay", color: "text-blue-600" },
  ],
};

export const activeInvestors: ActiveInvestor[] = [
  { shortName: "Andreessen", name: "a16z", monogram: "a16z", logoGradient: "from-slate-900 via-slate-800 to-slate-700", portfolioCount: 1284, focus: "Software, AI, Crypto, Bio", aum: "$45B AUM", companies: portfolioByInvestor.Andreessen },
  { shortName: "Sequoia", name: "Sequoia", monogram: "S", logoGradient: "from-rose-600 via-red-600 to-orange-500", portfolioCount: 1432, focus: "Seed → Growth, AI, SaaS", aum: "$85B AUM", companies: portfolioByInvestor.Sequoia },
  { shortName: "Lightspeed", name: "Lightspeed", monogram: "L", logoGradient: "from-purple-600 via-indigo-600 to-blue-700", portfolioCount: 986, focus: "Enterprise, AI, Consumer", aum: "$25B AUM", companies: portfolioByInvestor.Lightspeed },
  { shortName: "Accel", name: "Accel", monogram: "A", logoGradient: "from-blue-700 via-indigo-700 to-violet-800", portfolioCount: 1102, focus: "Early → Growth, SaaS, AI", aum: "$50B AUM", companies: portfolioByInvestor.Accel },
];

export const backedWinners: BackedWinner[] = [
  {
    company: "OpenAI",
    monogram: "O",
    logoGradient: "from-slate-900 via-slate-800 to-slate-700",
    tagline: "Foundation models · ChatGPT",
    valuation: "$157B",
    lastRound: "Series F · 2025",
    investors: [
      { name: "Microsoft", color: "text-blue-600", monogram: "M", gradient: "from-blue-500 to-cyan-500" },
      { name: "Thrive Capital", color: "text-slate-900", monogram: "T", gradient: "from-slate-800 to-slate-600" },
      { name: "Khosla Ventures", color: "text-emerald-600", monogram: "K", gradient: "from-emerald-500 to-teal-600" },
      { name: "Founders Fund", color: "text-amber-600", monogram: "F", gradient: "from-amber-500 to-orange-600" },
    ],
  },
  {
    company: "Anthropic",
    monogram: "A",
    logoGradient: "from-orange-500 via-rose-500 to-red-600",
    tagline: "Claude · AI Safety",
    valuation: "$60B",
    lastRound: "Series E · 2025",
    investors: [
      { name: "Google", color: "text-rose-500", monogram: "G", gradient: "from-rose-500 to-red-500" },
      { name: "Spark Capital", color: "text-amber-500", monogram: "S", gradient: "from-amber-400 to-orange-500" },
      { name: "Menlo Ventures", color: "text-slate-900", monogram: "M", gradient: "from-slate-700 to-slate-900" },
      { name: "Lightspeed", color: "text-violet-600", monogram: "L", gradient: "from-violet-500 to-purple-600" },
    ],
  },
  {
    company: "Perplexity",
    monogram: "P",
    logoGradient: "from-teal-500 via-cyan-600 to-blue-700",
    tagline: "Answer engine · AI Search",
    valuation: "$18B",
    lastRound: "Series D · 2025",
    investors: [
      { name: "a16z", color: "text-rose-500", monogram: "a", gradient: "from-slate-900 to-slate-700" },
      { name: "Databricks", color: "text-orange-500", monogram: "D", gradient: "from-orange-500 to-red-500" },
      { name: "NEA", color: "text-emerald-600", monogram: "N", gradient: "from-emerald-500 to-teal-600" },
      { name: "IVP", color: "text-blue-600", monogram: "I", gradient: "from-blue-500 to-indigo-600" },
    ],
  },
];

export const capitalThemes: CapitalTheme[] = [
  { id: "th1", label: "AI Agents", count: 274, tint: "bg-rose-50", iconColor: "text-rose-600", icon: "Bot", gradient: "from-rose-100 via-pink-50 to-orange-50", ring: "ring-rose-200/60", trend: "+38%" },
  { id: "th2", label: "AI Coding", count: 198, tint: "bg-amber-50", iconColor: "text-amber-600", icon: "Code2", gradient: "from-amber-100 via-yellow-50 to-orange-50", ring: "ring-amber-200/60", trend: "+52%" },
  { id: "th3", label: "AI Infrastructure", count: 189, tint: "bg-sky-50", iconColor: "text-sky-600", icon: "Server", gradient: "from-sky-100 via-cyan-50 to-blue-50", ring: "ring-sky-200/60", trend: "+24%" },
  { id: "th4", label: "Developer Tools", count: 143, tint: "bg-violet-50", iconColor: "text-violet-600", icon: "Wrench", gradient: "from-violet-100 via-purple-50 to-fuchsia-50", ring: "ring-violet-200/60", trend: "+19%" },
  { id: "th5", label: "Robotics", count: 92, tint: "bg-emerald-50", iconColor: "text-emerald-600", icon: "Cpu", gradient: "from-emerald-100 via-green-50 to-teal-50", ring: "ring-emerald-200/60", trend: "+41%" },
  { id: "th6", label: "Healthcare AI", count: 107, tint: "bg-teal-50", iconColor: "text-teal-600", icon: "HeartPulse", gradient: "from-teal-100 via-cyan-50 to-emerald-50", ring: "ring-teal-200/60", trend: "+28%" },
  { id: "th7", label: "Defense AI", count: 54, tint: "bg-rose-50", iconColor: "text-rose-700", icon: "Shield", gradient: "from-stone-100 via-orange-50 to-rose-50", ring: "ring-stone-200/60", trend: "+62%" },
  { id: "th8", label: "Vision AI", count: 81, tint: "bg-pink-50", iconColor: "text-pink-600", icon: "Eye", gradient: "from-pink-100 via-fuchsia-50 to-rose-50", ring: "ring-pink-200/60", trend: "+33%" },
];

export const emergingInvestors: EmergingInvestor[] = [
  { id: "e1", name: "Theory Ventures", monogram: "T", stage: "Seed · Series A", focus: "AI-first infrastructure & data", checkSize: "$2M–$15M", icon: "BookOpen", gradient: "from-violet-500 via-purple-600 to-indigo-700" },
  { id: "e2", name: "Conviction Partners", monogram: "C", stage: "Seed", focus: "Applied AI & autonomous systems", checkSize: "$1M–$8M", icon: "Sparkles", gradient: "from-rose-500 via-pink-600 to-fuchsia-700" },
  { id: "e3", name: "Radical Ventures", monogram: "R", stage: "Pre-seed · Seed", focus: "Frontier AI research labs", checkSize: "$500K–$5M", icon: "Atom", gradient: "from-emerald-500 via-teal-600 to-cyan-700" },
  { id: "e4", name: "NFDG", monogram: "N", stage: "Early stage", focus: "Global AI-native founders", checkSize: "$1M–$10M", icon: "Globe", gradient: "from-blue-500 via-indigo-600 to-violet-700" },
  { id: "e5", name: "South Park Commons", monogram: "SPC", stage: "Pre-seed", focus: "Operator-led & technical founders", checkSize: "$250K–$2M", icon: "Compass", gradient: "from-amber-500 via-orange-600 to-red-700" },
];

export const researchReports: ResearchReport[] = [
  { id: "r1", title: "Top 100 AI Investors 2026", date: "Mar 2026", category: "Research", gradient: "from-rose-300 via-orange-300 to-amber-300", readTime: "12 min read", author: "GraphOne Research" },
  { id: "r2", title: "Who Leads Most Seed Rounds?", date: "Feb 2026", category: "Analysis", gradient: "from-violet-300 via-pink-300 to-rose-300", readTime: "8 min read", author: "Capital Insights" },
  { id: "r3", title: "The Rise of Operator Angels", date: "Feb 2026", category: "Report", gradient: "from-sky-300 via-cyan-300 to-emerald-300", readTime: "10 min read", author: "Network Analysis" },
  { id: "r4", title: "State of AI Venture Capital", date: "Jan 2026", category: "Insight", gradient: "from-emerald-300 via-teal-300 to-cyan-300", readTime: "15 min read", author: "GraphOne Research" },
  { id: "r5", title: "AI Capital Flows Report", date: "Jan 2026", category: "Report", gradient: "from-fuchsia-300 via-purple-300 to-indigo-300", readTime: "9 min read", author: "Market Intelligence" },
];

// Companies, funds, portfolio data
const companyNames = [
  "OpenAI", "Anthropic", "Perplexity", "Cursor", "Harvey", "Mistral AI", "Cohere",
  "Glean", "Decagon", "Mercor", "Pika", "Gamma", "Browserbase", "Anysphere",
  "ElevenLabs", "Runway", "Midjourney", "Stability AI", "Character.ai", "Inflection",
  "Adept", "Replicate", "Hugging Face", "LangChain", "Pinecone", "Weaviate", "Chroma",
  "Vercel", "Supabase", "Linear", "Notion", "Figma", "Airtable", "Retool", "Webflow",
  "Stripe", "Plaid", "Brex", "Ramp", "Mercury", "Razorpay", "Meesho", "Shiprocket",
];
const categoryPool = ["AI Agents", "AI Infrastructure", "Developer Tools", "AI Coding", "Healthcare AI", "Video AI", "Robotics", "Vision AI", "Defense AI"];

export const companies: Company[] = Array.from({ length: 200 }, (_, i) => {
  const baseName = rand(companyNames, i);
  return {
    id: `co-${i + 1}`,
    name: i < companyNames.length ? baseName : `${baseName} ${Math.floor(i / companyNames.length) + 1}`,
    category: rand(categoryPool, i),
    valuation: `$${(0.1 + (i % 50) * 0.5).toFixed(1)}B`,
    backers: [rand(firmNames, i), rand(firmNames, i + 5)].map(n => n.split(" ")[0]),
  };
});

export const funds: Fund[] = Array.from({ length: 50 }, (_, i) => ({
  id: `f-${i + 1}`,
  name: `${rand(firmNames, i)} Fund ${(i % 12) + 1}`,
  size: `$${(0.2 + (i % 30) * 0.4).toFixed(1)}B`,
  vintage: 2018 + (i % 8),
}));

// Search index
export interface SearchItem {
  id: string;
  label: string;
  kind: "Investor" | "Company" | "Fund" | "Category";
}

export const searchIndex: SearchItem[] = [
  ...investors.map((i): SearchItem => ({ id: i.id, label: i.name, kind: "Investor" })),
  ...companies.map((c): SearchItem => ({ id: c.id, label: c.name, kind: "Company" })),
  ...funds.map((f): SearchItem => ({ id: f.id, label: f.name, kind: "Fund" })),
  ...categoryPool.map((c, i): SearchItem => ({ id: `cat-${i}`, label: c, kind: "Category" })),
];

export const popularSearches = ["AI Agents", "Seed Investors", "Series A", "YC Backers", "India", "OpenAI Portfolio"];
