export interface LessonQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonReview {
  keyTakeaways: string[];
  questions: LessonQuestion[];
}

export const LESSON_REVIEWS: Record<string, LessonReview> = {
  'accounting-intro': {
    keyTakeaways: [
      'The three core financial statements are the Income Statement, Balance Sheet, and Cash Flow Statement — each answers a different question about the business.',
      'Profit does not equal cash: a company can be profitable on paper while running out of cash due to uncollected receivables or large capital expenditures.',
      'US companies report under GAAP; international companies use IFRS. Key differences include LIFO inventory (GAAP only) and lease accounting treatment.',
      'The SEC filing types every banker must know: 10-K (annual), 10-Q (quarterly), 8-K (material events), and S-1 (IPO registration).',
    ],
    questions: [
      {
        question: 'A company reports $50M of net income but is running out of cash. Which financial statement best explains this discrepancy?',
        options: [
          'The Income Statement, because it shows revenue recognition timing',
          'The Cash Flow Statement, because it reconciles net income to actual cash movements',
          'The Balance Sheet, because it shows total assets',
          'The 10-K footnotes, because they detail non-recurring items',
        ],
        correctIndex: 1,
        explanation: 'The Cash Flow Statement reconciles accounting profit to real cash by adjusting for non-cash items and working capital changes — directly exposing the gap between profit and cash.',
      },
      {
        question: 'Under which accounting standard is the LIFO inventory method NOT permitted?',
        options: ['GAAP', 'IFRS', 'Both GAAP and IFRS', 'Neither — LIFO is universally allowed'],
        correctIndex: 1,
        explanation: 'LIFO (Last-In, First-Out) is allowed under US GAAP but prohibited under IFRS, which is one of the key practical differences between the two standards.',
      },
      {
        question: 'Which SEC filing would a company use to disclose a sudden CEO resignation?',
        options: ['10-K', '10-Q', '8-K', 'S-1'],
        correctIndex: 2,
        explanation: 'An 8-K is filed to disclose material events — such as executive changes, acquisitions, or bankruptcy — that shareholders need to know about promptly.',
      },
    ],
  },

  'income-statement': {
    keyTakeaways: [
      'The Income Statement flows from Revenue down through COGS, Gross Profit, Operating Expenses, EBIT, interest, taxes, and finally Net Income.',
      'EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortization) is the most widely used metric in investment banking because it strips out capital structure and non-cash charges.',
      'Revenue is recognized when performance obligations are satisfied under ASC 606, not when cash is received — this is why revenue can diverge from cash.',
      'Bankers always "normalize" earnings by removing one-time items (restructuring, impairments, legal settlements) to calculate adjusted or recurring EBITDA.',
    ],
    questions: [
      {
        question: 'A company has Revenue of $500M, COGS of $200M, SG&A of $100M, D&A of $30M, and Interest Expense of $20M. What is its EBITDA?',
        options: ['$170M', '$200M', '$230M', '$150M'],
        correctIndex: 1,
        explanation: 'EBITDA = Revenue – COGS – SG&A = $500M – $200M – $100M = $200M. D&A and Interest are excluded from EBITDA by definition.',
      },
      {
        question: 'Why do investment bankers prefer EBITDA over Net Income as a valuation metric?',
        options: [
          'EBITDA is always higher than Net Income, making companies look more valuable',
          'EBITDA removes the effects of capital structure, taxes, and non-cash charges to show core operating earnings',
          'EBITDA is required by GAAP and IFRS for public reporting',
          'EBITDA includes working capital changes, making it closer to cash flow',
        ],
        correctIndex: 1,
        explanation: 'EBITDA strips out interest (capital structure), taxes (jurisdiction-specific), and D&A (non-cash, accounting policy-driven) to allow apples-to-apples comparison of operating performance across companies.',
      },
      {
        question: 'A software company sells a 3-year subscription for $300,000 upfront. Under ASC 606, how much revenue is recognized in Year 1?',
        options: [
          '$300,000 — all cash was received upfront',
          '$100,000 — ratably over the service period',
          '$0 — revenue recognition requires delivery of all services first',
          '$150,000 — half is recognized upfront, half deferred',
        ],
        correctIndex: 1,
        explanation: 'Under ASC 606, revenue is recognized as performance obligations are satisfied. A 3-year subscription represents $100,000/year of service delivery, so only $100,000 is recognized in Year 1.',
      },
    ],
  },

  'balance-sheet': {
    keyTakeaways: [
      'The Balance Sheet equation — Assets = Liabilities + Shareholders\' Equity — must always hold; a failure to balance indicates a modeling error.',
      'Assets are split into current (due within 1 year) and non-current; liabilities follow the same classification.',
      'Net Working Capital (NWC = Current Assets – Current Liabilities) measures short-term liquidity; an increase in NWC is a use of cash.',
      'Goodwill arises in acquisitions as the excess of purchase price over the fair value of identifiable net assets — it is not amortized but tested annually for impairment.',
    ],
    questions: [
      {
        question: 'A company acquires a target for $800M. The fair value of the target\'s identifiable net assets is $600M. What amount of goodwill is recorded?',
        options: ['$800M', '$600M', '$200M', '$1,400M'],
        correctIndex: 2,
        explanation: 'Goodwill = Purchase Price – Fair Value of Net Assets = $800M – $600M = $200M. It represents the premium paid for brand, customer relationships, and other intangibles not separately identifiable.',
      },
      {
        question: 'If a company\'s inventory increases by $50M with no change in other items, what is the impact on Net Working Capital?',
        options: [
          'NWC decreases by $50M — it is a source of cash',
          'NWC increases by $50M — it is a use of cash',
          'NWC is unchanged — inventory is not part of NWC',
          'NWC increases by $50M — it is a source of cash',
        ],
        correctIndex: 1,
        explanation: 'Inventory is a current asset, so an increase raises Current Assets and therefore NWC. An increase in NWC represents a use of cash (cash was spent building inventory).',
      },
      {
        question: 'Which of the following is a NON-current liability?',
        options: ['Accounts Payable', 'Accrued Expenses', 'Deferred Revenue (current portion)', 'Pension Obligations'],
        correctIndex: 3,
        explanation: 'Pension obligations are long-term commitments to employees and are classified as non-current liabilities. Accounts payable, accrued expenses, and current deferred revenue are all due within one year.',
      },
    ],
  },

  'cash-flow-statement': {
    keyTakeaways: [
      'The Cash Flow Statement has three sections: Operating (CFO), Investing (CFI), and Financing (CFF) activities.',
      'Under the indirect method, CFO starts with Net Income and adjusts for non-cash items (add back D&A) and changes in working capital.',
      'Free Cash Flow (FCF) = CFO – CapEx. It is the most important metric in DCF valuation, representing cash available to all capital providers.',
      'An increase in receivables is a use of cash (negative CFO); an increase in payables is a source of cash (positive CFO).',
    ],
    questions: [
      {
        question: 'A company has Net Income of $100M, D&A of $30M, and a $20M increase in Accounts Receivable. What is Cash from Operations (CFO)?',
        options: ['$150M', '$110M', '$80M', '$130M'],
        correctIndex: 1,
        explanation: 'CFO = Net Income + D&A – Increase in Receivables = $100M + $30M – $20M = $110M. D&A is added back (non-cash), and an increase in receivables is subtracted (cash not yet collected).',
      },
      {
        question: 'Capital expenditures of $40M appear in which section of the Cash Flow Statement?',
        options: [
          'Operating Activities',
          'Investing Activities',
          'Financing Activities',
          'It reduces Net Income on the Income Statement only',
        ],
        correctIndex: 1,
        explanation: 'CapEx is the purchase of long-term assets and appears as a cash outflow in the Investing Activities section of the Cash Flow Statement.',
      },
      {
        question: 'Using the example from the lesson (Net Income $100M, D&A $30M, $20M increase in receivables, $40M CapEx), what is Free Cash Flow?',
        options: ['$70M', '$90M', '$110M', '$60M'],
        correctIndex: 0,
        explanation: 'FCF = CFO – CapEx = $110M – $40M = $70M. CFO was $110M (Net Income $100M + D&A $30M – receivables increase $20M), then CapEx is deducted.',
      },
    ],
  },

  'three-statement-linkage': {
    keyTakeaways: [
      'Net Income links from the Income Statement to both the opening of the Cash Flow Statement and to Retained Earnings on the Balance Sheet.',
      'D&A flows in three places: it reduces EBIT on the Income Statement, is added back in CFO, and reduces PP&E on the Balance Sheet.',
      'Ending cash from the Cash Flow Statement must equal the cash balance on the Balance Sheet — this is the primary model integrity check.',
      'If depreciation rises by $10 with a 40% tax rate, Net Income falls $6, CFO rises $4 (tax shield), PP&E falls $10, and cash rises $4.',
    ],
    questions: [
      {
        question: 'Depreciation increases by $10M and the tax rate is 40%. What is the net impact on Cash from Operations?',
        options: ['–$10M', '+$10M', '+$6M', '+$4M'],
        correctIndex: 3,
        explanation: 'Net Income falls by $6M (–$10M × (1 – 40%)). In CFO, the $10M D&A is added back, netting to +$4M. The tax shield means the company keeps $4M more cash.',
      },
      {
        question: 'Which formula correctly describes the Retained Earnings balance at period end?',
        options: [
          'Beginning RE + Revenue – Expenses',
          'Beginning RE + Net Income – Dividends',
          'Beginning RE + CFO – CapEx',
          'Beginning RE + EBITDA – Interest – Taxes',
        ],
        correctIndex: 1,
        explanation: 'Retained Earnings accumulates net income over time, reduced by dividends paid to shareholders. It is the direct link between the Income Statement and the equity section of the Balance Sheet.',
      },
      {
        question: 'A company issues $100M of new long-term debt. Where does this appear across the three statements?',
        options: [
          'CFS Financing inflow +$100M; Balance Sheet debt +$100M; Income Statement interest +$100M',
          'CFS Financing inflow +$100M; Balance Sheet debt +$100M; no immediate Income Statement impact',
          'CFS Operating inflow +$100M; Balance Sheet cash +$100M',
          'Balance Sheet debt +$100M only — no cash flow statement entry',
        ],
        correctIndex: 1,
        explanation: 'Debt issuance is a cash inflow in Financing Activities and increases the debt balance on the Balance Sheet. The interest expense only hits the Income Statement in future periods as it accrues.',
      },
    ],
  },

  'financial-statement-analysis': {
    keyTakeaways: [
      'Vertical (common-size) analysis expresses every line as a % of revenue (IS) or total assets (BS), normalizing for company size to reveal margin structure.',
      'Horizontal analysis tracks year-over-year changes to identify growth trends, margin expansion or compression, and cost leverage.',
      'FCF conversion (FCF / Net Income) is a key quality metric; companies converting >80% are considered high quality.',
      'Analysts ask six key questions: Is revenue growing? Are margins expanding? Is FCF conversion high? What is leverage? Is working capital consuming cash? How much is invested in CapEx?',
    ],
    questions: [
      {
        question: 'In a common-size Income Statement, Microsoft shows COGS at 29% and Operating Income at 41%. What analytical technique is this?',
        options: ['Horizontal analysis', 'Vertical (common-size) analysis', 'Trend analysis', 'DuPont decomposition'],
        correctIndex: 1,
        explanation: 'Vertical analysis expresses each line item as a percentage of revenue, enabling comparison across companies of different sizes and revealing the margin structure of the business.',
      },
      {
        question: 'A company\'s net income grows 20% YoY but FCF grows only 2% YoY. What concern does this raise?',
        options: [
          'The company is growing too fast and should slow down',
          'Earnings quality may be poor — profits are not converting to real cash',
          'The tax rate has likely increased, suppressing FCF',
          'This is normal; FCF always lags net income growth',
        ],
        correctIndex: 1,
        explanation: 'Low FCF conversion relative to net income growth is a red flag for earnings quality. It may signal aggressive revenue recognition, working capital build-up, or elevated CapEx that is not reflected in earnings.',
      },
      {
        question: 'An analyst wants to assess how efficiently a company invests relative to its size. Which ratio is most appropriate?',
        options: ['Net Margin', 'Current Ratio', 'CapEx / Revenue', 'Debt / EBITDA'],
        correctIndex: 2,
        explanation: 'CapEx / Revenue measures capital intensity — how much investment is required to generate a dollar of revenue. This directly answers how much the company is investing relative to its scale.',
      },
    ],
  },

  'red-flags': {
    keyTakeaways: [
      'Accounts receivable growing faster than revenue is a classic sign of channel stuffing or aggressive revenue recognition.',
      'A large and growing gap between GAAP net income and "adjusted" EBITDA, especially with frequent non-recurring charges, suggests earnings manipulation.',
      'Net income growing while FCF stagnates or declines is one of the most reliable signals of poor earnings quality.',
      'The Enron fraud involved $30B+ of debt hidden in special purpose entities — a reminder to always read footnotes where manipulation is buried.',
    ],
    questions: [
      {
        question: 'A company\'s revenue grows 10% YoY, but Accounts Receivable grows 35% YoY. What does this most likely indicate?',
        options: [
          'The company is extending payment terms or stuffing the channel with product not yet truly sold',
          'The company has improved its collection efficiency',
          'Revenue is being recognized conservatively under ASC 606',
          'The balance sheet is becoming more liquid',
        ],
        correctIndex: 0,
        explanation: 'AR growing much faster than revenue suggests customers are not paying promptly — possibly because revenue was recognized on sales that have not truly occurred (channel stuffing) or payment terms have been relaxed to boost reported sales.',
      },
      {
        question: 'Which Enron-specific red flag is highlighted in the lesson as a warning sign for analysts?',
        options: [
          'Revenue declined two consecutive years before the fraud was discovered',
          'The company had negative EBITDA for three years running',
          'Complex accounting with impenetrable footnotes and CFO far below Net Income',
          'Goodwill exceeded total equity by more than 5x',
        ],
        correctIndex: 2,
        explanation: 'Enron used special purpose entities to hide $30B+ of debt off balance sheet. The key red flags were overly complex accounting, footnotes that were nearly impossible to decipher, and cash from operations far below reported net income.',
      },
      {
        question: 'A company capitalizes $50M of what competitors expense as operating costs. What is the immediate effect on reported financials?',
        options: [
          'Operating expenses increase, reducing EBIT',
          'Assets increase and operating expenses decrease, inflating EBIT',
          'Cash flow improves but net income falls',
          'Goodwill increases by $50M',
        ],
        correctIndex: 1,
        explanation: 'Capitalizing costs moves them to the Balance Sheet as assets rather than expensing them immediately. This understates current-period operating expenses, inflating EBIT and net income — a common form of earnings manipulation.',
      },
    ],
  },

  'ratios-intro': {
    keyTakeaways: [
      'Financial ratios fall into five categories: Profitability, Liquidity, Leverage, Efficiency, and Valuation.',
      'Ratios are meaningless in isolation — always benchmark against the company\'s own history, direct peers, and the industry average.',
      'Ratios allow analysts to compare companies of different sizes by converting absolute numbers into relative metrics.',
      'The choice of ratio depends on the analytical question: liquidity ratios for short-term solvency, leverage ratios for debt risk, profitability ratios for operating performance.',
    ],
    questions: [
      {
        question: 'An analyst calculates a Current Ratio of 1.8x for a company. Without additional context, what can be concluded?',
        options: [
          'The company is in excellent financial health',
          'The company is at risk of bankruptcy',
          'Very little — the ratio must be compared to peers and historical levels to be meaningful',
          'The company has exactly $1.80 of current assets for every dollar of current liabilities',
        ],
        correctIndex: 2,
        explanation: 'As the lesson states, ratios are meaningless in isolation. A 1.8x Current Ratio could be strong or weak depending on the industry — retailers often run below 1.0x while tech companies may exceed 3.0x.',
      },
      {
        question: 'Which ratio category would an analyst use to assess whether a company can survive a short-term cash crunch?',
        options: ['Profitability ratios', 'Leverage ratios', 'Liquidity ratios', 'Valuation multiples'],
        correctIndex: 2,
        explanation: 'Liquidity ratios (Current Ratio, Quick Ratio, Cash Ratio) specifically measure a company\'s ability to meet short-term obligations — directly relevant to survival in a cash crunch.',
      },
      {
        question: 'What are the five categories of financial ratios described in the lesson?',
        options: [
          'Profitability, Liquidity, Leverage, Efficiency, Valuation',
          'Growth, Margins, Solvency, Turnover, Price',
          'Returns, Coverage, Activity, Quality, Market',
          'Income, Balance Sheet, Cash Flow, Market, Credit',
        ],
        correctIndex: 0,
        explanation: 'The lesson defines exactly five categories: Profitability (profit generation), Liquidity (short-term obligations), Leverage (debt levels), Efficiency (asset use), and Valuation (investor pricing).',
      },
    ],
  },

  'profitability-ratios': {
    keyTakeaways: [
      'ROIC (Return on Invested Capital) is the most important return metric: if ROIC exceeds WACC, the company creates value; if ROIC < WACC, it destroys value.',
      'The DuPont formula decomposes ROE into three drivers: Net Margin × Asset Turnover × Equity Multiplier (leverage).',
      'EBITDA Margin is the key operating profitability metric in IB because it removes D&A, interest, and taxes to show core operating leverage.',
      'SaaS companies typically have 70–80% gross margins and 20–30% EBITDA margins; banks and retailers operate on 1–5% net margins but high asset turnover.',
    ],
    questions: [
      {
        question: 'A company has ROIC of 8% and WACC of 11%. What does this imply about the company\'s value creation?',
        options: [
          'The company is creating value because ROIC is positive',
          'The company is destroying value because ROIC is below WACC',
          'The company is creating value because it is generating an 8% return',
          'Cannot be determined without knowing the absolute dollar amounts',
        ],
        correctIndex: 1,
        explanation: 'When ROIC < WACC, each incremental dollar of invested capital generates less return than the cost of that capital — meaning the company is destroying shareholder value on a risk-adjusted basis.',
      },
      {
        question: 'Using the DuPont formula, a company\'s ROE can be increased by which of the following, all else equal?',
        options: [
          'Reducing financial leverage (lower equity multiplier)',
          'Decreasing asset turnover',
          'Increasing the equity multiplier (more debt relative to equity)',
          'Reducing net margin',
        ],
        correctIndex: 2,
        explanation: 'DuPont: ROE = Net Margin × Asset Turnover × Equity Multiplier. Increasing the equity multiplier (using more leverage) mechanically increases ROE, which is why highly leveraged companies can show high ROE despite modest operating performance.',
      },
      {
        question: 'Which profitability metric is most appropriate for comparing operating performance between a US company and a foreign competitor with different tax regimes and debt levels?',
        options: ['Net Margin', 'ROE', 'EBITDA Margin', 'EPS'],
        correctIndex: 2,
        explanation: 'EBITDA Margin removes interest (capital structure/debt levels) and taxes (jurisdiction-specific rates), making it the ideal metric for cross-company and cross-border operating comparisons.',
      },
    ],
  },

  'liquidity-ratios': {
    keyTakeaways: [
      'The Current Ratio (Current Assets / Current Liabilities) measures broad short-term coverage; a ratio of 1.5–2.0x is generally considered healthy.',
      'The Quick Ratio excludes inventory (which may not be quickly liquidated), making it a more conservative liquidity test.',
      'The Cash Ratio (Cash / Current Liabilities) is the most conservative measure and is most relevant for distressed companies where even receivables are uncertain.',
      'In LBO analysis, liquidity is critical because heavy debt service leaves little cushion for operational missteps.',
    ],
    questions: [
      {
        question: 'Company A has Current Assets of $300M (including $80M of inventory) and Current Liabilities of $200M. What is its Quick Ratio?',
        options: ['1.50x', '1.10x', '0.40x', '1.25x'],
        correctIndex: 1,
        explanation: 'Quick Ratio = (Current Assets – Inventory) / Current Liabilities = ($300M – $80M) / $200M = $220M / $200M = 1.10x. Inventory is excluded because it may not be readily convertible to cash.',
      },
      {
        question: 'Why is the Cash Ratio described as the "most conservative" liquidity measure?',
        options: [
          'It uses the smallest numerator — only cash — making it the hardest test to pass',
          'It includes all current assets, providing the broadest coverage measure',
          'It deducts long-term debt from the calculation',
          'It is calculated using only non-current assets',
        ],
        correctIndex: 0,
        explanation: 'The Cash Ratio uses only cash and equivalents in the numerator, excluding receivables and inventory. This makes it the strictest test of immediate payment ability — important when even receivables may be uncollectable.',
      },
      {
        question: 'A Current Ratio of 3.5x might indicate which potential issue, according to the lesson?',
        options: [
          'The company is at high risk of near-term default',
          'The company may be holding excess current assets and deploying capital inefficiently',
          'The company has too much long-term debt',
          'The company\'s receivables collection is too slow',
        ],
        correctIndex: 1,
        explanation: 'The lesson notes that a ratio "too high may indicate inefficient capital use." Excess cash or inventory sitting idle represents capital that could be returned to shareholders or deployed more productively.',
      },
    ],
  },

  'leverage-ratios': {
    keyTakeaways: [
      'Net Debt / EBITDA is the most common leverage metric in IB. Investment-grade companies are typically below 2.0x; leveraged/LBO companies run at 4–6x+.',
      'Interest Coverage Ratio (EBIT / Interest Expense) measures debt service capacity; below 2.0x is considered distressed territory.',
      'Net Debt = Total Debt – Cash, reflecting the debt that would remain if the company used all its cash to repay borrowings.',
      'Fixed Charge Coverage (FCCR) expands coverage analysis to include lease payments, which are a contractual obligation similar to interest.',
    ],
    questions: [
      {
        question: 'A company has $400M total debt, $50M cash, and $100M EBITDA. What is its Net Leverage ratio?',
        options: ['4.0x', '3.5x', '4.5x', '2.0x'],
        correctIndex: 1,
        explanation: 'Net Debt = $400M – $50M = $350M. Net Leverage = $350M / $100M EBITDA = 3.5x. Subtracting cash from gross debt reflects that the company could theoretically use cash to partially repay debt.',
      },
      {
        question: 'A company has EBIT of $60M and Interest Expense of $35M. How would you characterize its financial risk based on the lesson\'s benchmarks?',
        options: [
          'Very safe — coverage is well above 3.0x',
          'Borderline — coverage is right at the safe threshold',
          'Distressed — coverage is below 2.0x',
          'Cannot be assessed without knowing total debt',
        ],
        correctIndex: 2,
        explanation: 'Interest Coverage = EBIT / Interest = $60M / $35M = 1.71x. The lesson states that below 2.0x is "distressed territory," indicating significant risk of being unable to service debt from operating income.',
      },
      {
        question: 'Using the lesson\'s example ($100M EBITDA, $400M debt, $20M cash), what is Net Debt / EBITDA?',
        options: ['4.0x', '3.8x', '3.6x', '4.2x'],
        correctIndex: 1,
        explanation: 'Net Debt = $400M – $20M = $380M. Net Leverage = $380M / $100M = 3.8x. This matches the example in the lesson exactly.',
      },
    ],
  },

  'efficiency-ratios': {
    keyTakeaways: [
      'Days Sales Outstanding (DSO) measures how quickly a company collects cash; rising DSO may signal customers struggling to pay.',
      'Days Payable Outstanding (DPO) measures how long the company delays paying suppliers; higher DPO is favorable as it preserves cash.',
      'The Cash Conversion Cycle (CCC = DSO + DIO – DPO) measures how long cash is tied up in operations; a negative CCC (like Amazon) is a competitive advantage.',
      'Capital-light businesses (software, services) have high asset turnover; capital-intensive businesses (manufacturing, utilities) have low asset turnover.',
    ],
    questions: [
      {
        question: 'Company X has Accounts Receivable of $50M and annual Revenue of $365M. What is its DSO?',
        options: ['50 days', '73 days', '7.3 days', '36.5 days'],
        correctIndex: 0,
        explanation: 'DSO = (A/R / Revenue) × 365 = ($50M / $365M) × 365 = 50 days. This means the company takes 50 days on average to collect cash after a sale.',
      },
      {
        question: 'Amazon\'s Cash Conversion Cycle is famously negative. What does this mean for its business model?',
        options: [
          'Amazon collects cash from customers before it pays suppliers, effectively receiving free financing',
          'Amazon has very slow inventory turnover',
          'Amazon\'s receivables collection is faster than its payables payment only',
          'Amazon operates at a net loss on a cash basis',
        ],
        correctIndex: 0,
        explanation: 'A negative CCC means Amazon receives cash from customers (short DSO) before it must pay suppliers (long DPO), and inventory turns quickly (low DIO). This gives Amazon interest-free financing from its own operating cycle.',
      },
      {
        question: 'A company increases its DPO from 30 days to 45 days. All else equal, what is the cash flow impact?',
        options: [
          'Negative — the company is paying bills more slowly, harming cash flow',
          'Positive — delaying payments to suppliers increases Accounts Payable, a source of cash',
          'Neutral — DPO changes do not affect cash flow',
          'Negative — increased DPO increases the Cash Conversion Cycle',
        ],
        correctIndex: 1,
        explanation: 'An increase in DPO means the company is holding onto cash longer before paying suppliers. This increases Accounts Payable, which is a source of cash and reduces the CCC.',
      },
    ],
  },

  'valuation-multiples': {
    keyTakeaways: [
      'Enterprise Value (EV) represents the total value to ALL capital providers: EV = Equity Value + Net Debt + Minority Interest + Preferred Stock.',
      'EV multiples (EV/EBITDA, EV/Revenue) are used when comparing companies with different capital structures; equity multiples (P/E) focus on per-share economics.',
      'EV/EBITDA of 8–12x is typical across most industries; high-growth companies command premium multiples on EV/Revenue.',
      'If a company has $100M EBITDA and trades at 10x EV/EBITDA, its EV = $1B; subtracting $200M net debt gives $800M equity value.',
    ],
    questions: [
      {
        question: 'A company has a market cap of $500M, $150M of total debt, and $50M of cash. What is its Enterprise Value?',
        options: ['$500M', '$600M', '$650M', '$450M'],
        correctIndex: 1,
        explanation: 'EV = Equity Value + Net Debt = $500M + ($150M – $50M) = $500M + $100M = $600M. EV represents the total cost to acquire the business including assumption of net debt.',
      },
      {
        question: 'Why should EV multiples (e.g., EV/EBITDA) be preferred over equity multiples (e.g., P/E) when comparing two companies with very different capital structures?',
        options: [
          'EV multiples are always higher and therefore more conservative',
          'EV multiples are capital-structure-neutral, eliminating the distortion of different debt levels on earnings',
          'P/E ratios cannot be calculated for companies with net losses',
          'EV multiples are required by GAAP for public disclosures',
        ],
        correctIndex: 1,
        explanation: 'EV is the value to all capital providers, and EBITDA is pre-interest. This makes EV/EBITDA unaffected by leverage differences. P/E is after interest, so a more leveraged company will show a lower P/E even with identical operating performance.',
      },
      {
        question: 'A pre-revenue biotech company would most likely be valued using which multiple?',
        options: ['EV/EBITDA', 'P/E', 'EV/Revenue', 'Price/Book'],
        correctIndex: 2,
        explanation: 'Pre-revenue or pre-profit companies have no EBITDA or earnings to apply multiples to. EV/Revenue (or pipeline-based valuation) is used for early-stage companies where revenue is the most meaningful comparable metric.',
      },
    ],
  },

  'trend-analysis': {
    keyTakeaways: [
      'CAGR (Compound Annual Growth Rate) smooths multi-year growth into a single annualized rate: CAGR = (End/Begin)^(1/n) – 1.',
      'LTM (Last Twelve Months) is trailing performance; NTM (Next Twelve Months) uses forward estimates and is often more relevant for high-growth companies.',
      'Peer benchmarking requires selecting 5–10 comparable companies with similar industry, size, and business model, then comparing growth, margins, leverage, and multiples.',
      'The Football Field chart is a standard IB deliverable that summarizes valuation ranges from multiple methodologies side by side.',
    ],
    questions: [
      {
        question: 'A company\'s revenue was $100M in Year 0 and $133M in Year 3. What is the approximate CAGR?',
        options: ['11.0%', '10.0%', '7.3%', '33.0%'],
        correctIndex: 1,
        explanation: 'CAGR = ($133M / $100M)^(1/3) – 1 = (1.33)^(0.333) – 1 ≈ 1.10 – 1 = 10.0%. The CAGR captures the smooth annual growth rate implicit in going from $100M to $133M over three years.',
      },
      {
        question: 'Why does the lesson warn that CAGR can be misleading for certain businesses?',
        options: [
          'CAGR ignores inflation adjustments',
          'CAGR smooths out year-by-year variance and can hide anomaly years in lumpy businesses',
          'CAGR double-counts compound growth',
          'CAGR is only valid for periods of exactly 5 or 10 years',
        ],
        correctIndex: 1,
        explanation: 'CAGR presents a smooth average that can mask significant year-to-year volatility. A business might have had one exceptional year followed by decline, and the CAGR would make it look like steady growth.',
      },
      {
        question: 'In an M&A pitch or fairness opinion, the Football Field chart serves what purpose?',
        options: [
          'It shows the company\'s revenue growth over multiple years',
          'It summarizes valuation ranges from multiple methodologies side by side to provide a triangulated view of value',
          'It compares the target company to all public peers on a single metric',
          'It illustrates the deal timeline from mandate to close',
        ],
        correctIndex: 1,
        explanation: 'The Football Field chart is a standard IB output that displays valuation ranges from different methodologies (DCF, trading comps, precedent transactions) as horizontal bars, allowing clients to see a full range of potential values.',
      },
    ],
  },

  'valuation-intro': {
    keyTakeaways: [
      'The three core valuation methods are: Trading Comps (market-based), Precedent Transactions (deal-based), and DCF (intrinsic/cash flow-based).',
      'DCF is intrinsic valuation; comps and precedents are relative valuation — both perspectives are necessary for a complete analysis.',
      'Control premium (typically 20–40%) explains why precedent transactions show higher multiples than trading comps — acquirers pay extra to gain control.',
      'No single valuation method is "correct" — the job is to triangulate a range using multiple methods and develop a thesis for where the company should fall.',
    ],
    questions: [
      {
        question: 'Trading comps show a company should be valued at 9x EV/EBITDA, while precedent transactions show 12x. What best explains the 3x difference?',
        options: [
          'The precedent transactions are from a different industry and are not relevant',
          'The control premium — acquirers pay a premium over the trading price to gain control of the business',
          'Trading comps include synergies while precedents do not',
          'The DCF would show an even higher multiple than precedent transactions',
        ],
        correctIndex: 1,
        explanation: 'The lesson specifically notes that the difference between trading comps and precedent transaction multiples (~3x in the example) represents the approximate control premium that acquirers pay for the right to control and integrate a business.',
      },
      {
        question: 'Which valuation method is considered "intrinsic" rather than "relative"?',
        options: ['Trading Comps', 'Precedent Transactions', 'DCF', 'LBO Analysis'],
        correctIndex: 2,
        explanation: 'DCF is intrinsic valuation — it derives value from the company\'s own projected cash flows independent of how the market currently prices peers. Comps and precedents are relative, anchoring value to current market or deal pricing.',
      },
      {
        question: 'A banker presents three valuation methodologies implying $40–$45/share (DCF), $35–$42/share (comps), and $44–$50/share (precedents). What is the most appropriate conclusion?',
        options: [
          'The company is worth exactly $44/share since that is the midpoint of all ranges',
          'The DCF is wrong because it differs from precedents',
          'A fair value range of approximately $40–$50/share with the $40–$45 overlap being most defensible',
          'Only the precedent transactions are relevant for an M&A transaction',
        ],
        correctIndex: 2,
        explanation: 'The lesson emphasizes triangulating a range from multiple methods. The full spread sets the floor and ceiling, while the overlap zone across methodologies represents the most defensible central range.',
      },
    ],
  },

  'comps-analysis': {
    keyTakeaways: [
      'Trading comps value a company based on how similar public companies are priced today, using multiples like EV/EBITDA, EV/Revenue, and P/E.',
      'Selecting the right comparable companies is the most subjective and important step — look for similar business model, end markets, size, geography, and growth/margin profile.',
      'Always use both LTM (trailing) and NTM (forward) multiples; forward multiples capture growth expectations and are often more relevant for high-growth companies.',
      'Target Equity Value = (Target EBITDA × Median EV/EBITDA Multiple) – Net Debt.',
    ],
    questions: [
      {
        question: 'From the lesson\'s comps table, Companies A, B, and C trade at EV/EBITDA multiples of 10.0x, 11.3x, and 10.0x. What is the median multiple?',
        options: ['10.4x', '10.0x', '11.3x', '10.8x'],
        correctIndex: 1,
        explanation: 'Sorting the three multiples: 10.0x, 10.0x, 11.3x. The median (middle value) is 10.0x. The median is preferred over the mean in comps because it is less sensitive to outliers.',
      },
      {
        question: 'A target company has $50M of EBITDA and $100M of net debt. Using a median EV/EBITDA of 10.0x, what is the implied equity value?',
        options: ['$500M', '$400M', '$600M', '$350M'],
        correctIndex: 1,
        explanation: 'Target EV = $50M × 10.0x = $500M. Target Equity Value = EV – Net Debt = $500M – $100M = $400M.',
      },
      {
        question: 'Why are forward (NTM) multiples particularly important for high-growth companies?',
        options: [
          'NTM multiples are always lower, making the company look cheaper',
          'NTM multiples reflect growth expectations and show what investors are paying for future earnings, which matters more for high-growth companies',
          'NTM multiples are audited and therefore more reliable than LTM',
          'High-growth companies do not have LTM EBITDA, so NTM must be used',
        ],
        correctIndex: 1,
        explanation: 'For high-growth companies, today\'s earnings understate future earning power. NTM multiples show what the market is paying for next year\'s (higher) earnings, making them more relevant for comparing high-growth businesses.',
      },
    ],
  },

  'precedent-transactions': {
    keyTakeaways: [
      'Precedent transactions show what acquirers historically paid to acquire similar businesses, including control premiums — making them most relevant for M&A sell-side advice.',
      'Deal comps typically show higher multiples than trading comps because they include the control premium (20–40%) and reflect synergy value that strategic buyers capture.',
      'Key data sources include Bloomberg, CapIQ, Refinitiv deal databases, and SEC filings (S-4s and proxy statements) for detailed deal terms.',
      'Filter precedents to the last 3–5 years in the same industry; older transactions may reflect different market conditions and are less relevant.',
    ],
    questions: [
      {
        question: 'If trading comps show 9–11x EV/EBITDA and precedent transactions show 12–14x, what does the approximate 3x difference represent?',
        options: [
          'A modeling error in the comps analysis',
          'The control premium paid by acquirers for the right to control and integrate the business',
          'The synergies that the target will generate on a standalone basis',
          'The difference between LTM and NTM multiples',
        ],
        correctIndex: 1,
        explanation: 'The lesson explicitly states that this difference "represents the approximate control premium." Acquirers pay above the trading price to gain control and capture synergies not available to minority public market investors.',
      },
      {
        question: 'Which SEC filing type provides the most detailed information about transaction terms in a precedent deal?',
        options: [
          '10-K (Annual Report)',
          'S-4 or proxy statement filed in connection with the deal',
          '8-K announcing the deal',
          '10-Q for the quarter of the transaction',
        ],
        correctIndex: 1,
        explanation: 'S-4 filings (registration statements for stock deals) and proxy statements contain detailed disclosures including fairness opinions, financial projections, and negotiation history — the richest source for precedent transaction analysis.',
      },
      {
        question: 'When advising a seller in an M&A process, why are precedent transactions more relevant than trading comps?',
        options: [
          'Precedent transactions are always more recent and therefore more accurate',
          'Precedents show real clearing prices in actual auction processes including control premiums, reflecting what buyers actually paid',
          'Trading comps require more complex calculation and are less reliable',
          'Precedents use NTM estimates while comps use LTM, making precedents more forward-looking',
        ],
        correctIndex: 1,
        explanation: 'Precedent transactions reflect actual negotiated prices in competitive sale processes including control premiums and synergy payments — directly analogous to what the seller should expect. Trading comps reflect minority market pricing without a control premium.',
      },
    ],
  },

  'dcf-fundamentals': {
    keyTakeaways: [
      'DCF values a company by discounting projected future Unlevered Free Cash Flows (UFCF) at the WACC, then adding the present value of a Terminal Value.',
      'UFCF = EBIT × (1 – Tax Rate) + D&A – CapEx – ΔNWC — the cash available to all capital providers before financing effects.',
      'Terminal Value typically represents 60–80% of total DCF value, so small changes in WACC or terminal growth assumptions have enormous valuation impact.',
      'The two Terminal Value methods are the Gordon Growth Model (perpetuity growth rate of ~2–3%) and the Exit Multiple Method (apply a peer multiple to final-year EBITDA).',
    ],
    questions: [
      {
        question: 'A company has EBIT of $100M, a 25% tax rate, D&A of $20M, CapEx of $30M, and no change in NWC. What is its Unlevered Free Cash Flow?',
        options: ['$65M', '$90M', '$70M', '$75M'],
        correctIndex: 0,
        explanation: 'UFCF = EBIT × (1 – t) + D&A – CapEx – ΔNWC = $100M × 0.75 + $20M – $30M – $0 = $75M + $20M – $30M = $65M.',
      },
      {
        question: 'If Terminal Value represents 70% of a DCF\'s total value, what does this imply for sensitivity analysis?',
        options: [
          'Sensitivity analysis is unnecessary since the near-term projections are well-defined',
          'Small changes in WACC and terminal growth rate will have an outsized effect on total valuation',
          'The DCF is highly accurate because most value comes from the stable terminal period',
          'The company should be valued using only comparable company analysis instead',
        ],
        correctIndex: 1,
        explanation: 'When 60–80% of value lies in the Terminal Value, modest changes to the WACC or terminal growth rate (key TV inputs) create very large swings in total valuation — making sensitivity analysis essential.',
      },
      {
        question: 'A DCF projects $50M of UFCF in the final forecast year. Using the Gordon Growth Model with WACC of 9% and perpetuity growth of 3%, what is the Terminal Value?',
        options: ['$556M', '$833M', '$858M', '$500M'],
        correctIndex: 2,
        explanation: 'TV = FCF_n × (1 + g) / (WACC – g) = $50M × 1.03 / (0.09 – 0.03) = $51.5M / 0.06 = $858M. The formula grows the terminal year FCF by the growth rate before dividing by the spread.',
      },
    ],
  },

  'building-dcf': {
    keyTakeaways: [
      'A DCF has six steps: project revenue, project EBITDA margin, calculate UFCF, calculate WACC, compute Terminal Value, and bridge to equity value per share.',
      'Revenue projections should be driver-based (volume × price or segment build-up), using analyst consensus, historical trends, and management guidance.',
      'Both Terminal Value methods (Perpetuity Growth and Exit Multiple) should broadly agree; a large divergence indicates an error.',
      'A 2-way sensitivity table (WACC vs. terminal growth or exit multiple) showing implied share prices is a required output of any professional DCF.',
    ],
    questions: [
      {
        question: 'What is the final step in bridging from Enterprise Value to equity value per share?',
        options: [
          'Divide Enterprise Value by the number of shares outstanding',
          'Subtract net debt from EV to get equity value, then divide by diluted shares outstanding',
          'Add net debt to EV to get equity value, then divide by diluted shares outstanding',
          'Multiply EV by the WACC to get the required return for equity holders',
        ],
        correctIndex: 1,
        explanation: 'Equity Value = Enterprise Value – Net Debt. Per share price = Equity Value / Diluted Shares Outstanding. Using diluted shares (including options and convertibles) is critical for an accurate per-share calculation.',
      },
      {
        question: 'A DCF\'s Perpetuity Growth method implies a Terminal Value of $2.0B, while the Exit Multiple method implies $1.5B. What should the analyst do?',
        options: [
          'Use only the higher value to present the most optimistic case',
          'Average the two methods automatically',
          'Investigate the divergence — a large gap suggests an error in assumptions or inconsistent inputs',
          'Discard the Exit Multiple method as it is less theoretically sound',
        ],
        correctIndex: 2,
        explanation: 'The lesson states the two methods "should broadly agree; a large divergence means an error somewhere." A 33% gap warrants checking whether the exit multiple is consistent with the growth rate implied by the perpetuity growth assumption.',
      },
      {
        question: 'Why does the lesson recommend a driver-based revenue model (e.g., Subscribers × ARPU) rather than a simple flat growth percentage?',
        options: [
          'GAAP requires at least two methods for revenue forecasting',
          'Driver-based models are more defensible and allow independent flexing of volume and pricing assumptions',
          'Flat growth percentages are not permitted in DCF models used for M&A',
          'Analyst consensus is only available in driver format',
        ],
        correctIndex: 1,
        explanation: 'Driver-based models (Units × Price, Subscribers × ARPU) separate the business\'s key levers, making assumptions more defensible and enabling more insightful scenario analysis than a black-box growth rate.',
      },
    ],
  },

  'wacc': {
    keyTakeaways: [
      'WACC = (E/V) × Re + (D/V) × Rd × (1 – t), where E/V and D/V are the target capital structure weights.',
      'Cost of Equity is calculated via CAPM: Re = Rf + β × (Rm – Rf), using the risk-free rate, beta, and equity risk premium (~5–6% historically).',
      'Beta must be unlevered from each comparable company and then re-levered at the target company\'s capital structure to remove capital structure distortions.',
      'Cost of debt uses the yield to maturity on existing debt; interest is tax-deductible, so the after-tax cost = Rd × (1 – tax rate).',
    ],
    questions: [
      {
        question: 'Using the lesson\'s example (Rf = 4.5%, β = 1.2, ERP = 5.5%), what is the Cost of Equity?',
        options: ['10.0%', '11.1%', '9.6%', '12.0%'],
        correctIndex: 1,
        explanation: 'Re = Rf + β × ERP = 4.5% + 1.2 × 5.5% = 4.5% + 6.6% = 11.1%, which matches the lesson\'s worked example exactly.',
      },
      {
        question: 'Why is beta "unlevered" before averaging across peers and then "re-levered" at the target\'s capital structure?',
        options: [
          'To convert beta from a monthly to an annual figure',
          'To remove the effect of each peer\'s different debt level, enabling a pure comparison of business risk, then re-adding the target\'s own financial risk',
          'To adjust for different tax rates across the peer group',
          'Because levered beta is not available in financial databases',
        ],
        correctIndex: 1,
        explanation: 'Beta reflects both business risk and financial risk. Peers with different leverage levels have artificially higher or lower betas. Unlevering removes the leverage effect; re-levering at the target\'s structure applies the correct financial risk to the pure business risk beta.',
      },
      {
        question: 'A company\'s debt has a yield to maturity of 7% and its tax rate is 30%. What is the after-tax cost of debt to use in WACC?',
        options: ['7.0%', '4.9%', '2.1%', '5.5%'],
        correctIndex: 1,
        explanation: 'After-tax cost of debt = Rd × (1 – t) = 7.0% × (1 – 0.30) = 7.0% × 0.70 = 4.9%. The tax shield on interest reduces the true economic cost of debt financing.',
      },
    ],
  },

  'sensitivity-analysis': {
    keyTakeaways: [
      'Sensitivity analysis tests how valuation changes as key assumptions vary; every professional model must include sensitivity tables.',
      'The standard DCF sensitivity table varies WACC across columns and terminal growth rate across rows, producing a matrix of implied share prices.',
      'Scenario analysis builds three cases — Base, Bull, and Bear — each with a self-consistent set of assumptions rather than just changing one variable.',
      'Running both a WACC/growth sensitivity AND a revenue/margin sensitivity captures macro risk and operating risk independently.',
    ],
    questions: [
      {
        question: 'From the lesson\'s sensitivity table, at WACC of 9% and terminal growth of 2.5%, the implied share price is $48. If WACC increases to 10%, what happens to the implied share price?',
        options: [
          'It increases, as higher WACC means investors require more return',
          'It decreases to $42, as higher discount rates reduce the present value of future cash flows',
          'It stays the same — WACC does not affect terminal value',
          'It increases to $55 due to the tax shield effect',
        ],
        correctIndex: 1,
        explanation: 'Higher WACC increases the discount rate applied to future cash flows, reducing their present value and therefore the implied share price. From the lesson\'s table, WACC 9%/g 2.5% = $48 and WACC 10%/g 2.5% = $42.',
      },
      {
        question: 'What distinguishes scenario analysis from a sensitivity table?',
        options: [
          'Scenario analysis changes only one variable at a time; sensitivity tables change multiple variables simultaneously',
          'Scenario analysis builds holistic self-consistent cases (Base/Bull/Bear) changing multiple assumptions together; sensitivity tables vary one or two inputs in isolation',
          'Sensitivity tables are only used for DCF; scenario analysis applies to all valuation methods',
          'There is no meaningful difference — they are interchangeable terms',
        ],
        correctIndex: 1,
        explanation: 'A sensitivity table mechanically varies one or two inputs while holding everything else constant. Scenario analysis constructs complete narratives (e.g., a recession scenario changes revenue, margins, and WACC together) for a more realistic stress test.',
      },
      {
        question: 'Why does the lesson recommend running BOTH a WACC/growth sensitivity AND a revenue/margin sensitivity?',
        options: [
          'Regulatory requirements mandate two sensitivity analyses for public company valuations',
          'The two tables together capture both macro/discount rate risk and company-specific operating risk',
          'Running two tables doubles the accuracy of the valuation',
          'One table is for equity investors and one is for debt investors',
        ],
        correctIndex: 1,
        explanation: 'WACC and terminal growth are macro inputs driven by market conditions and long-run assumptions. Revenue and margin are company-specific operating inputs. Testing both independently gives a complete picture of where valuation could move under different types of risk.',
      },
    ],
  },

  'modeling-best-practices': {
    keyTakeaways: [
      'The universal color convention is inputs in blue, formulas in black — never mix hardcodes with formulas in the same cell.',
      'All hardcoded assumptions should live in a separate "Assumptions" tab; never bury them inside formulas across the model.',
      'Model architecture follows a standard order: IS → BS → CFS → Supporting Schedules → DCF/Valuation → Sensitivity → Output Summary.',
      'Build left-to-right (historical periods first, then projections) and always stress-test with a 20% revenue decline to ensure the model holds.',
    ],
    questions: [
      {
        question: 'According to the lesson\'s golden rules, where should hardcoded assumption numbers live in a financial model?',
        options: [
          'Directly in the formula cells throughout the model for convenience',
          'In a separate "Assumptions" tab, clearly labeled and separated from formula-driven cells',
          'In the model\'s header row at the top of each sheet',
          'In comments attached to the relevant cells',
        ],
        correctIndex: 1,
        explanation: 'The lesson explicitly states "Hardcodes go in a separate Assumptions tab." This ensures assumptions are visible, auditable, and easy to change — rather than hidden inside formulas scattered across the model.',
      },
      {
        question: 'What is the purpose of an error trap in a financial model (e.g., a cell that turns red if the balance sheet does not balance)?',
        options: [
          'It prevents the model from being saved if there are errors',
          'It provides a real-time visual integrity check, immediately flagging when a link or formula breaks the model\'s internal consistency',
          'It automatically corrects errors in the underlying formulas',
          'It is required by the SEC for models used in fairness opinions',
        ],
        correctIndex: 1,
        explanation: 'Error traps are visual checks — conditional formatting that turns a cell red when a key equality fails (e.g., BS does not balance). They allow analysts to immediately see when a model has broken rather than discovering errors later in a presentation.',
      },
      {
        question: 'The lesson states models should be built "left-to-right." What does this mean in practice?',
        options: [
          'Text labels should always appear on the left side of each row',
          'Historical periods should be built and validated before adding projection columns',
          'The Income Statement should be placed to the left of the Balance Sheet on screen',
          'Input assumptions should be on the left tab and outputs on the right tab',
        ],
        correctIndex: 1,
        explanation: 'Building historical periods first allows the modeler to validate that the model architecture correctly replicates actual reported financials before projecting forward. This structural discipline catches linking errors early.',
      },
    ],
  },

  'income-statement-model': {
    keyTakeaways: [
      'Revenue should be built from drivers (Units × Price, Subscribers × ARPU) rather than a flat growth percentage — driver-based models are more defensible and insightful.',
      'SG&A and R&D are typically modeled as a % of revenue, which captures operating leverage as the company scales.',
      'D&A flows from the PP&E schedule (prior period PP&E + CapEx – disposals), not as a standalone assumption.',
      'Interest expense should be calculated on the beginning debt balance × interest rate to avoid circular reference issues in simple models.',
    ],
    questions: [
      {
        question: 'A SaaS company has 10,000 subscribers paying $200/month ARPU. What is the proper driver-based annual revenue?',
        options: [
          '$2,000,000 with 10% growth applied each year',
          'Subscribers × ARPU × 12 = 10,000 × $200 × 12 = $24M',
          'Market Size × Market Share %',
          'Prior year revenue × (1 + growth rate)',
        ],
        correctIndex: 1,
        explanation: 'The lesson specifically uses "Subscribers × ARPU" as the SaaS revenue driver example. Building Revenue = Subscribers × ARPU × 12 allows the analyst to separately flex subscriber growth and pricing assumptions.',
      },
      {
        question: 'Why does the lesson recommend using the beginning debt balance (rather than average) for interest calculations in simpler models?',
        options: [
          'GAAP requires beginning balance interest calculations',
          'Using average balance creates a circular reference: interest affects net income, which feeds retained earnings, which affects the ending debt balance used in the average',
          'It produces a more conservative (higher) interest expense estimate',
          'It simplifies the debt schedule by eliminating amortization',
        ],
        correctIndex: 1,
        explanation: 'Using beginning + ending average for interest creates a circularity: ending debt depends on net income (via retained earnings), but net income depends on interest, which depends on ending debt. Using beginning balance only breaks this loop in simpler models.',
      },
      {
        question: 'A company has $200M beginning PP&E, $30M CapEx, $20M D&A, and no disposals. What is ending PP&E?',
        options: ['$250M', '$210M', '$220M', '$230M'],
        correctIndex: 1,
        explanation: 'Ending PP&E = Beginning PP&E + CapEx – D&A – Disposals = $200M + $30M – $20M – $0 = $210M. D&A reduces the net book value of PP&E each period.',
      },
    ],
  },

  'balance-sheet-model': {
    keyTakeaways: [
      'Working capital line items are driven by efficiency ratio assumptions: A/R = (DSO / 365) × Revenue; Inventory = (DIO / 365) × COGS; A/P = (DPO / 365) × COGS.',
      'PP&E rolls forward as: Ending PP&E = Beginning PP&E + CapEx – D&A – Disposals.',
      'Retained Earnings = Prior RE + Net Income – Dividends, directly linking the Balance Sheet to the Income Statement.',
      'Cash is typically the "plug" — it is the final item that makes the Balance Sheet balance, driven by the ending cash from the Cash Flow Statement.',
    ],
    questions: [
      {
        question: 'A company has annual Revenue of $365M and maintains 45 days of Accounts Receivable (DSO = 45). What is the modeled A/R balance?',
        options: ['$45M', '$50M', '$8.1M', '$365M'],
        correctIndex: 0,
        explanation: 'A/R = (DSO / 365) × Revenue = (45 / 365) × $365M = $45M. The DSO/365 ratio converts the day count to a fraction of annual revenue.',
      },
      {
        question: 'Why is cash described as the "balancing item" or "plug" in the balance sheet model?',
        options: [
          'Cash is always the largest asset and therefore dominates the balance',
          'After modeling all other assets and liabilities, cash is what makes Assets = Liabilities + Equity, with its change driven by the CFS',
          'Cash is hard-coded as an assumption and therefore does not need a formula',
          'Auditors require cash to be separately reconciled as a control',
        ],
        correctIndex: 1,
        explanation: 'Cash is the last item modeled — it equals whatever is needed to make the Balance Sheet balance, with its change driven entirely by the net of CFO + CFI + CFF from the Cash Flow Statement.',
      },
      {
        question: 'A model\'s check row shows "Total Assets – Total Liabilities – Equity = $5M" when it should be zero. What does this indicate?',
        options: [
          'The company has $5M more assets than claimed in its filings',
          'There is a modeling error — a link is broken, a sign is wrong, or a line item is missing from a subtotal',
          'The model needs a $5M cash adjustment to balance',
          'This is normal rounding from the working capital schedule',
        ],
        correctIndex: 1,
        explanation: 'The balance sheet must always equal zero on the check (Assets – Liabilities – Equity). Any non-zero value indicates a formula error, missing link, or sign error somewhere in the model that must be found and corrected.',
      },
    ],
  },

  'cash-flow-model': {
    keyTakeaways: [
      'The modeled CFS uses the indirect method: Net Income → add D&A → adjust for ΔNWC → = CFO; then subtract CapEx for CFI; then debt/equity flows for CFF.',
      'ΔNWC = Δ(Current Assets ex-cash) – Δ(Current Liabilities ex-debt); an increase in NWC is a cash outflow (negative).',
      'Net Change in Cash = CFO + CFI + CFF, and this ending cash must match the cash balance on the Balance Sheet.',
      'CapEx is typically modeled as % of revenue or an absolute assumption pulled from management guidance or peer benchmarking.',
    ],
    questions: [
      {
        question: 'Accounts Payable increases by $15M during the period. How does this appear in the Cash Flow Statement?',
        options: [
          'As a $15M cash outflow in Operating Activities',
          'As a $15M cash inflow in Operating Activities — an increase in payables is a source of cash',
          'As a $15M cash outflow in Financing Activities',
          'It does not appear on the Cash Flow Statement',
        ],
        correctIndex: 1,
        explanation: 'An increase in Accounts Payable means the company has delayed cash payments to suppliers — a source of cash. It adds to CFO in the working capital adjustments section of the indirect method CFS.',
      },
      {
        question: 'A company\'s CFO is $80M, CFI is –$50M, and CFF is –$20M. What is the net change in cash?',
        options: ['+$150M', '+$10M', '–$10M', '+$50M'],
        correctIndex: 1,
        explanation: 'Net Change in Cash = CFO + CFI + CFF = $80M + (–$50M) + (–$20M) = +$10M. This $10M increase must be reflected in the ending cash balance on the Balance Sheet.',
      },
      {
        question: 'In the Cash Flow model, how is the Change in Working Capital (ΔNWC) correctly calculated?',
        options: [
          'Net Income minus Capital Expenditures',
          'Δ(Current Assets excluding cash) – Δ(Current Liabilities excluding debt)',
          'Ending NWC minus Beginning NWC, where NWC = Total Assets – Total Liabilities',
          'Accounts Receivable days divided by 365',
        ],
        correctIndex: 1,
        explanation: 'ΔNWC = Δ(CA ex-cash) – Δ(CL ex-debt). Cash is excluded because it IS the output of the CFS, and debt is excluded because it sits in the Financing section. This captures only operational working capital movements.',
      },
    ],
  },

  'linking-statements': {
    keyTakeaways: [
      'The fully integrated 3-statement model is the foundation of all IB modeling — DCF, LBO, and M&A models are all built on top of it.',
      'The eight critical links include: Net Income → CFS and RE; D&A → CFS add-back and PP&E reduction; CapEx → PP&E increase; Ending Cash → Balance Sheet cash.',
      'Circularity arises when interest is calculated on average debt (beginning + ending), creating a loop through net income → retained earnings → equity → capital structure → debt → interest.',
      'Always build and verify historical periods against reported financials before adding projections — this validates the model\'s linking structure.',
    ],
    questions: [
      {
        question: 'Which of the following is NOT listed as one of the eight critical links in the lesson\'s checklist?',
        options: [
          'Net Income (IS) → Retained Earnings (BS)',
          'CapEx (CFS) → increases PP&E (BS)',
          'Revenue (IS) → Accounts Receivable (BS)',
          'Ending cash (CFS) → equals cash on BS',
        ],
        correctIndex: 2,
        explanation: 'The lesson\'s critical links checklist covers net income, D&A, CapEx, WC changes, debt issuance/repayment, ending cash, and tax payable. Revenue → A/R is a working capital schedule relationship but is not in the eight enumerated critical links.',
      },
      {
        question: 'Why does using average debt balance for interest calculation create a circular reference?',
        options: [
          'Because ending debt depends on the debt schedule, which depends on cash, which depends on net income, which depends on interest, which depends on ending debt',
          'Because average balance calculations are not allowed under GAAP',
          'Because it requires Excel to perform division, which creates iteration errors',
          'Because the debt schedule and interest expense are on different worksheets',
        ],
        correctIndex: 0,
        explanation: 'The circular chain is: interest expense → net income → retained earnings → equity → capital structure → ending debt → average debt → interest expense. Excel must iterate to solve this loop.',
      },
      {
        question: 'What is the primary purpose of building and verifying historical periods before adding projection columns?',
        options: [
          'To satisfy SEC disclosure requirements for projected financial models',
          'To validate the model\'s linking architecture by confirming it correctly replicates actual reported financials',
          'To give the model a professional appearance with populated historical data',
          'To comply with IFRS requirement 7 for prospective financial statements',
        ],
        correctIndex: 1,
        explanation: 'If the model cannot match historical actuals, its formulas and links are wrong. Building and verifying historical periods is a structural test that gives confidence the projections will be computed correctly.',
      },
    ],
  },

  'assumptions-drivers': {
    keyTakeaways: [
      'Revenue assumptions should be sourced from management guidance, analyst consensus, historical CAGR, and bottom-up market size × market share analysis.',
      'Margin assumptions are benchmarked against peer company margins, the company\'s own historical trends, management targets, and cost structure analysis.',
      'CapEx is split into maintenance (~100% of D&A) and growth CapEx (benchmarked against peer CapEx/Revenue intensity).',
      'Every assumption must be documented with a source in a separate tab — in a live deal, every number must be defensible to the client or MD.',
    ],
    questions: [
      {
        question: 'A banker is building a model for a private company. Which revenue assumption source is LEAST defensible?',
        options: [
          'Management guidance from the CEO\'s investor presentation',
          'Bottom-up market size × market share analysis',
          'Applying the public market average growth rate without company-specific adjustment',
          'Historical revenue CAGR with cyclical adjustments',
        ],
        correctIndex: 2,
        explanation: 'Applying the public market average without analysis ignores the specific company\'s competitive position, growth drivers, and market dynamics. It is the least defensible approach because it lacks company-specific justification.',
      },
      {
        question: 'A company\'s D&A is $40M/year. What is an appropriate maintenance CapEx assumption according to the lesson?',
        options: ['$10M (25% of D&A)', '$40M (~100% of D&A)', '$80M (200% of D&A)', '$20M (50% of D&A)'],
        correctIndex: 1,
        explanation: 'The lesson states "Maintenance CapEx: % of D&A (~100% for maintenance only)." This reflects the idea that maintenance CapEx replaces assets at roughly the rate they depreciate, keeping productive capacity constant.',
      },
      {
        question: 'Why does the lesson emphasize documenting every assumption with a source in a separate tab?',
        options: [
          'Because GAAP requires footnote disclosure of all model assumptions',
          'Because every number must be defensible to the client or MD in a live deal, and undocumented assumptions cannot be justified',
          'Because models without documented sources are automatically rejected by compliance',
          'Because Excel requires source documentation for linked cells',
        ],
        correctIndex: 1,
        explanation: 'In an IB deal, the model is a communication tool. Clients, MDs, and counterparties will challenge every assumption. Without documented sources, the banker cannot defend the analysis — which undermines the bank\'s credibility.',
      },
    ],
  },

  'model-audit': {
    keyTakeaways: [
      'Common model errors include hardcoded numbers in formulas, wrong signs, off-by-one period errors, broken links after row insertions, and incorrect tax treatment.',
      'Key audit checks: balance sheet balances, CFS ending cash = BS cash, FCF conversion is reasonable, and sanity-checking outputs against comps.',
      'Practical audit techniques include Excel\'s Trace Precedents/Dependents, printing and reviewing by eye, and tracing each unusual number to its source.',
      'Major banks have lost millions due to spreadsheet errors — systematic model auditing is a professional discipline, not an optional step.',
    ],
    questions: [
      {
        question: 'An analyst\'s model shows 95% FCF conversion (FCF/Net Income) for a manufacturing company where the industry average is 60–70%. What should the analyst do?',
        options: [
          'Accept it — the company is just highly efficient',
          'Sanity check by tracing back the CapEx and D&A assumptions, as unusually high FCF conversion may indicate a formula error',
          'Reduce the CapEx assumption automatically to match the industry average',
          'Flag it as a red flag for channel stuffing',
        ],
        correctIndex: 1,
        explanation: 'The lesson says to "sanity check every output" and ensure FCF conversion is reasonable. 95% is well above manufacturing industry norms; the analyst should trace CapEx and D&A to verify there are no formula errors before presenting the model.',
      },
      {
        question: 'A model\'s balance sheet balanced yesterday but broke after the analyst inserted a new row. What is the most likely cause?',
        options: [
          'The company\'s accounting changed overnight',
          'A SUM formula did not automatically expand to include the new row, excluding a line item from a total',
          'The tax rate assumption was accidentally overwritten',
          'The new row created a circular reference in the interest calculation',
        ],
        correctIndex: 1,
        explanation: 'The lesson explicitly lists "Sum ranges missing new rows" as a common model error. When rows are inserted, SUM formulas may not auto-expand — this is one of the most common causes of balance sheet breaks in Excel models.',
      },
      {
        question: 'Which Excel feature does the lesson recommend for tracing unexpected numbers back to their source?',
        options: [
          'Goal Seek and Solver for optimization',
          'VLOOKUP for cross-referencing data tables',
          'Trace Precedents / Trace Dependents to follow formula links',
          'The Watch Window for monitoring changing cells',
        ],
        correctIndex: 2,
        explanation: 'The lesson specifically names "Use Excel\'s Trace Precedents/Dependents" as an audit technique. These tools visually map formula dependencies, allowing an analyst to follow any cell back to its source inputs.',
      },
    ],
  },

  'ma-intro': {
    keyTakeaways: [
      'Companies pursue M&A for five main reasons: revenue synergies, cost synergies, market share consolidation, capability/technology acquisition, and geographic expansion.',
      'Transaction types include strategic acquisitions, LBOs, mergers of equals, carve-outs/divestitures, and spin-offs.',
      'IB M&A fees range from 1–2% for smaller deals to 0.25–0.5% for multi-billion transactions; a $10B deal generates $25–50M in fees for the advisor.',
      'A spin-off separates a division into an independent public company, while a divestiture is an outright sale of a business unit.',
    ],
    questions: [
      {
        question: 'A large pharmaceutical company acquires a biotech startup to access its drug pipeline rather than develop it internally. Which M&A rationale best describes this?',
        options: [
          'Cost synergies — eliminating duplicate overhead',
          'Revenue synergies — cross-selling to a combined customer base',
          'Capabilities acquisition — buying technology and IP that would take years to build internally',
          'Geographic expansion — entering new markets quickly',
        ],
        correctIndex: 2,
        explanation: 'Acquiring a biotech for its pipeline is explicitly a capabilities acquisition — buying IP, R&D talent, and technology assets rather than building them internally, which would take years and have uncertain success.',
      },
      {
        question: 'A company decides to separate its slow-growing industrial division into a standalone public company with shares distributed to existing shareholders. Which transaction type is this?',
        options: ['Divestiture (asset sale)', 'Spin-off', 'Merger of equals', 'LBO'],
        correctIndex: 1,
        explanation: 'A spin-off creates an independent public company from a division, with shares typically distributed to existing shareholders. A divestiture is an outright sale to a buyer for cash or stock consideration.',
      },
      {
        question: 'An IB advises on a $500M M&A transaction. Using the lesson\'s fee structure, what is the approximate fee range?',
        options: [
          '$500K–$1M (0.1–0.2%)',
          '$5M–$10M (1–2%)',
          '$25M–$50M (5–10%)',
          '$1.25M–$2.5M (0.25–0.5%)',
        ],
        correctIndex: 1,
        explanation: 'The lesson states fees of 1–2% for deals under $500M. For a $500M transaction, 1–2% = $5M–$10M. The lower percentage rates (0.25–0.5%) apply to multi-billion dollar deals.',
      },
    ],
  },

  'deal-structure': {
    keyTakeaways: [
      'Cash deals are simple and certain for sellers but immediately taxable; stock deals allow tax deferral for sellers but expose them to acquirer share price risk.',
      'Asset purchases allow the buyer to step up the tax basis of acquired assets (deductible goodwill) and avoid inherited liabilities; stock purchases are simpler but transfer all liabilities.',
      'Earn-outs bridge buyer/seller valuation gaps by tying additional future payments to performance targets, but they create post-close governance challenges.',
      'A MAC (Material Adverse Change) clause allows the buyer to walk away from a deal if the target\'s business materially deteriorates before closing.',
    ],
    questions: [
      {
        question: 'A seller of a privately-held business prefers to defer capital gains taxes on the sale. Which consideration structure best achieves this?',
        options: [
          'All-cash deal, as cash is received immediately',
          'Stock deal, as receiving acquirer shares is typically a tax-deferred exchange',
          'Earn-out, as payments are spread over several years',
          'Asset purchase, as the step-up in basis reduces future tax',
        ],
        correctIndex: 1,
        explanation: 'In a stock-for-stock deal, the seller exchanges their shares for the acquirer\'s shares — typically a tax-free reorganization. The seller defers taxes until they eventually sell the acquirer\'s shares.',
      },
      {
        question: 'A buyer is concerned about potential undisclosed environmental liabilities from the target\'s manufacturing history. Which deal structure is most protective?',
        options: [
          'Stock purchase — simpler legally and faster to close',
          'Asset purchase — buyer selects specific assets and leaves unwanted liabilities behind',
          'Merger of equals — shared liability across both entities',
          'Earn-out — deferred payments reduce upfront exposure',
        ],
        correctIndex: 1,
        explanation: 'An asset purchase allows the buyer to cherry-pick which assets and liabilities to assume. Unknown environmental liabilities (contingent liabilities) can be left with the seller entity — a key protective advantage over a stock purchase.',
      },
      {
        question: 'Buyer and seller disagree on future revenue projections. An earn-out is proposed. What is the primary post-close risk the lesson identifies?',
        options: [
          'The earn-out increases the buyer\'s tax liability significantly',
          'The earn-out creates governance and integration conflicts as incentives between buyer and seller may misalign post-close',
          'Earn-outs are not legally enforceable in most jurisdictions',
          'The earn-out delays closing by 12–18 months on average',
        ],
        correctIndex: 1,
        explanation: 'The lesson notes earn-outs "create governance challenges post-close." The seller\'s focus on hitting earn-out targets may conflict with the buyer\'s desire to integrate, rebrand, or restructure the business — creating friction and misaligned incentives.',
      },
    ],
  },

  'accretion-dilution': {
    keyTakeaways: [
      'A deal is accretive if Pro Forma EPS exceeds standalone EPS; it is dilutive if PF EPS is lower — most deals are designed to be accretive within 2–3 years.',
      'Pro Forma EPS = (Acquirer NI + Target NI + Synergies – Financing Costs) / Pro Forma Diluted Shares.',
      'Financing costs depend on structure: cash deals lose interest income, debt-funded deals add after-tax interest expense, and stock deals increase share count.',
      'The break-even synergy question ("at what synergy level does the deal go from dilutive to accretive?") is a required output of every M&A model.',
    ],
    questions: [
      {
        question: 'Using the lesson\'s example, the acquirer has $500M net income (100M shares). It acquires a target with $150M NI using $2B debt at 5%, generating $75M after-tax financing cost and $15M net synergies. What is Pro Forma EPS?',
        options: ['$5.00', '$5.90', '$6.50', '$4.75'],
        correctIndex: 1,
        explanation: 'PF Net Income = $500M + $150M + $15M – $75M = $590M. Share count unchanged at 100M (debt-funded). PF EPS = $590M / 100M = $5.90, versus standalone $5.00 — accretive by 18%.',
      },
      {
        question: 'An acquirer pays for a target using 100% newly issued stock. Compared to a 100% cash deal, how does this affect the accretion/dilution analysis?',
        options: [
          'Stock deals are always more accretive because no debt interest is incurred',
          'Stock deals increase the share count in the denominator of EPS, creating dilution pressure that must be offset by the target\'s earnings contribution',
          'Stock deals are always more dilutive because the acquirer surrenders ownership',
          'The EPS impact is identical to a cash deal if the exchange ratio is fair',
        ],
        correctIndex: 1,
        explanation: 'In a stock deal, new shares are issued to the target shareholders, increasing Pro Forma Diluted Shares. This dilutes EPS unless the target contributes sufficient earnings to offset the larger share count — the core trade-off in stock vs. cash consideration.',
      },
      {
        question: 'A deal is initially dilutive on Day 1 but management projects accretion by Year 3. What primarily drives this improvement?',
        options: [
          'The target\'s net income grows and synergies phase in, increasing the combined earnings pool relative to the fixed share count',
          'The share count decreases over time as the acquirer repurchases shares issued in the deal',
          'Interest expense decreases as inflation erodes the real cost of acquisition debt',
          'The accretion/dilution calculation shifts from GAAP to adjusted EPS in Year 3',
        ],
        correctIndex: 0,
        explanation: 'As the target\'s business grows and synergies are realized, the combined net income in the numerator increases while the share count or debt financing in the denominator remains relatively fixed — mechanically improving EPS over time.',
      },
    ],
  },

  'synergies': {
    keyTakeaways: [
      'Cost synergies (headcount reduction, facility consolidation, procurement savings) are more predictable and typically achieved first; revenue synergies are harder to execute.',
      'Costs to achieve synergies (severance, integration, system migration) are typically 1–3× the annual synergy run-rate and occur in Years 1–2 — they must be modeled.',
      'Net Synergy Value = PV(Annual Synergies) – Costs to Achieve; this is what justifies the premium paid above market value.',
      'Studies show ~50% of synergy targets are never achieved — analysts should apply a "haircut" to management projections when evaluating a deal.',
    ],
    questions: [
      {
        question: 'Two companies combine and expect $50M of annual cost synergies. Costs to achieve are $100M (2× run-rate), front-loaded in Year 1, with synergies 50% realized in Year 1. What is the approximate Year 1 net impact?',
        options: [
          '+$50M net benefit in Year 1',
          'Approximately –$75M net in Year 1, as costs to achieve outweigh partial synergy realization',
          '+$100M net benefit as savings are immediate',
          'Zero — synergies and costs to achieve perfectly offset',
        ],
        correctIndex: 1,
        explanation: 'If synergies are 50% realized in Year 1 ($25M) and costs to achieve of $100M are front-loaded, Year 1 net impact = $25M – $100M = –$75M. Costs to achieve are often ignored but are critical to model accurately.',
      },
      {
        question: 'Why are revenue synergies considered harder to achieve than cost synergies?',
        options: [
          'Revenue synergies require regulatory approval while cost synergies do not',
          'Revenue synergies depend on uncertain customer behavior and market response; cost synergies from headcount cuts are within management\'s direct control',
          'Accounting rules do not allow revenue synergies to be included in deal models',
          'Revenue synergies are taxed at a higher rate than cost savings',
        ],
        correctIndex: 1,
        explanation: 'Cost synergies (layoffs, plant closures) are within management\'s direct control. Revenue synergies require customers to buy across the combined product portfolio, which depends on market acceptance, sales execution, and competitive dynamics — far less predictable.',
      },
      {
        question: 'Research shows approximately 50% of synergy targets in M&A are never achieved. What implication does the lesson draw for analysts?',
        options: [
          'Analysts should double management\'s synergy estimates to be conservative',
          'Analysts should apply a "haircut" to management\'s synergy projections when evaluating deal economics',
          'Only cost synergies should be included in models; revenue synergies should be entirely excluded',
          'Synergy targets should only be modeled in the bull case scenario',
        ],
        correctIndex: 1,
        explanation: 'The lesson states buyers "always over-promise synergies to justify the premium" and analysts should "apply a haircut." A haircut (e.g., 60–70% of management estimates) accounts for execution risk, integration delays, and the historical failure rate.',
      },
    ],
  },

  'lbo-vs-strategic': {
    keyTakeaways: [
      'Strategic buyers can pay more because they capture synergies (cost + revenue); financial buyers (PE) cannot pay as much because they have no synergies to offset the premium.',
      'PE firms target 20–30% gross IRR over a 3–7 year hold period, requiring a clear exit path and strong FCF to service LBO debt.',
      'Strategic buyers use balance sheet cash or equity and hold indefinitely; PE funds have a 10-year life (5 to invest, 5 to harvest) and must exit.',
      'In competitive auctions, strategic buyers typically outbid PE by 10–30%; the most competitive processes include both buyer types.',
    ],
    questions: [
      {
        question: 'PE firms generally cannot pay as much as strategic buyers in an M&A auction. Which factor is the PRIMARY reason?',
        options: [
          'PE firms have smaller balance sheets than large strategic acquirers',
          'PE firms lack the operational expertise to run acquired companies',
          'PE firms cannot access synergies that justify a higher price; returns must come from EBITDA growth, leverage, and multiple expansion alone',
          'PE firms are restricted by their fund mandates from paying above 10x EBITDA',
        ],
        correctIndex: 2,
        explanation: 'The lesson states PE "cannot pay as much as strategics (no synergies)." A strategic buyer can absorb a high price by combining the target\'s earnings with synergies. PE must generate returns only from operational improvement, leverage, and multiple expansion.',
      },
      {
        question: 'A PE fund acquires a company in Year 1 and sells it in Year 7. Relative to a Year 5 exit with the same exit price, what happens to IRR at Year 7?',
        options: [
          'IRR increases — more time means more value creation',
          'IRR decreases — the same profit over a longer period produces a lower annualized return',
          'IRR is unchanged — MOIC is the same regardless of timing',
          'IRR increases only if the company paid down all its debt by Year 7',
        ],
        correctIndex: 1,
        explanation: 'The lesson\'s table shows IRR falling significantly as hold period extends (e.g., 3.0x MOIC = 25% IRR at 5 years, 17% at 7 years). IRR is time-sensitive; longer holds reduce the annualized return for the same total proceeds.',
      },
      {
        question: 'A PE firm is evaluating a highly cyclical manufacturer with volatile revenue in downturns. Why is this a poor LBO candidate?',
        options: [
          'Cyclical companies have too many fixed assets for PE to manage operationally',
          'Cyclical revenue makes it difficult to service the heavy LBO debt load in a downturn, creating default risk',
          'PE funds are prohibited from investing in cyclical industries by their LPs',
          'Manufacturing companies cannot be re-listed as an IPO exit',
        ],
        correctIndex: 1,
        explanation: 'The lesson lists "non-cyclical business (can service debt through downturns)" as a key LBO candidate characteristic. In an LBO, debt service is a fixed obligation; cyclical revenue dips can create cash flow shortfalls and covenant violations.',
      },
    ],
  },

  'due-diligence': {
    keyTakeaways: [
      'Due diligence covers three main workstreams: Financial (QofE, working capital, revenue quality), Legal (contracts, IP, litigation), and Commercial (market, competition, customers).',
      'Quality of Earnings (QofE) analysis verifies normalized EBITDA by identifying one-time items; the delta between management EBITDA and QofE EBITDA can swing deal price significantly.',
      'Working capital analysis determines "normal" NWC levels and seasonal patterns — this sets the NWC target for the purchase price adjustment mechanism.',
      'Change of control provisions in material contracts can jeopardize deal closing if key customers or suppliers require consent.',
    ],
    questions: [
      {
        question: 'A target company presents $50M of EBITDA. A QofE analysis finds $8M of non-recurring items included in EBITDA. What is the adjusted EBITDA?',
        options: ['$58M', '$42M', '$50M', '$46M'],
        correctIndex: 1,
        explanation: 'QofE removes one-time, non-recurring items from reported EBITDA to show true recurring earnings. Adjusted EBITDA = $50M – $8M = $42M. This lower EBITDA base would directly reduce the acquisition price in an EBITDA-multiple deal.',
      },
      {
        question: 'During legal due diligence, the buyer discovers that 40% of revenue comes from a single customer whose contract has a change-of-control provision requiring consent. Why is this significant?',
        options: [
          'It triggers an HSR antitrust filing requirement',
          'That customer can withhold consent and walk away post-close, potentially destroying 40% of the revenue base that justified the price',
          'It requires the buyer to offer the customer equity in the combined company',
          'It automatically invalidates the seller\'s representations and warranties',
        ],
        correctIndex: 1,
        explanation: 'Change of control provisions require key customers or counterparties to consent to an acquisition. If the largest customer refuses consent, it can terminate its contract — a material risk that could fundamentally change the deal\'s economics.',
      },
      {
        question: 'Why is the working capital analysis in due diligence critical for determining deal price?',
        options: [
          'Working capital is added to enterprise value to calculate the total acquisition price',
          'The NWC target set in due diligence determines the purchase price adjustment if actual NWC at closing differs from "normal" levels',
          'Working capital analysis is required by the SEC for all transactions over $100M',
          'Buyers always seek to minimize working capital to reduce the total cash needed at closing',
        ],
        correctIndex: 1,
        explanation: 'Most M&A purchase agreements include an NWC peg — the "normal" level of working capital the seller must deliver at close. If actual NWC is above or below the target, the purchase price is adjusted dollar-for-dollar. Getting the peg right directly affects final deal economics.',
      },
    ],
  },

  'ma-process': {
    keyTakeaways: [
      'A sell-side auction has five phases: Preparation (CIM, data room), First Round (IOIs), Second Round (management meetings, financing), Final Bids & Negotiation (SPA), and Signing & Closing (regulatory approvals).',
      'The CIM (Confidential Information Memorandum) is the marketing document that describes the business; buyers must sign an NDA before receiving it.',
      'The SPA (Stock Purchase Agreement) is the definitive legal contract governing deal terms, representations, warranties, and indemnifications.',
      'Total timeline is 6–9 months for mid-market deals; large strategic deals with complex regulatory review can take 12–18 months.',
    ],
    questions: [
      {
        question: 'At what stage of the sell-side auction do potential buyers submit Indications of Interest (IOIs)?',
        options: [
          'Phase 1 — Preparation, before the CIM is distributed',
          'Phase 2 — First Round, after reviewing the CIM',
          'Phase 4 — Final Bids, after management meetings and data room access',
          'Phase 5 — Signing, once the SPA is negotiated',
        ],
        correctIndex: 1,
        explanation: 'In Phase 2 (First Round), buyers receive the CIM after signing NDAs and submit non-binding IOIs based on their initial assessment. This allows the seller\'s banker to narrow the field before granting deeper access in Phase 3.',
      },
      {
        question: 'What is the primary purpose of the NDA in an M&A process?',
        options: [
          'To legally commit the buyer to complete the acquisition once they receive the CIM',
          'To protect the seller\'s confidential business information shared during the process from being used or disclosed by prospective buyers',
          'To prevent target employees from learning about the sale process',
          'To establish the preliminary purchase price before detailed diligence begins',
        ],
        correctIndex: 1,
        explanation: 'An NDA (Non-Disclosure Agreement) is required before a prospective buyer receives the CIM or any confidential information. It legally prevents the buyer from using that information for purposes other than evaluating the deal and from disclosing it to third parties.',
      },
      {
        question: 'A large cross-border merger involving overlapping market shares in multiple countries could extend the deal timeline from 9 months to 18 months. What is the primary cause?',
        options: [
          'Due diligence is more complex for international targets',
          'Complex multi-jurisdictional antitrust regulatory approval processes (e.g., HSR in the US, EU merger review)',
          'Foreign currency translation of the purchase price requires more time',
          'International deals require a fairness opinion from a third-party bank in each jurisdiction',
        ],
        correctIndex: 1,
        explanation: 'The lesson notes that "large strategic deals with complex regulatory review can take 12–18 months," specifically citing HSR (US antitrust) and EU regulatory approval. Multi-jurisdictional review in overlapping markets can significantly delay closing.',
      },
    ],
  },

  'lbo-intro': {
    keyTakeaways: [
      'An LBO is an acquisition using significant borrowed money, with the target\'s own assets and cash flows serving as collateral for the debt.',
      'The ideal LBO candidate has strong predictable cash flows, low existing leverage, non-cyclical revenues, identifiable operational improvements, and a clear exit path.',
      'The PE thumb rule: pay 8–12x EBITDA, fund with 4–6x leverage, and target 2–3x MOIC with 20%+ IRR over a 5-year hold.',
      'Leverage amplifies equity returns: paying $300M equity on a $1B deal and selling for $1.5B produces a much higher IRR than paying $1B all-equity.',
    ],
    questions: [
      {
        question: 'A PE firm evaluates Company A (software, 90% recurring revenue, low CapEx) and Company B (commodity chemicals, cyclical revenue, asset-heavy). Which is the better LBO candidate?',
        options: [
          'Company B — asset-heavy businesses serve as better debt collateral',
          'Company A — predictable recurring revenue supports debt service; low CapEx maximizes FCF for debt repayment',
          'Company B — cyclical businesses generate higher returns in up-cycles',
          'Both are equally attractive as LBO candidates',
        ],
        correctIndex: 1,
        explanation: 'The lesson lists "strong, predictable cash flows" and low CapEx as ideal LBO characteristics. Company A\'s recurring software revenue is highly predictable for debt service; low CapEx maximizes FCF for debt paydown. Company B fails on both cyclicality and capital intensity.',
      },
      {
        question: 'A PE firm pays $1B for a company using $300M equity and $700M debt. Five years later it sells for $1.5B with $400M remaining debt. What is the equity MOIC?',
        options: ['1.5x', '2.67x', '3.67x', '5.0x'],
        correctIndex: 2,
        explanation: 'Equity Proceeds = Exit Price – Remaining Debt = $1.5B – $400M = $1.1B. MOIC = $1.1B / $300M = 3.67x. Leverage amplified the return: enterprise value grew 50% but equity grew 267%.',
      },
      {
        question: 'According to the lesson, what serves as the collateral for LBO debt?',
        options: [
          'The PE firm\'s fund assets and LP commitments',
          'The target company\'s own assets and cash flows',
          'The acquirer\'s balance sheet and existing debt capacity',
          'The management team\'s personal guarantees',
        ],
        correctIndex: 1,
        explanation: 'The lesson defines an LBO as an acquisition "with the target\'s own assets and cash flows serving as collateral." This is why lenders underwrite the target\'s business quality, not the PE firm\'s existing assets.',
      },
    ],
  },

  'lbo-capital-structure': {
    keyTakeaways: [
      'The LBO capital structure is a stack from senior secured (lowest rate, first repaid) to common equity (highest risk, highest return).',
      'Term Loan B (TLB) is the most common senior instrument: 7-year tenor, 1% annual amortization, SOFR + 3–4.5%, with remaining principal due at maturity as a bullet.',
      'Total debt at LBO close is typically 4–6x EBITDA, split between senior secured (3–4.5x) and junior/mezz (0.5–1x); PE equity contributes 1.5–3x.',
      'Unitranche (a single blended facility combining senior and junior debt) is common in mid-market LBOs where simplicity is valued over optimal cost.',
    ],
    questions: [
      {
        question: 'In an LBO capital structure, which instrument has the LOWEST interest rate and why?',
        options: [
          'Common Equity — it has unlimited upside potential',
          'Mezzanine / PIK — it is the most flexible instrument',
          'Senior Secured (1st Lien Term Loan) — it is first in priority for repayment and has first claim on collateral',
          'Preferred Equity — it has a fixed dividend preference',
        ],
        correctIndex: 2,
        explanation: 'Senior Secured debt is at the top of the capital structure — in a default, lenders are first to be repaid from asset proceeds. Lower risk of loss means lenders accept lower interest rates (SOFR + 2–4.5%) versus junior instruments.',
      },
      {
        question: 'A company has $100M LTM EBITDA. At a typical LBO leverage of 5x total debt, how much debt is raised at closing?',
        options: ['$100M', '$500M', '$1,000M', '$400M'],
        correctIndex: 1,
        explanation: '5x EBITDA × $100M = $500M of total debt. This is within the typical 4–6x total leverage range described in the lesson for a standard LBO financing.',
      },
      {
        question: 'What differentiates a Unitranche facility from a traditional senior + junior debt stack?',
        options: [
          'Unitranche is only available for investment-grade rated companies',
          'Unitranche combines senior and junior debt into a single blended instrument with one lender group, simplifying the capital structure — common in mid-market deals',
          'Unitranche has a lower interest rate than senior secured Term Loan B',
          'Unitranche requires no amortization, unlike Term Loan B',
        ],
        correctIndex: 1,
        explanation: 'A Unitranche is a single loan that blends senior and junior characteristics, priced between the two. It simplifies legal documentation and negotiation (one lender group vs. two), which is valuable in mid-market transactions where speed and simplicity matter.',
      },
    ],
  },

  'lbo-model': {
    keyTakeaways: [
      'An LBO model answers two questions: how much can a PE firm pay, and what return will they earn? It has six steps: transaction assumptions, sources & uses, operating model, debt schedule, exit calculation, and returns.',
      'Sources & Uses ensures total financing sources equal total uses (purchase price + transaction fees).',
      'The debt schedule models mandatory amortization (1% for TLB) plus a cash sweep using excess FCF, applied to the most expensive debt first.',
      'Exit EV = Year 5 EBITDA × Exit Multiple; Equity Proceeds = Exit EV – Remaining Debt; MOIC = Equity Proceeds / Initial Equity.',
    ],
    questions: [
      {
        question: 'In the lesson\'s Sources & Uses table ($1,000M purchase price + $30M fees, funded by $450M TLB and $580M PE equity), which fundamental check must be performed?',
        options: [
          'Total Assets must equal Total Liabilities + Equity on the opening balance sheet',
          'Total Sources ($1,030M) must equal Total Uses ($1,030M)',
          'Debt / EBITDA must not exceed 5x at closing',
          'PE Equity must represent at least 30% of total capitalization',
        ],
        correctIndex: 1,
        explanation: 'The Sources & Uses table is a fundamental LBO check: every dollar of funding (Sources) must be accounted for by how it is spent (Uses). If Sources ≠ Uses, there is an error in the model.',
      },
      {
        question: 'A Term Loan B has a $500M original balance with 1% annual mandatory amortization. After Year 1, what is the remaining principal before any cash sweep?',
        options: ['$495M', '$490M', '$450M', '$499M'],
        correctIndex: 0,
        explanation: '1% mandatory amortization = $500M × 1% = $5M repaid in Year 1. Remaining balance = $500M – $5M = $495M, before any additional voluntary cash sweep prepayment.',
      },
      {
        question: 'In the lesson\'s LBO model step structure, why is the operating model built BEFORE the debt schedule?',
        options: [
          'Debt schedules are built by the bank, not the PE firm\'s model',
          'The operating model generates the free cash flows needed to calculate debt repayment capacity in the debt schedule',
          'GAAP requires operating statements to precede debt disclosures',
          'The debt schedule uses exit year EBITDA which is only available after modeling operations',
        ],
        correctIndex: 1,
        explanation: 'The debt schedule requires FCF projections to calculate the cash sweep (excess FCF applied to debt repayment). FCF comes from the operating model (EBITDA – CapEx – WC – taxes). The sequence is deliberate: operations generate cash, cash pays debt.',
      },
    ],
  },

  'returns-analysis': {
    keyTakeaways: [
      'MOIC (Total Equity Proceeds / Total Equity Invested) is simple and intuitive but ignores time; IRR accounts for the time value of money.',
      'IRR is the annualized return — the discount rate that makes NPV = 0; PE funds target 20–30% gross IRR.',
      'The three drivers of LBO IRR are EBITDA growth (biggest driver), multiple expansion (buy low, sell high), and debt paydown (equity grows as debt shrinks).',
      'From the lesson\'s table: 3.0x MOIC = 44% IRR at 3 years, 25% at 5 years, 17% at 7 years — IRR decays significantly with longer hold periods.',
    ],
    questions: [
      {
        question: 'A PE firm invests $200M and receives $500M back after 5 years. What is the MOIC?',
        options: ['1.5x', '2.0x', '2.5x', '3.0x'],
        correctIndex: 2,
        explanation: 'MOIC = Total Equity Proceeds / Total Equity Invested = $500M / $200M = 2.5x. MOIC is straightforward: total dollars returned divided by total dollars invested, ignoring timing.',
      },
      {
        question: 'A PE firm buys a company at 8x EV/EBITDA and sells it 5 years later at 10x EV/EBITDA, with EBITDA unchanged. Which LBO IRR driver explains the return?',
        options: [
          'EBITDA growth — the business grew during the hold period',
          'Debt paydown — leverage was reduced over the hold period',
          'Multiple expansion — buying at a lower multiple and selling at a higher one',
          'Revenue synergies from operational improvements',
        ],
        correctIndex: 2,
        explanation: 'With unchanged EBITDA, no operational value was created. The return purely reflects buying at 8x and selling at 10x — multiple expansion. The lesson lists this as one of the three LBO IRR drivers.',
      },
      {
        question: 'Why does the lesson suggest that IRR "can be gamed" while MOIC is "harder to manipulate"?',
        options: [
          'IRR is calculated differently by different software tools, creating inconsistency',
          'PE firms can artificially boost IRR through early distributions (e.g., dividend recaps) that return capital quickly without actually creating more total value',
          'IRR assumes reinvestment at the IRR rate, which overstates actual returns',
          'MOIC is audited by accountants while IRR is self-reported',
        ],
        correctIndex: 1,
        explanation: 'IRR is sensitive to the timing of cash flows. Early distributions (like a dividend recapitalization returning capital in Year 2) dramatically increase IRR even if total proceeds are unchanged — because the money comes back sooner. MOIC only measures total dollars in vs. out, regardless of timing.',
      },
    ],
  },

  'debt-schedules': {
    keyTakeaways: [
      'Term Loan B: 7-year tenor, 1% annual mandatory amortization, remaining 99% as a bullet at maturity; often callable at par.',
      'The cash sweep logic: Free Cash Flow = CFO – CapEx – Mandatory Amortization; any excess above a minimum cash balance is used to prepay debt voluntarily.',
      'Optional prepayments should be applied to the most expensive debt first (highest interest rate) to maximize returns by minimizing interest cost.',
      'PIK (Payment-in-Kind) debt accretes principal instead of paying cash interest — it appears as growing debt on the Balance Sheet, not as a cash outflow.',
    ],
    questions: [
      {
        question: 'An LBO company generates $60M of FCF after mandatory amortization and maintains a $10M minimum cash balance. Starting cash is $10M. What is the optional debt prepayment (cash sweep)?',
        options: ['$60M', '$50M', '$70M', '$0M'],
        correctIndex: 1,
        explanation: 'Optional Prepayment = MAX(0, FCF – Min Cash Balance) = MAX(0, $60M – $10M) = $50M. The company keeps $10M minimum cash and sweeps the remaining $50M to pay down debt.',
      },
      {
        question: 'A company has $300M of Term Loan B at 7% and $100M of Mezzanine at 12%. The cash sweep is $40M. Where should the prepayment be applied first?',
        options: [
          'Pro-rata across both instruments to maintain capital structure proportions',
          'To the Term Loan B first, as it is the largest outstanding balance',
          'To the Mezzanine debt first, as it has the highest interest rate',
          'To whichever instrument matures first',
        ],
        correctIndex: 2,
        explanation: 'The lesson states "apply optional prepayments to the most expensive debt first (highest interest rate). This maximizes returns." Paying down 12% Mezzanine saves more interest per dollar prepaid than paying down 7% TLB.',
      },
      {
        question: 'A company has $50M of PIK debt at 10% PIK interest. After one year, what is the PIK debt balance and cash interest paid?',
        options: [
          '$50M balance; $5M cash interest paid',
          '$55M balance; $0 cash interest paid — interest accretes to principal',
          '$45M balance; $0 cash interest paid',
          '$50M balance; $0 cash interest paid — PIK does not accrue',
        ],
        correctIndex: 1,
        explanation: 'PIK interest accretes (adds) to the principal balance instead of being paid in cash. After one year: $50M × (1 + 10%) = $55M outstanding, with no cash outflow. This increases the debt balance on the Balance Sheet.',
      },
    ],
  },

  'exit-strategies': {
    keyTakeaways: [
      'The four PE exit pathways are: strategic sale (most common, often highest price), secondary buyout (to another PE fund), IPO (highest potential value but market-dependent), and dividend recapitalization (liquidity event, not a true exit).',
      'PE funds have 10-year lives (5 to invest, 5 to harvest), creating time pressure to exit — typically aiming for Year 3–7.',
      'IRR decays rapidly after Year 5–7 with the same exit price, incentivizing timely exits.',
      'The key LBO output is a matrix of IRRs across different exit years and exit multiples — showing how sensitive returns are to timing and market conditions.',
    ],
    questions: [
      {
        question: 'A PE fund is deciding between a secondary buyout (SBO) now vs. waiting for an IPO market window. What is the primary trade-off?',
        options: [
          'An SBO is legally simpler but less tax-efficient than an IPO',
          'An SBO provides immediate, certain liquidity; an IPO may achieve higher value but is market-dependent and provides only partial liquidity initially',
          'IPOs always generate higher proceeds than secondary buyouts',
          'Secondary buyouts require shareholder approval while IPOs do not',
        ],
        correctIndex: 1,
        explanation: 'The lesson notes IPOs have "highest potential value, but takes time, market-dependent, only partial liquidity initially." An SBO provides quick, full liquidity — important if the fund is approaching the end of its life or IPO markets are closed.',
      },
      {
        question: 'A PE fund acquired a company in Year 1. With the same exit price, IRR is 25% at Year 5 and 17% at Year 7. What is the primary argument for exiting in Year 5?',
        options: [
          'The company\'s EBITDA will start declining after Year 5',
          'Exiting sooner with the same proceeds produces a higher annualized return due to the time value of money',
          'Regulatory rules prohibit PE funds from holding assets for more than 5 years',
          'Year 5 MOIC is always higher than Year 7 MOIC for the same exit price',
        ],
        correctIndex: 1,
        explanation: 'IRR is the annualized return — receiving the same proceeds sooner produces a higher annualized rate. The lesson shows this explicitly: the same 3.0x MOIC produces 25% IRR at 5 years but only 17% at 7 years, illustrating IRR time decay.',
      },
      {
        question: 'What is a dividend recapitalization and why is it NOT considered a true exit?',
        options: [
          'A dividend recap is when the company pays a special dividend from cash on hand — it is a true partial exit',
          'A dividend recap involves refinancing with more debt to extract cash for the PE firm, providing liquidity but leaving the PE firm as the continued owner',
          'A dividend recap is when the PE firm converts its equity to preferred stock to receive fixed dividends',
          'A dividend recap involves selling a minority stake to a strategic partner while retaining majority control',
        ],
        correctIndex: 1,
        explanation: 'In a dividend recapitalization, the portfolio company takes on additional debt and distributes the proceeds to the PE firm as a dividend. The PE fund gets cash but remains the owner — it is a liquidity event, not an exit, as the lesson distinguishes.',
      },
    ],
  },

  'lbo-case-study': {
    keyTakeaways: [
      'MidCo Manufacturing: $500M revenue (5% growth), $100M EBITDA (20% margin), $20M CapEx, 25% tax rate, acquired at 9x EBITDA ($900M EV) with 5x leverage ($500M TLB) and $425M PE equity.',
      'By Year 5: EBITDA grows to ~$127M (revenue growth + margin expansion to 22%); exit at 10x gives $1,270M EV.',
      'After sweeping ~$120M of debt, remaining debt is ~$380M; equity proceeds = $890M; MOIC = 2.1x; IRR ≈ 16% — below the 20% PE target.',
      'To hit 20%+ IRR, PE must achieve faster EBITDA growth, multiple expansion beyond 10x, or pay a lower entry price.',
    ],
    questions: [
      {
        question: 'In the MidCo case study, the base case IRR is ~16%. According to the lesson, what are the three specific levers PE can pull to reach the 20% target?',
        options: [
          'Increase leverage to 7x, reduce CapEx to zero, and extend the hold period to 10 years',
          'Improve EBITDA growth more aggressively, achieve multiple expansion above 10x exit, or pay a lower entry price',
          'Issue preferred equity, reduce the tax rate through restructuring, and increase dividends',
          'Hire new management, acquire a bolt-on, and refinance debt at lower rates',
        ],
        correctIndex: 1,
        explanation: 'The lesson explicitly states: "To hit the return, PE needs to: (1) improve EBITDA more aggressively, (2) achieve multiple expansion, or (3) pay less at entry." These are the three primary return levers in any LBO.',
      },
      {
        question: 'MidCo\'s Year 5 EBITDA is ~$127M and the exit multiple is 10x. What is the exit Enterprise Value?',
        options: ['$1,143M', '$1,270M', '$900M', '$1,400M'],
        correctIndex: 1,
        explanation: 'Exit EV = Year 5 EBITDA × Exit Multiple = $127M × 10x = $1,270M. This matches the case study in the lesson exactly.',
      },
      {
        question: 'MidCo was acquired with $500M of debt. By Year 5, remaining debt is ~$380M. What is the primary mechanism behind the $120M debt reduction?',
        options: [
          'The PE firm injected additional equity to pay down debt',
          'Free cash flows were swept to prepay the Term Loan B through mandatory amortization plus voluntary cash sweeps',
          'The company issued new equity in an IPO to retire debt',
          'Interest expense was capitalized and offset against the principal balance',
        ],
        correctIndex: 1,
        explanation: 'In an LBO, the company\'s FCF is used to make mandatory amortization payments (1%/year = $5M/year = $25M over 5 years) plus optional cash sweeps of excess FCF. Over 5 years these sweeps reduce the $500M balance by ~$120M to ~$380M.',
      },
    ],
  },
};
