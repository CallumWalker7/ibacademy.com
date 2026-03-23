export type FirmType = 'bb' | 'eb' | 'mm';
export type QuestionType = 'technical' | 'behavioral';
export type QuestionCategory =
  | 'accounting'
  | 'valuation'
  | 'ma'
  | 'lbo'
  | 'markets'
  | 'behavioral';

export interface InterviewQuestion {
  id: string;
  type: QuestionType;
  category: QuestionCategory;
  difficulty: 1 | 2 | 3; // 1 = easy, 2 = medium, 3 = hard
  firmTypes: FirmType[];
  question: string;
  followUps: string[];
  modelAnswer: string;
  /** Each entry: "keyword1|synonym2|phrase3" — any match counts toward the score */
  keyPoints: string[];
  timeLimit: number; // seconds
  relatedLessonId?: string;
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [

  // ─── ACCOUNTING ──────────────────────────────────────────────────────────

  {
    id: 'acc-001',
    type: 'technical',
    category: 'accounting',
    difficulty: 1,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Walk me through the three financial statements.',
    followUps: [
      'How do they link together?',
      'If I could only look at one statement, which would you choose and why?',
      'What does it mean if a company is profitable but has negative cash flow?',
    ],
    modelAnswer: `The three core financial statements are the Income Statement, Balance Sheet, and Cash Flow Statement.

The Income Statement shows profitability over a period — revenue minus all expenses equals net income. Key metrics include gross profit, EBITDA, EBIT, and net income.

The Balance Sheet is a snapshot at a point in time showing what the company owns (assets) and owes (liabilities), with the difference being shareholders' equity. The fundamental equation is Assets = Liabilities + Equity.

The Cash Flow Statement tracks actual cash moving in and out, divided into three sections: operating activities (starts with net income, adjusts for non-cash items and working capital), investing activities (primarily CapEx), and financing activities (debt issuances/repayments, equity transactions).

They link together: Net income flows from the IS into retained earnings on the BS, and is the starting point of the CFS. D&A reduces PP&E on the BS while being added back in CFO. Ending cash on the CFS equals cash on the BS.`,
    keyPoints: [
      'income statement|p&l|profit and loss',
      'balance sheet',
      'cash flow statement',
      'revenue|sales',
      'net income|earnings',
      'assets|liabilities|equity',
      'retained earnings',
      'depreciation|d&a|amortization',
      'operating activities|cfo',
      'link|connect|tie',
    ],
    timeLimit: 120,
    relatedLessonId: 'accounting-intro',
  },

  {
    id: 'acc-002',
    type: 'technical',
    category: 'accounting',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Walk me through the impact of a $10 increase in depreciation on all three financial statements. Assume a 40% tax rate.',
    followUps: [
      'Why do we add back depreciation in the cash flow statement?',
      'What if there was no tax shield — how does the answer change?',
      'How does this relate to PP&E on the balance sheet?',
    ],
    modelAnswer: `This is the most classic IB interview question. Here's the full impact:

Income Statement: Depreciation is a non-cash expense that reduces EBIT by $10. With a 40% tax rate, the tax expense decreases by $4 (creating a $4 tax shield). Net income falls by $6.

Cash Flow Statement: We start with net income which is down $6. In operating activities, we add back the $10 depreciation increase (since it's non-cash). Net cash impact in CFO is +$4 (–$6 NI + $10 D&A addback). So actual cash flow improves by $4 due to the tax shield.

Balance Sheet: PP&E decreases by $10 (accumulated depreciation increases). Cash increases by $4. Total assets decrease by $6. On the equity side, retained earnings decrease by $6 (from the lower net income). Both sides decrease by $6, so the balance sheet still balances.`,
    keyPoints: [
      'ebit|operating income',
      'tax|tax rate|tax shield',
      'net income|earnings',
      'add back|non-cash',
      'cash flow|cfo',
      'pp&e|property plant|accumulated depreciation',
      'retained earnings|equity',
      'balances|balance sheet balances',
      '$6|6 million|down 6',
      '$4|4 million|up 4',
    ],
    timeLimit: 150,
    relatedLessonId: 'three-statement-linkage',
  },

  {
    id: 'acc-003',
    type: 'technical',
    category: 'accounting',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'What is the difference between cash-based and accrual accounting? Why does it matter for financial analysis?',
    followUps: [
      'Give me an example where accrual profit dramatically differs from cash flow.',
      'What is deferred revenue and why does it matter?',
    ],
    modelAnswer: `Cash accounting recognizes revenue when cash is received and expenses when cash is paid. Accrual accounting recognizes revenue when it's earned (performance obligations satisfied) and expenses when they're incurred, regardless of cash timing.

Accrual is required under GAAP and IFRS for public companies because it better matches revenues with related expenses in the same period.

The difference matters enormously for financial analysis because a profitable company can still run out of cash. For example, a company might recognize $100M in revenue from a long-term contract but have only collected $20M in cash — showing strong profits but poor cash flow.

This is why analysts focus on the cash flow statement alongside the income statement, and why metrics like FCF (free cash flow) are often more important than net income for valuation. FCF conversion (FCF/Net Income) measures the quality of earnings.`,
    keyPoints: [
      'cash accounting|cash basis',
      'accrual|accrual accounting',
      'revenue recognized|earned|performance obligation',
      'matching principle',
      'free cash flow|fcf',
      'quality of earnings',
      'deferred revenue',
    ],
    timeLimit: 90,
    relatedLessonId: 'cash-flow-statement',
  },

  {
    id: 'acc-004',
    type: 'technical',
    category: 'accounting',
    difficulty: 2,
    firmTypes: ['bb', 'eb'],
    question: 'Walk me through how a $100M acquisition affects all three financial statements at the time of closing.',
    followUps: [
      'What is goodwill and when does it arise?',
      'What is purchase price allocation?',
      'How does the deal structure (cash vs. stock) change the answer?',
    ],
    modelAnswer: `At the moment of a $100M all-cash acquisition:

Income Statement: No immediate income statement impact at closing. Post-close, D&A on stepped-up assets will increase, and interest expense will rise if debt was used to fund the acquisition.

Balance Sheet: This is where most of the action happens. On the assets side: cash decreases by $100M, and you record the acquired assets at fair value — including PP&E, identifiable intangibles. Any premium paid above the fair value of net assets becomes goodwill. If the target had $60M of fair-value net assets, you'd record $40M of goodwill. On the liabilities side, you assume the target's liabilities.

Cash Flow Statement: The $100M cash payment appears as a cash outflow in investing activities (acquisitions line).

If it's a stock deal instead: cash doesn't decrease — instead you issue new shares, which is a financing activity. The acquiring company's equity increases, and new shares are recorded.`,
    keyPoints: [
      'goodwill',
      'purchase price allocation|fair value',
      'intangibles|identifiable assets',
      'investing activities|cash outflow',
      'no income statement|no immediate impact',
      'liabilities assumed',
      'stock deal|share issuance',
    ],
    timeLimit: 120,
    relatedLessonId: 'balance-sheet',
  },

  {
    id: 'acc-005',
    type: 'technical',
    category: 'accounting',
    difficulty: 3,
    firmTypes: ['bb', 'eb'],
    question: 'A company has $50M EBITDA but negative free cash flow. Walk me through the possible reasons.',
    followUps: [
      'Which of these would concern you most as an investor?',
      'How would you adjust EBITDA to better reflect cash generation?',
    ],
    modelAnswer: `There are several ways EBITDA can be positive while FCF is negative:

1. High CapEx: If the company is spending $70M on capital expenditures, FCF = CFO – CapEx could easily be negative despite $50M EBITDA. This is common in capital-intensive industries during growth phases.

2. Working Capital Build: Expanding businesses often consume cash through working capital — building inventory, extending credit to customers (rising receivables) while paying suppliers quickly.

3. Cash Taxes > Book Taxes: Deferred tax liabilities may mean the company is paying more cash taxes than its income statement suggests.

4. High Interest Cash Payments: EBITDA is pre-interest. If the company carries heavy debt, cash interest payments reduce FCF significantly.

5. Restructuring Cash Payments: Companies may pay cash for restructuring costs that they've already expensed in prior periods.

The most concerning scenario would be a structural problem — negative working capital dynamics or CapEx requirements that won't generate adequate returns. A CapEx-driven FCF drag in a growth business is acceptable; chronic working capital deterioration signals fundamental operational issues.`,
    keyPoints: [
      'capex|capital expenditure',
      'working capital|receivables|inventory',
      'cash taxes|deferred tax',
      'interest expense|interest payment',
      'restructuring',
      'growth|expansion',
      'concerned|concerning|operational',
    ],
    timeLimit: 120,
    relatedLessonId: 'cash-flow-statement',
  },

  // ─── VALUATION ───────────────────────────────────────────────────────────

  {
    id: 'val-001',
    type: 'technical',
    category: 'valuation',
    difficulty: 1,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'What are the three main valuation methodologies? Walk me through each at a high level.',
    followUps: [
      'Which methodology do you trust most and why?',
      'When would you NOT use a DCF?',
      'In what order would you present these on a football field chart?',
    ],
    modelAnswer: `The three main valuation methodologies are:

1. Comparable Company Analysis (Trading Comps): Values a company by applying the trading multiples of similar public companies. You find peers, calculate multiples like EV/EBITDA and EV/Revenue, take the median, and apply it to your company's metrics. This reflects current market sentiment and minority-interest pricing.

2. Precedent Transactions: Similar to comps, but uses multiples from past M&A deals. Transaction multiples are typically higher than trading comps because acquirers pay a control premium — typically 20-40% above market price. More relevant when advising on a sale.

3. Discounted Cash Flow (DCF): Values the business based on the present value of projected future free cash flows, discounted at the weighted average cost of capital (WACC). It's theoretically the most rigorous but highly sensitive to assumptions.

In practice, bankers triangulate across all three to develop a valuation range, presented on a "football field" chart. Comps set the market baseline, precedent transactions show what acquirers have paid, and the DCF shows intrinsic value.`,
    keyPoints: [
      'comparable company|trading comps|comps',
      'precedent transactions',
      'dcf|discounted cash flow',
      'control premium|premium',
      'wacc|discount rate',
      'football field',
      'multiple|ev/ebitda',
      'triangulate|range',
    ],
    timeLimit: 120,
    relatedLessonId: 'valuation-intro',
  },

  {
    id: 'val-002',
    type: 'technical',
    category: 'valuation',
    difficulty: 1,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'What is the difference between Enterprise Value and Equity Value?',
    followUps: [
      'Walk me through the bridge from Enterprise Value to Equity Value.',
      'What is a "bridge item" and give me examples.',
      'If a company has $100M market cap, $50M debt, and $20M cash, what is the EV?',
    ],
    modelAnswer: `Enterprise Value (EV) represents the total value of a business to all capital providers — both debt holders and equity holders. It's capital structure neutral and represents what you'd pay to acquire the entire business, including assuming its debt and receiving its cash.

Equity Value (Market Capitalization) represents only the value attributable to equity shareholders.

The bridge: EV = Equity Value + Net Debt (Debt – Cash) + Minority Interest + Preferred Stock – Equity Investments/Associates

Working the other direction: Equity Value = EV – Net Debt – Minority Interest – Preferred Stock + Equity Investments

Why it matters: EV-based metrics (EV/EBITDA, EV/Revenue) are capital structure neutral and better for comparing companies with different leverage. Equity-based metrics (P/E) are affected by capital structure since interest expense impacts net income.

In your example: EV = $100M market cap + $50M debt – $20M cash = $130M.`,
    keyPoints: [
      'enterprise value|ev',
      'equity value|market cap|market capitalization',
      'debt|net debt',
      'cash',
      'capital structure|neutral',
      'minority interest|preferred',
      'bridge',
      'ev/ebitda|capital structure neutral',
    ],
    timeLimit: 90,
    relatedLessonId: 'valuation-multiples',
  },

  {
    id: 'val-003',
    type: 'technical',
    category: 'valuation',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Walk me through a DCF analysis step by step.',
    followUps: [
      'What percentage of DCF value typically comes from the terminal value?',
      'What\'s the Gordon Growth Model and when do you use it vs. exit multiple?',
      'If WACC increases, what happens to your DCF value and why?',
    ],
    modelAnswer: `A DCF values a business based on the present value of its future free cash flows. Here are the steps:

Step 1 — Project Free Cash Flows: Build an operating model projecting revenue, margins, and working capital over 5-10 years. Calculate Unlevered Free Cash Flow (FCFF) = EBIT × (1-tax rate) + D&A – CapEx – Change in NWC. We use unlevered FCF because we're discounting at WACC (which already captures the capital structure).

Step 2 — Calculate WACC: WACC = (E/V) × Cost of Equity + (D/V) × Cost of Debt × (1-t). Cost of equity comes from CAPM: Risk-free rate + Beta × Equity Risk Premium.

Step 3 — Calculate Terminal Value: Since we can't project cash flows forever, we estimate value beyond the projection period. Two methods: Gordon Growth Model (FCF × (1+g) / (WACC-g)) or Exit Multiple (applying an EV/EBITDA multiple to terminal year EBITDA).

Step 4 — Discount Everything: Discount each year's FCF and the terminal value back to today using WACC.

Step 5 — Get to Equity Value: Sum the PVs to get Enterprise Value, then subtract net debt to get equity value, then divide by shares to get implied share price.

Terminal value typically represents 60-80% of total value, which is why assumptions matter enormously.`,
    keyPoints: [
      'free cash flow|fcf|fcff|unlevered',
      'wacc|weighted average cost',
      'terminal value',
      'gordon growth|exit multiple',
      'discount|present value|pv',
      'enterprise value',
      'equity value|share price',
      'projection|forecast',
      'beta|capm|cost of equity',
    ],
    timeLimit: 150,
    relatedLessonId: 'dcf-fundamentals',
  },

  {
    id: 'val-004',
    type: 'technical',
    category: 'valuation',
    difficulty: 2,
    firmTypes: ['bb', 'eb'],
    question: 'Walk me through WACC. What goes into it and how would you calculate beta for a private company?',
    followUps: [
      'Why do we use after-tax cost of debt in WACC?',
      'What happens to WACC if a company takes on more debt?',
      'What is "unlevering" and "relevering" a beta?',
    ],
    modelAnswer: `WACC = (E/V) × Re + (D/V) × Rd × (1 – t)

Where E = equity value, D = debt value, V = E+D, Re = cost of equity, Rd = pre-tax cost of debt, t = tax rate.

Cost of Equity: Use CAPM — Re = Risk-free Rate + Beta × (Market Risk Premium). Risk-free rate is typically the 10-year treasury yield. The equity risk premium (ERP) is typically 5-6%. Beta measures the stock's systematic risk relative to the market.

Cost of Debt: Use the company's current borrowing rate (yield on long-term debt), then multiply by (1-t) because interest is tax-deductible, creating a tax shield that reduces the effective cost.

For a private company's beta:
1. Find publicly traded comparable companies
2. Unlever each comp's beta to remove their capital structure effect: Unlevered Beta = Levered Beta / (1 + (1-t) × D/E)
3. Take the median unlevered beta from comps
4. Relever it using the private company's target capital structure: Levered Beta = Unlevered Beta × (1 + (1-t) × D/E)
5. Plug into CAPM

This process reflects the fact that beta includes both business risk (unlevered) and financial risk (from leverage).`,
    keyPoints: [
      'cost of equity|re',
      'cost of debt|rd',
      'capm',
      'risk-free rate|treasury',
      'equity risk premium|erp|market risk premium',
      'beta',
      'tax shield|after-tax|1-t',
      'unlever|unlevered beta',
      'relever|relevered',
      'comparable companies|comps',
    ],
    timeLimit: 150,
    relatedLessonId: 'wacc',
  },

  {
    id: 'val-005',
    type: 'technical',
    category: 'valuation',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'When would you use EV/EBITDA versus P/E as a valuation multiple?',
    followUps: [
      'Name an industry where P/E is the preferred metric.',
      'Why can\'t you use EBITDA for financial companies?',
      'What is EV/Revenue and when is it appropriate?',
    ],
    modelAnswer: `EV/EBITDA is generally preferred for most industrial and operational businesses because it's capital structure neutral — it uses enterprise value (which includes debt) against EBITDA (which is pre-interest). This makes it comparable across companies with different leverage levels.

EV/EBITDA is better when:
- Comparing companies with different capital structures
- Analyzing highly leveraged companies (LBOs, post-acquisition)
- Industries where D&A varies significantly (real estate, industrials)
- Cross-border comparisons (different tax regimes)

P/E (Price/Earnings) is better when:
- Analyzing financial companies like banks and insurance companies, where revenue and "profits" mean something fundamentally different, and debt is a raw material rather than a financing choice
- Companies in the same industry with similar capital structures where EPS growth is the key driver
- Retail investors are the primary audience

EV/Revenue is used for high-growth or unprofitable companies where EBITDA is negative (e.g., early-stage SaaS, biotech) — though it's a cruder metric since it ignores margins entirely.`,
    keyPoints: [
      'capital structure|leverage',
      'ev/ebitda|enterprise value',
      'p/e|price earnings|net income',
      'financial companies|banks|insurance',
      'interest|pre-interest',
      'comparable|comparison',
      'ev/revenue|unprofitable|negative ebitda',
    ],
    timeLimit: 90,
    relatedLessonId: 'valuation-multiples',
  },

  {
    id: 'val-006',
    type: 'technical',
    category: 'valuation',
    difficulty: 3,
    firmTypes: ['bb', 'eb'],
    question: 'Why would two companies in the same industry trade at very different EV/EBITDA multiples?',
    followUps: [
      'What is a "premium multiple" and how would you justify it to a client?',
      'If Company A trades at 15x and Company B at 8x, is Company A overvalued?',
    ],
    modelAnswer: `Multiple differences within an industry reflect differences in quality, growth, and risk. The key drivers:

1. Growth Rate: Higher-growth companies deserve higher multiples because investors are paying for future earnings. A company growing at 25% should trade at a premium to one growing at 5%.

2. Margin Profile: Higher EBITDA margins mean better FCF conversion and more earnings durability. Companies with 40% EBITDA margins deserve higher multiples than 15% margin peers.

3. Revenue Quality and Predictability: Recurring revenue (SaaS subscriptions) is more valuable than one-time revenue (project-based work). High revenue visibility justifies premium multiples.

4. Capital Intensity: Asset-light businesses convert more EBITDA to cash. Capital-intensive businesses require constant CapEx, reducing real FCF — justifying lower EV/EBITDA multiples.

5. Market Position: A #1 or #2 player with pricing power and switching costs deserves a premium over a fragmented market participant.

6. Balance Sheet Risk: Heavily leveraged companies trade at discounts due to financial risk.

7. Management Quality: Proven management teams and strong governance attract premium multiples.

A 15x vs 8x difference could be entirely justified if one company has higher growth, better margins, more recurring revenue, and a stronger competitive position.`,
    keyPoints: [
      'growth rate|revenue growth',
      'margins|margin profile|ebitda margin',
      'recurring revenue|revenue quality|predictability',
      'capital intensity|asset-light|capex',
      'competitive position|market share|moat|switching costs',
      'leverage|balance sheet',
    ],
    timeLimit: 120,
    relatedLessonId: 'valuation-multiples',
  },

  // ─── M&A ─────────────────────────────────────────────────────────────────

  {
    id: 'ma-001',
    type: 'technical',
    category: 'ma',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Walk me through an accretion/dilution analysis for a merger.',
    followUps: [
      'If a deal is dilutive, does that mean it\'s a bad deal?',
      'What\'s the "breakeven synergy" and how do you calculate it?',
      'When is a stock deal more likely to be accretive than a cash deal?',
    ],
    modelAnswer: `Accretion/dilution analysis compares the acquirer's standalone EPS to the combined company's pro forma EPS after the deal closes.

The steps:
1. Calculate the target's contribution to earnings: Target Net Income – (after-tax cost of financing the acquisition)
2. Calculate the new share count if paying in stock, or the interest expense if paying in cash/debt
3. Pro Forma Net Income = Acquirer NI + Target NI – Financing Cost + Synergies (after-tax)
4. Divide by pro forma diluted share count to get Pro Forma EPS
5. Compare: If PF EPS > Standalone EPS → Accretive; if less → Dilutive

For cash deals: It's accretive if the target's earnings yield (Net Income / Deal Value) exceeds the after-tax cost of debt.

For stock deals: It's accretive if the target's P/E is lower than the acquirer's P/E (i.e., the acquirer buys cheaper earnings than its own).

Important caveat: Accretion/dilution is an accounting metric, not an economic one. A deal can be EPS accretive but destroy value if the acquirer overpays and earns a return below its cost of capital. The better test is IRR on the incremental investment.`,
    keyPoints: [
      'eps|earnings per share',
      'accretive|dilutive',
      'pro forma',
      'synergies',
      'earnings yield|p/e ratio',
      'cost of debt|financing cost',
      'share count|shares outstanding',
      'economic value|cost of capital|return',
    ],
    timeLimit: 150,
    relatedLessonId: 'accretion-dilution',
  },

  {
    id: 'ma-002',
    type: 'technical',
    category: 'ma',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'What types of synergies exist in M&A, and how do you value them?',
    followUps: [
      'Which synergies are most credible to investors?',
      'How do you account for integration costs?',
      'If synergies are worth $200M in PV, how much of that can a buyer justify paying as a premium?',
    ],
    modelAnswer: `Synergies are benefits that a combined entity realizes that neither company could achieve standalone. They come in two types:

Cost Synergies (more certain, valued at full credit):
- Headcount reduction (eliminating duplicate functions: finance, legal, HR)
- Facility consolidation (closing redundant offices, plants)
- Purchasing/procurement savings (scale discounts)
- IT system rationalization

Revenue Synergies (more speculative, often discounted 30-50%):
- Cross-selling products to combined customer base
- Geographic expansion using target's distribution
- Pricing power from reduced competition

To value synergies: PV of Synergies = Annual Run-Rate Synergies / WACC (in perpetuity, simplified). A $50M synergy at 10% WACC = $500M in PV. Phase-in the synergies over 1-3 years for realism.

Integration costs must be subtracted — it costs money to achieve synergies (severance, system integration, consultants).

How much premium is justified? Theoretically, the buyer should pay up to 100% of synergy value to the seller, but in practice, buyers try to retain some synergy value for their shareholders. Bankers often show clients a "synergy sharing" analysis — at what price does the buyer share too much value with the seller?`,
    keyPoints: [
      'cost synergies|cost savings',
      'revenue synergies',
      'headcount|personnel|people',
      'facilities|consolidation',
      'integration costs|one-time',
      'present value|pv|wacc',
      'run-rate',
      'speculative|discounted|credible',
    ],
    timeLimit: 120,
    relatedLessonId: 'synergies',
  },

  {
    id: 'ma-003',
    type: 'technical',
    category: 'ma',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'When would an acquirer prefer a stock deal versus a cash deal?',
    followUps: [
      'What is a "collar" in M&A and why is it used?',
      'How does deal structure affect the seller\'s tax treatment?',
    ],
    modelAnswer: `The choice between stock and cash consideration involves several trade-offs:

Prefer Stock When:
- The acquirer's stock is highly valued (high P/E) — issuing shares at a premium is cheaper than paying cash
- The deal is large relative to the acquirer's cash/debt capacity — stock avoids balance sheet stress
- The acquirer wants the seller to share in post-deal integration risk
- The acquirer is uncertain about deal value and wants the seller to have "skin in the game"
- Seller wants to defer capital gains taxes (stock deals can be tax-free reorganizations)

Prefer Cash When:
- The acquirer's stock is undervalued — issuing shares at a discount is costly
- The acquirer has strong cash generation or access to cheap debt
- The seller strongly prefers certainty (cash has no execution risk)
- The acquirer wants to capture all synergy value without sharing it
- There are concerns about diluting existing shareholders significantly

A combination deal often works best — it gives the seller some upside participation through stock while providing cash certainty.

For the seller: cash deals are typically taxable immediately at capital gains rates, while stock deals can be structured as tax-free reorganizations where the seller defers taxes until they sell the acquirer's shares.`,
    keyPoints: [
      'stock|shares|equity consideration',
      'cash',
      'dilution|dilutive',
      'highly valued|premium|overvalued',
      'tax|tax-free|capital gains',
      'certainty|execution risk',
      'debt capacity|balance sheet',
    ],
    timeLimit: 90,
    relatedLessonId: 'deal-structure',
  },

  {
    id: 'ma-004',
    type: 'technical',
    category: 'ma',
    difficulty: 3,
    firmTypes: ['bb', 'eb'],
    question: 'How do you determine how much a strategic buyer should pay for a target?',
    followUps: [
      'How does your analysis change if there are competing bidders?',
      'What is a "fairness opinion" and when is it required?',
    ],
    modelAnswer: `Determining the maximum price a strategic buyer should pay requires analyzing both standalone value and synergy value.

Step 1 — Standalone Value: Conduct full valuation (comps, precedent transactions, DCF) on the target as a standalone business. This sets the floor — no rational acquirer pays less than standalone value.

Step 2 — Synergy Analysis: Identify all cost and revenue synergies achievable. Calculate PV of synergies net of integration costs.

Step 3 — Maximum Walk-Away Price: Standalone Value + Synergy PV = theoretical maximum. Paying above this destroys value for the acquirer's shareholders.

Step 4 — Return Analysis: Model the deal at various purchase prices and calculate IRR/ROIC. The deal should earn at least the acquirer's cost of capital.

Step 5 — Structural Considerations: Factor in deal structure (cash vs. stock), financing costs, and EPS impact.

In practice, competitive dynamics drive the final price. In an auction process, competitive tension pushes prices up. The seller's bank uses multiple valuation methodologies to anchor high; the buyer's bank uses them to justify the lowest reasonable price.

As the buyer's banker, you want to know the maximum you can pay (walk-away price) but negotiate to pay as little as possible — capturing synergy value for your client's shareholders rather than giving it all to the seller.`,
    keyPoints: [
      'standalone value',
      'synergies|synergy value',
      'walk-away price|maximum price',
      'irr|return on invested capital|roic|cost of capital',
      'competitive|auction|bidders',
      'fairness opinion',
      'accretion|eps impact',
    ],
    timeLimit: 120,
    relatedLessonId: 'ma-intro',
  },

  // ─── LBO ─────────────────────────────────────────────────────────────────

  {
    id: 'lbo-001',
    type: 'technical',
    category: 'lbo',
    difficulty: 1,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'What is an LBO and how does it work? What makes a good LBO candidate?',
    followUps: [
      'Why do PE firms use leverage in LBOs?',
      'Walk me through how PE firms make money in an LBO.',
      'What\'s the typical hold period for a PE investment?',
    ],
    modelAnswer: `An LBO (Leveraged Buyout) is the acquisition of a company using significant borrowed money, where the target's assets and cash flows serve as collateral for the debt. A PE firm puts in a relatively small equity check and finances the rest with debt.

How it works: A PE firm identifies a target, conducts due diligence, raises debt financing (typically 4-6x EBITDA from banks and credit markets), and contributes equity (typically 30-40% of total deal value). The target's cash flows service the debt over the hold period (usually 5 years). When the PE firm sells (exit), the equity value has grown because: (1) EBITDA grew, (2) the exit multiple may have expanded, and (3) debt was paid down — all three increase equity value.

Good LBO candidates have:
- Strong, predictable, recurring cash flows to service debt
- Low existing leverage (room to add debt)
- Non-cyclical business (can handle debt in downturns)
- Strong market position and pricing power
- Identifiable operational improvements for EBITDA growth
- Clear exit path (strategic buyer or IPO market)
- Tangible assets that serve as collateral

PE firms target 20%+ IRR and 2-3x MOIC over 5 years. They make money through: EBITDA growth (biggest driver), multiple expansion (selling at higher multiple than they bought), and debt paydown (equity grows as debt shrinks).`,
    keyPoints: [
      'leveraged buyout|lbo',
      'debt|leverage|borrowed',
      'cash flows|service debt',
      'private equity|pe firm',
      'equity|equity check',
      'irr|moic|return',
      'predictable cash flows|recurring',
      'exit|sell|exit strategy',
      'ebitda growth|operational improvement',
    ],
    timeLimit: 120,
    relatedLessonId: 'lbo-intro',
  },

  {
    id: 'lbo-002',
    type: 'technical',
    category: 'lbo',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Walk me through the key steps in building an LBO model.',
    followUps: [
      'What is a sources and uses table?',
      'How does the debt schedule work?',
      'What is cash sweep and why is it important?',
    ],
    modelAnswer: `An LBO model determines what price a PE firm can pay and what returns they'll generate. Here are the key steps:

Step 1 — Transaction Assumptions: Set entry multiple (EV/EBITDA), purchase price, transaction fees, and desired debt/equity split.

Step 2 — Sources & Uses: Sources (where money comes from) must equal Uses (where it goes). Uses = purchase price + fees. Sources = senior debt + junior debt + PE equity.

Step 3 — Operating Model: Project 5-year income statement, CapEx, and working capital. Key drivers: revenue growth, EBITDA margin expansion, and FCF generation.

Step 4 — Debt Schedule: Model each debt tranche separately. Calculate mandatory amortization (typically 1% per year for TLB), interest expense, and optional cash sweep prepayments. Beginning balance × interest rate = interest expense; FCF above minimum cash repays debt.

Step 5 — Exit: Assume an exit multiple (EV/EBITDA) × terminal year EBITDA = exit EV. Subtract remaining debt to get equity proceeds.

Step 6 — Returns Analysis: MOIC = Equity Proceeds / Initial Equity. Solve for IRR. Run a sensitivity table across entry multiples, exit multiples, and EBITDA scenarios.

The model is an iterative process — change entry price until returns meet the fund's targets (typically 20%+ IRR).`,
    keyPoints: [
      'sources and uses',
      'entry multiple',
      'operating model|projection',
      'debt schedule',
      'amortization|cash sweep',
      'exit multiple',
      'moic|irr|returns',
      'sensitivity|scenario',
      'equity proceeds',
    ],
    timeLimit: 150,
    relatedLessonId: 'lbo-model',
  },

  {
    id: 'lbo-003',
    type: 'technical',
    category: 'lbo',
    difficulty: 2,
    firmTypes: ['bb', 'eb'],
    question: 'What are the main drivers of IRR in an LBO? How do you improve returns?',
    followUps: [
      'If you can only improve one driver, which would have the biggest impact?',
      'What is "multiple expansion" and why is it risky to rely on it?',
    ],
    modelAnswer: `IRR in an LBO has three main drivers:

1. EBITDA Growth (most important, most within control): Growing EBITDA increases both the exit EV (which is EBITDA × exit multiple) and the equity value. This is the most sustainable and credible return driver — PE firms add value through operational improvements, revenue growth, bolt-on acquisitions, and margin enhancement.

2. Multiple Expansion (partially in control): If you buy at 8x EBITDA and sell at 10x, the multiple expansion directly increases EV at exit. PE firms try to time the market and sell during favorable M&A cycles. However, this is risky — you can't control market multiples at exit.

3. Leverage/Debt Paydown (structural, always works): As the company's FCF pays down debt, equity value grows even if EV stays flat. Every $1 of debt repaid increases equity value by $1. This is the "deleveraging" benefit of LBOs.

To improve returns: Pay less at entry (lower entry multiple has the most immediate impact), grow EBITDA more aggressively, optimize the capital structure (use maximum leverage the business can safely support), and exit during favorable market conditions.

The risk: Relying on multiple expansion is a bet on market conditions. If you buy at 10x and the market compresses to 8x at exit, you face "multiple compression" which destroys returns regardless of how well operations went.`,
    keyPoints: [
      'ebitda growth|operational improvement',
      'multiple expansion|buy low sell high',
      'leverage|debt paydown|deleveraging',
      'entry multiple|pay less',
      'exit multiple',
      'fcf|free cash flow',
      'risk|compression',
    ],
    timeLimit: 120,
    relatedLessonId: 'returns-analysis',
  },

  {
    id: 'lbo-004',
    type: 'technical',
    category: 'lbo',
    difficulty: 3,
    firmTypes: ['bb', 'eb'],
    question: 'How do you determine the maximum leverage a company can support in an LBO?',
    followUps: [
      'What are debt covenants and why do lenders require them?',
      'What is the difference between a maintenance covenant and an incurrence covenant?',
    ],
    modelAnswer: `Maximum leverage is determined by the company's ability to service debt from its free cash flows while maintaining adequate financial cushion. The analysis involves:

1. Debt Service Coverage: Lenders want EBITDA / Interest Expense (coverage ratio) of at least 2.0-2.5x in a base case. Under stress scenarios, coverage should remain above 1.5x.

2. Leverage Ratio: Banks typically lend up to 4.0-5.5x EBITDA in senior secured debt (6.0-7.0x total) depending on market conditions and business quality. Stable, high-quality businesses support more leverage.

3. Cash Flow Sweep Analysis: Model FCF generation across scenarios. The company must generate enough FCF to pay interest, mandatory amortization, and maintain minimum cash — even in a downside case.

4. Asset Coverage: For secured debt, lenders assess collateral value. Real assets (plants, equipment) support more secured debt than intangibles.

5. Credit Market Conditions: Leverage levels are partly market-driven. In 2021's loose credit market, LBOs routinely achieved 6x+ leverage. In 2023's tighter market, 4.5x was more typical.

6. Business Model: Cyclical businesses (auto, commodities) support less leverage than defensive businesses (software, food) because their FCF is less predictable.

Practical test: build a downside scenario where revenue drops 15-20% and EBITDA falls 25-30%. If the company can still service its debt without covenant violations, that leverage level is supportable.`,
    keyPoints: [
      'debt service coverage|coverage ratio',
      'ebitda/interest|interest coverage',
      'leverage ratio|4x|5x|6x ebitda',
      'free cash flow|fcf|cash sweep',
      'covenants|maintenance covenant',
      'stress|downside scenario',
      'asset coverage|collateral',
      'cyclical|defensive',
    ],
    timeLimit: 120,
    relatedLessonId: 'lbo-capital-structure',
  },

  // ─── MARKETS ─────────────────────────────────────────────────────────────

  {
    id: 'mkt-001',
    type: 'technical',
    category: 'markets',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Pitch me a stock. What company would you buy today and why?',
    followUps: [
      'What are the key risks to your thesis?',
      'How did you arrive at your valuation?',
      'What would make you change your view?',
    ],
    modelAnswer: `[Note: This answer should reflect a genuine, well-researched view. Here's the structure:]

I'd buy [Company Name] at current levels for three reasons:

1. Compelling Valuation: The stock trades at [X]x forward EV/EBITDA vs. peers at [Y]x — implying [Z]% upside to close the discount. The discount is unwarranted because [specific reason: the market is mispricing a near-term catalyst, ignoring a growing segment, etc.]

2. Strong Business Fundamentals: [Company] benefits from [durable competitive advantage — network effects, switching costs, pricing power, scale]. The business generates [X%] FCF margin with [Y%] revenue growth — above the peer median.

3. Near-Term Catalyst: [Specific event: new product launch, margin improvement, capital return, regulatory clarity] in the next 12 months that could re-rate the stock.

Key risks: [Name 2-3 genuine risks — competitive threats, macro sensitivity, regulatory risk, balance sheet concerns]

Valuation: Using a [10%] discount to peers on [15x] forward EBITDA = [target price] or [X%] upside.

The key is demonstrating: you follow the markets, you understand valuation, you can think critically about risk/reward, and you have a genuine view — not just a name.`,
    keyPoints: [
      'valuation|multiple|discount|premium',
      'competitive advantage|moat|switching costs',
      'catalyst|near-term|driver',
      'risk|downside',
      'revenue growth|fcf|margins',
      'upside|target price',
    ],
    timeLimit: 150,
    relatedLessonId: 'valuation-intro',
  },

  {
    id: 'mkt-002',
    type: 'technical',
    category: 'markets',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Tell me about a recent M&A deal that caught your attention. Why did it make sense (or not)?',
    followUps: [
      'How would you have advised the seller?',
      'Was the price fair?',
      'What synergies do you think the acquirer is counting on?',
    ],
    modelAnswer: `[Structure for any deal answer:]

I've been following [Deal Name] — [Acquirer] acquiring [Target] for [$X billion / XxEBITDA].

The strategic rationale: [Acquirer] is buying [Target] primarily for [strategic reason: geographic expansion, vertical integration, technology capability, eliminating a competitor]. This fits [Acquirer]'s stated M&A strategy of [building out X segment / expanding into Y market].

What makes sense: [2-3 specific points — synergies, market position, growth acceleration]. At [X]x EBITDA, the price represents a [Y%] premium to the 30-day VWAP, which is [in-line with / above / below] precedent transaction multiples in this sector.

What I'm skeptical of: [Revenue synergies that seem aggressive / integration complexity / cultural differences / antitrust risk / leverage level].

If I were advising the seller: [I would have run a broader auction process / accepted this price given limited alternatives / pushed for a higher price given the synergy value to the buyer].

The key is showing you've genuinely read about the deal, understand the strategic logic, and can apply financial frameworks — not just recite headlines.`,
    keyPoints: [
      'strategic rationale|synergies',
      'premium|multiple|valuation',
      'acquisition price|ebitda|revenue',
      'risk|concern|skeptical',
      'seller|buyer|acquirer',
      'precedent transactions|comparable',
    ],
    timeLimit: 120,
    relatedLessonId: 'ma-intro',
  },

  // ─── BEHAVIORAL ──────────────────────────────────────────────────────────

  {
    id: 'beh-001',
    type: 'behavioral',
    category: 'behavioral',
    difficulty: 1,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Tell me about yourself.',
    followUps: [
      'What drew you to investment banking specifically?',
      'Why M&A/capital markets/restructuring [specific group]?',
      'Where do you see yourself in 5-10 years?',
    ],
    modelAnswer: `The best "tell me about yourself" answers are 90-120 seconds, structured, and tell a coherent story connecting your background to IB:

Structure: Early background → education highlights → professional experience → why IB

Example: "I grew up in [city] and developed an early interest in business watching [relevant anecdote]. At [School], I studied [major] and spent two years in [club/organization] which gave me exposure to [financial analysis/deal work]. Last summer I interned at [firm] where I [specific accomplishment]. That experience confirmed that I want to pursue investment banking because [genuine reason: deal complexity, client-facing work, analytical rigor, career foundation]. I'm particularly interested in [specific coverage group or product] because [specific reason]. I'm very excited about the opportunity at [Firm] given [specific reasons about the firm's deal flow/culture/team]."

Key principles:
- Be specific, not generic
- Show progression and intentionality
- Demonstrate genuine interest in IB (not just because it pays well)
- Customize for the specific firm and group
- End on a forward-looking note about why you're here`,
    keyPoints: [
      'background|experience',
      'education|school|university',
      'why ib|investment banking|interest',
      'internship|work experience',
      'specific firm|why here',
      'future|goal|career',
    ],
    timeLimit: 120,
    relatedLessonId: undefined,
  },

  {
    id: 'beh-002',
    type: 'behavioral',
    category: 'behavioral',
    difficulty: 1,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Why investment banking? Why not consulting, PE, or corporate finance?',
    followUps: [
      'Why not go directly into private equity?',
      'What do you know about what the day-to-day of an analyst looks like?',
    ],
    modelAnswer: `The best "why IB" answers are genuine, specific, and show understanding of the actual work:

Strong answer structure:
1. What attracts you to IB specifically (not just "finance")
2. Evidence that you understand the work
3. Why IB is the right foundation for your long-term goals

Key themes that resonate:
- Intellectual depth of deal analysis: "I want to develop deep expertise in financial analysis, valuation, and deal structuring — skills that form the foundation of high finance careers."
- Client-facing advisory work: "IB uniquely combines analytical rigor with strategic advisory — I want to help companies make their most important decisions."
- Breadth of exposure: "As an analyst, I'll work across multiple industries and transaction types — the learning curve is steep and the exposure is unmatched."
- Transaction experience: "I want to work on live transactions, not just analysis — the stakes and pace of IB is what excites me."
- Career foundation: "Banking builds a skill set — modeling, deal structuring, client communication — that is valuable wherever I go next."

Avoid: Saying it's the money, claiming you want to be a banker forever if that's not true, being unable to articulate what analysts actually do.`,
    keyPoints: [
      'analysis|analytical|financial skills',
      'transactions|deals',
      'client|advisory|strategic',
      'learning|foundation|career',
      'specific reason|genuine interest',
      'understand the work|day-to-day',
    ],
    timeLimit: 90,
    relatedLessonId: undefined,
  },

  {
    id: 'beh-003',
    type: 'behavioral',
    category: 'behavioral',
    difficulty: 1,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Why [this specific firm]?',
    followUps: [
      'What do you know about our recent deal activity?',
      'Have you spoken to any analysts or associates at our firm?',
    ],
    modelAnswer: `"Why this firm" answers must be specific, researched, and genuine. Generic answers are immediately obvious and disqualifying.

Structure:
1. Specific knowledge of the firm's strengths/reputation
2. Cultural/team fit
3. Group-specific reasons (deal flow, sector coverage)
4. Personal connection (conversations with bankers, alumni)

For Bulge Brackets (GS, MS, JPM): Emphasize deal scale, brand, client relationships, global reach, and the learning environment for analysts.

For Elite Boutiques (Evercore, Lazard, PJT): Emphasize independence (no financing conflicts), advisory focus, sophisticated deal work, and lean team structures where analysts get more responsibility.

For Middle Market (Jefferies, HL, William Blair): Emphasize breadth (generalist vs. siloed), faster career progression, deal economics in certain sectors, or regional presence.

Always include:
- Name a specific recent deal you found impressive
- Reference a banker you've spoken with (if true)
- Show you've done research beyond the website
- Connect it to your long-term goals

Never say: "Your firm is one of the best" (too generic) or "I applied everywhere" (even if true, don't say it).`,
    keyPoints: [
      'specific firm|culture|reputation',
      'deal|transaction|recent deal',
      'banker|spoke with|networked',
      'research|know about',
      'group|sector|product',
    ],
    timeLimit: 90,
    relatedLessonId: undefined,
  },

  {
    id: 'beh-004',
    type: 'behavioral',
    category: 'behavioral',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Tell me about a time you worked under significant pressure or faced a tight deadline. How did you handle it?',
    followUps: [
      'What would you do differently in hindsight?',
      'How do you manage stress generally?',
    ],
    modelAnswer: `Use the STAR method: Situation → Task → Action → Result

Strong answer structure:
Situation: Set the context — what was the project, what made it high-pressure (tight deadline, conflicting demands, high stakes)?

Task: What were you personally responsible for? Be specific about your role.

Action: Walk through your specific steps — how did you prioritize? How did you communicate with your team/manager? What skills did you deploy? Show judgment and problem-solving.

Result: Quantify the outcome if possible. What was delivered and what was the impact?

Example themes that work well for IB:
- Completing a deliverable overnight for a pitch or presentation
- Managing multiple competing deadlines during recruiting season
- Leading a team project under time constraints
- Recovering from a technical problem (model error, system crash) quickly

What interviewers are looking for:
- Do you stay calm and structured under pressure, or do you panic?
- Do you communicate proactively when things get difficult?
- Do you prioritize intelligently (most impactful work first)?
- Are you resilient? Banking involves long hours and stressful situations — can you handle it?

Avoid: Choosing a low-stakes "pressure" situation, or blaming others for the pressure.`,
    keyPoints: [
      'star|situation|task|action|result',
      'deadline|pressure|high stakes',
      'prioritize|manage time',
      'communicate|team|manager',
      'outcome|result|delivered',
      'calm|structured|organized',
    ],
    timeLimit: 120,
    relatedLessonId: undefined,
  },

  {
    id: 'beh-005',
    type: 'behavioral',
    category: 'behavioral',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'What is your greatest weakness?',
    followUps: [
      'How are you actively working on it?',
      'Give me a specific example where this weakness showed up.',
    ],
    modelAnswer: `The "greatest weakness" question is a test of self-awareness and intellectual honesty — not a trick question. Interviewers know most candidates will give a "managed weakness," but they want to see genuine reflection.

What NOT to do:
- "I work too hard / I'm a perfectionist" — universally mocked by interviewers
- State a fatal flaw ("I'm bad at Excel" for an analyst role)
- Claim you have no weaknesses

What works:
Choose a genuine area of development that is:
1. Real (not fake humility)
2. Not disqualifying for the role
3. Being actively addressed with a specific action plan

Example structure: "One area I'm actively working on is [public speaking / delegation / attention to the big picture vs. details]. In the past, I've [specific example where this showed up]. Since recognizing this, I've [specific steps taken: joined a club, asked for feedback, taken a course, volunteered to present]. I've already seen [specific improvement]."

Good genuine weaknesses for IB candidates:
- Sometimes over-focusing on one task and losing sight of priorities
- Public speaking confidence (joining Toastmasters to address)
- Asking for help too late (now more proactive about escalating)
- Difficulty delegating when working in teams`,
    keyPoints: [
      'genuine|real weakness',
      'self-aware|honest',
      'example|specific situation',
      'working on|improving|steps taken|action plan',
      'growth|improvement',
      'not disqualifying',
    ],
    timeLimit: 90,
    relatedLessonId: undefined,
  },

  {
    id: 'beh-006',
    type: 'behavioral',
    category: 'behavioral',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Tell me about a time you had a conflict with a team member or colleague. How did you resolve it?',
    followUps: [
      'What would you do differently?',
      'How do you handle disagreements with someone more senior than you?',
    ],
    modelAnswer: `This question tests maturity, communication skills, and professionalism. Interviewers want to see how you handle interpersonal challenges — a critical skill in banking where you work in tight teams under pressure.

STAR structure:
Situation: Describe a specific conflict — ideally work or school-related, not personal. Choose one where you played a constructive role.

Task: What was your shared goal? What made the conflict particularly challenging?

Action: What did YOU do? Focus on your actions, not blaming the other party. Show:
- You addressed it directly (didn't gossip or avoid)
- You listened to their perspective
- You found common ground or escalated appropriately
- You stayed focused on the shared goal, not ego

Result: What was the resolution? What was the relationship like after?

Strong approaches:
- Proactively seeking a 1:1 conversation to understand the other person's perspective
- Separating the disagreement about approach from the shared goal
- Escalating to a manager when appropriate (not as tattling, but as seeking guidance)

What to avoid:
- Making yourself entirely blameless (not credible)
- Stories where the conflict is ongoing or unresolved
- Choosing a conflict with a senior person and making them the villain`,
    keyPoints: [
      'conflict|disagreement|tension',
      'addressed directly|conversation',
      'listened|perspective|understanding',
      'resolution|resolved|outcome',
      'team|colleague|collaboration',
      'communication|professional',
    ],
    timeLimit: 90,
    relatedLessonId: undefined,
  },

  {
    id: 'beh-007',
    type: 'behavioral',
    category: 'behavioral',
    difficulty: 1,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Do you have any questions for me?',
    followUps: [],
    modelAnswer: `Always have 2-3 thoughtful questions prepared. This is an opportunity to demonstrate genuine interest and intelligence. Never say "No, I think you've covered everything."

Excellent questions to ask:

About the group's work:
- "What has been your most memorable or complex deal, and what made it challenging?"
- "What does the team's current deal pipeline look like? Are there specific sectors or deal types you're particularly focused on right now?"
- "How has the group evolved over the last few years in terms of focus areas?"

About career development:
- "What's the typical path for analysts in this group? How much do analysts move to other groups or asset classes?"
- "What makes analysts in this group stand out and get promoted?"

About culture/team:
- "What's something about working here that you wish you'd known before you started?"
- "How would you describe the team culture, especially during intense periods?"

About the interviewer personally:
- "What's kept you at [firm] / what do you enjoy most about working here?"

Questions to AVOID:
- Anything easily found on the website
- Questions about compensation or bonus
- Questions that imply you already have offers elsewhere
- Questions that are overly broad or generic`,
    keyPoints: [
      'thoughtful question|question',
      'deal|transaction|pipeline',
      'career|analyst|development',
      'culture|team|enjoy',
      'specific|genuine interest',
    ],
    timeLimit: 60,
    relatedLessonId: undefined,
  },

  {
    id: 'beh-008',
    type: 'behavioral',
    category: 'behavioral',
    difficulty: 2,
    firmTypes: ['bb', 'eb', 'mm'],
    question: 'Walk me through a deal, project, or experience from your resume that you\'re most proud of.',
    followUps: [
      'What was your specific role vs. the team\'s role?',
      'What would you do differently?',
      'What were the key lessons you took away?',
    ],
    modelAnswer: `This question lets you highlight your best experience and showcase relevant skills. Prepare a polished, 90-second answer with clear structure.

Best experiences to pick:
- An internship deal or analysis project with real financial work
- A significant academic project with quantitative rigor
- A leadership experience with clear impact
- Entrepreneurial or extracurricular activities with measurable results

Structure:
1. Context (1-2 sentences): What was the project? What organization? What was the business challenge?
2. Your Role (2-3 sentences): What specifically were YOU responsible for? Be precise about your contribution vs. the team's.
3. Process (3-4 sentences): What analysis did you do? What challenges did you overcome? Show technical skills where relevant.
4. Outcome (1-2 sentences): What was the result? Quantify if possible (deal value, cost saved, % improvement).
5. Lesson (1 sentence): What did you learn that you'll apply in banking?

Key mistakes to avoid:
- Saying "we" for everything (own your contribution)
- Being vague about the actual work done
- Choosing an experience with no measurable outcome
- Forgetting to connect it to why it prepared you for banking`,
    keyPoints: [
      'specific project|deal|experience|accomplishment',
      'your role|responsibility|contribution',
      'process|analysis|work done',
      'outcome|result|impact|quantify',
      'learned|lesson|takeaway',
    ],
    timeLimit: 120,
    relatedLessonId: undefined,
  },

  // ─── ADVANCED TECHNICAL ──────────────────────────────────────────────────

  {
    id: 'adv-001',
    type: 'technical',
    category: 'valuation',
    difficulty: 3,
    firmTypes: ['bb', 'eb'],
    question: 'A company has $200M in revenue, 20% EBITDA margins, and is growing at 15% per year. Walk me through a rough valuation.',
    followUps: [
      'What multiple range would you apply?',
      'How does the growth rate affect which methodology you rely on most?',
      'If this were a distressed company, how would your approach change?',
    ],
    modelAnswer: `Let me walk through a quick triangulation across the three methodologies.

Starting facts: Revenue $200M, EBITDA $40M (20% × $200M), growing 15% annually.

Trading Comps: For a company growing 15% with 20% EBITDA margins, I'd look at comparable companies in the same industry. Let's assume this is a business services company — peers might trade at 10-14x EV/EBITDA. At the midpoint (12x): EV = 12 × $40M = $480M. On a revenue basis: 2.0-2.5x EV/Revenue → $400-500M EV.

Precedent Transactions: M&A deals in this space would typically command a 20-30% control premium over trading comps → $576-624M EV range (12x × 1.2-1.3 = 14-15.6x EBITDA). So $560-$650M.

DCF: At 15% growth, 20% EBITDA margins, and assuming margins expand to 24% over 5 years with growth decelerating to 8% in the terminal year, and using 9% WACC and 3% terminal growth: I'd estimate a rough terminal value of (Year 5 EBITDA × 10-12x) discounted back plus PV of FCFs. This yields approximately $450-600M depending on exact assumptions.

Summary: Triangulating across methodologies, I'd arrive at a valuation range of approximately $480-650M for this business, with comps at the low end and precedent transactions at the high end.`,
    keyPoints: [
      'ebitda|$40m|margins',
      'trading comps|multiple|ev/ebitda',
      'precedent transactions|control premium',
      'dcf',
      'range|triangulate',
      'wacc|discount rate',
      'terminal value',
      'football field|low end|high end',
    ],
    timeLimit: 150,
    relatedLessonId: 'valuation-intro',
  },

  {
    id: 'adv-002',
    type: 'technical',
    category: 'accounting',
    difficulty: 3,
    firmTypes: ['bb', 'eb'],
    question: 'What is deferred revenue and how does it flow through the three financial statements when it is recognized?',
    followUps: [
      'Why do acquirers hate deferred revenue?',
      'Give me a real-world example of a company with significant deferred revenue.',
    ],
    modelAnswer: `Deferred revenue arises when a company receives cash from customers before delivering goods or services. Common examples: software annual subscriptions paid upfront, gift cards, airline tickets.

How it arises: When cash is collected, it's NOT recognized as revenue. Instead: Cash increases (asset) and Deferred Revenue increases (liability). The revenue hasn't been "earned" yet.

When it's recognized: As the company delivers the service/product (performance obligation satisfied), Deferred Revenue decreases (liability goes down) and Revenue increases. Cash is not affected at this point — cash was already received.

Three statement flow upon recognition:
- Income Statement: Revenue increases → drives EBITDA, EBIT, and Net Income higher
- Cash Flow Statement: No cash impact (cash was received earlier). In operating activities, the decrease in deferred revenue is a negative working capital adjustment (source of cash happened when initially collected)
- Balance Sheet: Deferred Revenue (liability) decreases; Retained Earnings increases through net income

Why acquirers dislike deferred revenue: In M&A, accounting rules (ASC 805) require writing down the target's deferred revenue to fair value at closing. This means the acquirer records less revenue in the months post-close, artificially depressing near-term earnings. Buyers pay for a business assuming it will generate its contracted revenue — the deferred revenue write-down means they don't get full credit for pre-sold services.

SaaS companies (Salesforce, Adobe) and subscription businesses have large deferred revenue balances.`,
    keyPoints: [
      'cash received before|upfront|prepaid',
      'liability',
      'performance obligation|earned|delivered',
      'revenue recognized',
      'no cash impact|cash flow',
      'working capital',
      'asc 805|acquisition|write-down',
      'saas|subscription',
    ],
    timeLimit: 120,
    relatedLessonId: 'accounting-intro',
  },

  {
    id: 'adv-003',
    type: 'technical',
    category: 'ma',
    difficulty: 3,
    firmTypes: ['bb', 'eb'],
    question: 'Walk me through a purchase price allocation (PPA) and explain what goodwill represents.',
    followUps: [
      'What happens to goodwill post-close? What is impairment?',
      'Why does a step-up in assets matter for the acquirer?',
    ],
    modelAnswer: `Purchase Price Allocation (PPA) is the process of allocating the total acquisition price to the fair values of all assets acquired and liabilities assumed, with any remainder going to goodwill.

Steps:
1. Start with the total consideration paid (purchase price)
2. Identify and fair-value all tangible assets: PP&E, inventory, receivables
3. Identify and fair-value intangible assets: customer relationships, trade names, technology, non-competes, backlog. These are assets that exist but weren't necessarily on the target's balance sheet (internally developed intangibles often aren't capitalized under GAAP)
4. Fair-value all liabilities: debt, contingent liabilities, deferred revenue
5. Goodwill = Purchase Price – Fair Value of Net Identifiable Assets

Goodwill represents: the premium paid that isn't attributable to specific identifiable assets — essentially the value of brand reputation, workforce quality, customer relationships not separately valued, strategic positioning, and synergies.

Post-close treatment:
- Goodwill is NOT amortized under US GAAP (but is under IFRS)
- Instead, it's tested for impairment annually (ASC 350). If the business underperforms and the fair value of the reporting unit falls below its carrying value, goodwill is written down — a large non-cash charge that hits net income

Asset step-up matters because the acquired assets are now on the books at higher fair values → more future depreciation and amortization → lower taxable income → tax savings (deferred tax benefit for the acquirer).`,
    keyPoints: [
      'purchase price allocation|ppa',
      'fair value',
      'intangibles|customer relationships|trade names|technology',
      'goodwill|residual|remainder',
      'impairment|write-down',
      'step-up|depreciation|amortization',
      'tax|deferred tax',
      'not amortized|gaap',
    ],
    timeLimit: 120,
    relatedLessonId: 'deal-structure',
  },

];

// Helpers
export function getQuestionsByFirm(firmType: FirmType): InterviewQuestion[] {
  return INTERVIEW_QUESTIONS.filter(q => q.firmTypes.includes(firmType));
}

export function getQuestionsByType(type: QuestionType): InterviewQuestion[] {
  return INTERVIEW_QUESTIONS.filter(q => q.type === type);
}

export function buildInterviewDeck(
  firmType: FirmType,
  mode: 'full' | 'technical' | 'behavioral',
  count = 8,
): InterviewQuestion[] {
  const pool = INTERVIEW_QUESTIONS.filter(q => q.firmTypes.includes(firmType));
  const technical = pool.filter(q => q.type === 'technical');
  const behavioral = pool.filter(q => q.type === 'behavioral');

  let deck: InterviewQuestion[] = [];

  if (mode === 'technical') {
    deck = shuffle(technical).slice(0, count);
  } else if (mode === 'behavioral') {
    deck = shuffle(behavioral).slice(0, count);
  } else {
    // Full: 65% technical, 35% behavioral
    const techCount = Math.round(count * 0.65);
    const behCount = count - techCount;
    deck = [
      ...shuffle(technical).slice(0, techCount),
      ...shuffle(behavioral).slice(0, behCount),
    ];
    deck = shuffle(deck);
  }

  // Always start with an easy question
  deck.sort((a, b) => {
    if (a.difficulty !== b.difficulty) return a.difficulty - b.difficulty;
    return 0;
  });

  return deck;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export interface QuestionScore {
  questionId: string;
  score: number; // 0-100
  coveredPoints: string[];
  missedPoints: string[];
  grade: 'A' | 'B' | 'C' | 'D' | 'F';
  userAnswer: string;
  timeUsed: number; // seconds
}

export function scoreAnswer(
  question: InterviewQuestion,
  answer: string,
  timeUsed: number,
): QuestionScore {
  const text = answer.toLowerCase().trim();

  if (text.length < 30) {
    return {
      questionId: question.id,
      score: 5,
      coveredPoints: [],
      missedPoints: question.keyPoints,
      grade: 'F',
      userAnswer: answer,
      timeUsed,
    };
  }

  const coveredPoints = question.keyPoints.filter(point => {
    const synonyms = point.toLowerCase().split('|').map(s => s.trim());
    return synonyms.some(s => text.includes(s));
  });

  const rawScore =
    question.keyPoints.length > 0
      ? Math.round((coveredPoints.length / question.keyPoints.length) * 100)
      : 60;

  // Small length bonus (encourages thorough answers)
  const lengthBonus = text.length > 300 ? 5 : text.length > 150 ? 2 : 0;
  const finalScore = Math.min(100, rawScore + lengthBonus);

  const grade: QuestionScore['grade'] =
    finalScore >= 85 ? 'A' : finalScore >= 70 ? 'B' : finalScore >= 55 ? 'C' : finalScore >= 35 ? 'D' : 'F';

  return {
    questionId: question.id,
    score: finalScore,
    coveredPoints,
    missedPoints: question.keyPoints.filter(p => !coveredPoints.includes(p)),
    grade,
    userAnswer: answer,
    timeUsed,
  };
}
