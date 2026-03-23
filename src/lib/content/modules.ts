export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  accentColor: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  lessonIds: string[];
  questionTopics: string[];
  xpTotal: number;
}

export const MODULES: Module[] = [
  {
    id: 'accounting',
    title: 'Accounting Fundamentals',
    description: 'Master the three financial statements, how they connect, and what they reveal about a company.',
    icon: '📊',
    color: '#10B981',
    accentColor: '#065F46',
    level: 'Beginner',
    lessonIds: [
      'accounting-intro',
      'income-statement',
      'balance-sheet',
      'cash-flow-statement',
      'three-statement-linkage',
      'financial-statement-analysis',
      'red-flags',
    ],
    questionTopics: ['accounting'],
    xpTotal: 700,
  },
  {
    id: 'analysis',
    title: 'Financial Analysis',
    description: 'Analyze companies using ratios, margins, and trend analysis used by professional analysts.',
    icon: '📈',
    color: '#3B82F6',
    accentColor: '#1E3A5F',
    level: 'Beginner',
    lessonIds: [
      'ratios-intro',
      'profitability-ratios',
      'liquidity-ratios',
      'leverage-ratios',
      'efficiency-ratios',
      'valuation-multiples',
      'trend-analysis',
    ],
    questionTopics: ['analysis'],
    xpTotal: 700,
  },
  {
    id: 'valuation',
    title: 'Valuation',
    description: 'Learn the core valuation frameworks: Comps, Precedent Transactions, and DCF analysis.',
    icon: '💰',
    color: '#F59E0B',
    accentColor: '#451A03',
    level: 'Intermediate',
    lessonIds: [
      'valuation-intro',
      'comps-analysis',
      'precedent-transactions',
      'dcf-fundamentals',
      'building-dcf',
      'wacc',
      'sensitivity-analysis',
    ],
    questionTopics: ['valuation'],
    xpTotal: 700,
  },
  {
    id: 'modeling',
    title: 'Financial Modeling',
    description: 'Build professional 3-statement financial models from scratch with real-world inputs.',
    icon: '🔢',
    color: '#8B5CF6',
    accentColor: '#2D1B69',
    level: 'Intermediate',
    lessonIds: [
      'modeling-best-practices',
      'income-statement-model',
      'balance-sheet-model',
      'cash-flow-model',
      'linking-statements',
      'assumptions-drivers',
      'model-audit',
    ],
    questionTopics: ['modeling'],
    xpTotal: 700,
  },
  {
    id: 'ma',
    title: 'Mergers & Acquisitions',
    description: 'Understand M&A deal structures, accretion/dilution analysis, and synergy modeling.',
    icon: '🤝',
    color: '#EF4444',
    accentColor: '#450A0A',
    level: 'Advanced',
    lessonIds: [
      'ma-intro',
      'deal-structure',
      'accretion-dilution',
      'synergies',
      'lbo-vs-strategic',
      'due-diligence',
      'ma-process',
    ],
    questionTopics: ['ma'],
    xpTotal: 700,
  },
  {
    id: 'lbo',
    title: 'Leveraged Buyouts',
    description: 'Master LBO modeling, returns analysis (IRR/MOIC), and private equity deal mechanics.',
    icon: '🏦',
    color: '#F97316',
    accentColor: '#431407',
    level: 'Advanced',
    lessonIds: [
      'lbo-intro',
      'lbo-capital-structure',
      'lbo-model',
      'returns-analysis',
      'debt-schedules',
      'exit-strategies',
      'lbo-case-study',
    ],
    questionTopics: ['lbo'],
    xpTotal: 700,
  },
];

export function getModule(id: string): Module | undefined {
  return MODULES.find((m) => m.id === id);
}

export function getModuleByLessonId(lessonId: string): Module | undefined {
  return MODULES.find((m) => m.lessonIds.includes(lessonId));
}

export function getTotalLessons(): number {
  return MODULES.reduce((sum, m) => sum + m.lessonIds.length, 0);
}
