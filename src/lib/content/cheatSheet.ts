export interface CheatFormula {
  label: string;
  formula: string;
  note?: string;
}

export interface CheatSection {
  id: string;
  title: string;
  icon: string;
  color: string;
  summary: string;
  keyFormulas: CheatFormula[];
  keyPoints: string[];
  commonMistakes: string[];
  interviewQuestions: string[];
}

export const CHEAT_SECTIONS: CheatSection[] = [
  {
    id: 'three-statements',
    title: 'The Three Financial Statements',
    icon: '📊',
    color: '#4B84FF',
    summary: 'The Income Statement, Balance Sheet, and Cash Flow Statement work together to show a complete picture of a company\'s financial health.',
    keyFormulas: [
      { label: 'Gross Profit', formula: 'Revenue – COGS' },
      { label: 'EBITDA', formula: 'EBIT + D&A' },
      { label: 'Net Income', formula: 'EBT × (1 – Tax Rate)' },
      { label: 'Accounting Equation', formula: 'Assets = Liabilities + Equity' },
      { label: 'Retained Earnings Roll', formula: 'Ending RE = Beginning RE + Net Income – Dividends' },
      { label: 'Free Cash Flow', formula: 'CFO – CapEx' },
      { label: 'Cash Reconciliation', formula: 'Ending Cash = Beginning Cash + CFO + CFI + CFF' },
    ],
    keyPoints: [
      'Income Statement: Measures profitability over a period. Revenue → Gross Profit → EBITDA → EBIT → EBT → Net Income.',
      'Balance Sheet: Snapshot at a point in time. Assets = Liabilities + Shareholders\' Equity. Must always balance.',
      'Cash Flow Statement: Three sections — Operating (CFO), Investing (CFI), Financing (CFF). Indirect method starts with net income.',
      'Net Income flows from IS → Retained Earnings on BS → Starting point of CFS.',
      'D&A reduces EBIT (IS) and PP&E (BS) but is added back in CFO (CFS) because it\'s non-cash.',
      'CapEx flows through CFI (CFS) and increases PP&E (BS) — no IS impact initially.',
      'Ending cash on CFS must equal cash on BS — primary model integrity check.',
      'Profit ≠ Cash: accrual accounting allows revenue recognition without cash receipt.',
    ],
    commonMistakes: [
      'Forgetting to add back D&A in CFO — it\'s non-cash and was already deducted in net income.',
      'Treating CapEx as an IS expense — CapEx is capitalized and depreciated over time.',
      'Not linking net income to retained earnings on the BS.',
      'Mixing up cash accounting vs. accrual accounting for revenue recognition.',
    ],
    interviewQuestions: [
      'Walk me through the three financial statements.',
      'How do the three statements link together?',
      'If depreciation increases by $10 (40% tax rate), walk me through the impact on all three statements.',
      'A company has $50M net income but negative FCF — how is that possible?',
      'What happens to the balance sheet when CapEx increases by $100M?',
    ],
  },

  {
    id: 'ev-equity-value',
    title: 'Enterprise Value vs. Equity Value',
    icon: '🏛️',
    color: '#22D3EE',
    summary: 'Enterprise Value represents total firm value to all capital providers; Equity Value is just the shareholders\' claim.',
    keyFormulas: [
      { label: 'Enterprise Value', formula: 'Market Cap + Total Debt – Cash + Minority Interest + Preferred Stock – Equity Investments' },
      { label: 'Equity Value from EV', formula: 'EV – Net Debt – Minority Interest – Preferred + Equity Investments' },
      { label: 'Net Debt', formula: 'Total Debt – Cash & Equivalents' },
      { label: 'Equity Value (Market Cap)', formula: 'Share Price × Diluted Shares Outstanding' },
      { label: 'Implied Share Price', formula: 'Equity Value / Diluted Shares Outstanding' },
    ],
    keyPoints: [
      'Enterprise Value = cost to acquire the entire business (assume debt, receive cash).',
      'Equity Value = value attributable to common equity shareholders only.',
      'EV is capital structure neutral — ideal for comparing companies with different leverage.',
      'EV-based metrics (EV/EBITDA, EV/Revenue, EV/EBIT) pair EV with pre-interest metrics.',
      'Equity-based metrics (P/E, P/BV) pair equity value with post-interest metrics.',
      'Adding debt increases EV; adding cash decreases EV.',
      'Minority interest is added to EV because the EBITDA of consolidated subsidiaries is fully included, but the minority doesn\'t belong to you.',
      'Equity investments are subtracted from EV (and their income removed from EBITDA) because they\'re non-consolidated.',
    ],
    commonMistakes: [
      'Using Net Income with EV multiples — net income is post-interest, so use equity value instead.',
      'Forgetting minority interest when computing EV from market cap.',
      'Forgetting to subtract cash — EV is about net cost to acquire.',
      'Using book value of debt instead of market value (use market when available).',
    ],
    interviewQuestions: [
      'What is the difference between Enterprise Value and Equity Value?',
      'A company has $500M market cap, $200M debt, and $50M cash. What is the EV?',
      'Why do we add minority interest to EV?',
      'When would you use P/E instead of EV/EBITDA?',
      'Walk me through the bridge from EV to equity value per share.',
    ],
  },

  {
    id: 'valuation',
    title: 'Core Valuation Methodologies',
    icon: '⚖️',
    color: '#10B981',
    summary: 'The three core methodologies — Comps, Precedent Transactions, and DCF — triangulate to produce a valuation range.',
    keyFormulas: [
      { label: 'Implied EV (Comps)', formula: 'Median Multiple × Company Metric' },
      { label: 'Equity Value (from EV)', formula: 'Implied EV – Net Debt' },
      { label: 'FCF to Firm (FCFF)', formula: 'EBIT × (1–t) + D&A – CapEx – ΔNWC' },
      { label: 'Terminal Value (Gordon Growth)', formula: 'FCF_n+1 / (WACC – g)' },
      { label: 'Terminal Value (Exit Multiple)', formula: 'Terminal EBITDA × Exit EV/EBITDA Multiple' },
      { label: 'PV of Cash Flow', formula: 'CF / (1 + WACC)^n' },
      { label: 'DCF Enterprise Value', formula: 'Σ PV(FCFs) + PV(Terminal Value)' },
    ],
    keyPoints: [
      'Comparable Companies: Apply peer trading multiples to subject company. Reflects current market sentiment. No control premium.',
      'Precedent Transactions: Apply deal multiples from past M&A. Includes ~20-40% control premium. Higher than trading comps.',
      'DCF: Present value of projected FCFs + terminal value. Theoretically most rigorous. Highly sensitive to WACC and growth assumptions.',
      'Football Field: Present all three ranges together. Overlap zone = most defensible valuation.',
      'Terminal value typically = 60-80% of total DCF value. Assumptions matter enormously.',
      'Use unlevered FCF (FCFF) in DCF to stay capital-structure neutral, discounted at WACC.',
      'WACC = (E/V)×Re + (D/V)×Rd×(1-t). Cost of equity from CAPM: Rf + β×ERP.',
      'Sensitivity analysis on WACC and terminal growth rate is mandatory to show the range of outcomes.',
    ],
    commonMistakes: [
      'Using the average instead of median for comp multiples — outliers skew the average.',
      'Forgetting the control premium when applying trading comps to an M&A situation.',
      'Using levered FCF in a WACC-based DCF — must be unlevered.',
      'Not running sensitivity analysis — presenting a DCF as a single-point estimate.',
      'Using EBITDA from a single year without normalizing for one-time items.',
    ],
    interviewQuestions: [
      'What are the three main valuation methodologies?',
      'Walk me through a DCF analysis step by step.',
      'Why do precedent transaction multiples exceed trading comp multiples?',
      'What percentage of DCF value typically comes from the terminal value?',
      'How do you select comparable companies?',
      'What happens to DCF value when WACC increases?',
    ],
  },

  {
    id: 'wacc',
    title: 'WACC & Cost of Capital',
    icon: '📐',
    color: '#F5C518',
    summary: 'WACC is the blended cost of all capital sources — it is the discount rate applied to unlevered free cash flows in a DCF.',
    keyFormulas: [
      { label: 'WACC', formula: '(E/V) × Re + (D/V) × Rd × (1 – Tax Rate)', note: 'E = equity value, D = debt, V = E+D' },
      { label: 'Cost of Equity (CAPM)', formula: 'Rf + β × (Rm – Rf)', note: 'Rf = risk-free rate, Rm–Rf = ERP' },
      { label: 'After-Tax Cost of Debt', formula: 'Rd × (1 – Tax Rate)' },
      { label: 'Unlevered Beta', formula: 'βL / (1 + (1–t) × D/E)', note: 'Strips out capital structure effect' },
      { label: 'Relevered Beta', formula: 'βU × (1 + (1–t) × D/E)', note: 'Apply target company\'s capital structure' },
    ],
    keyPoints: [
      'Risk-free rate: Use 10-year US Treasury yield (currently ~4-4.5%).',
      'Equity Risk Premium (ERP): Market premium above risk-free rate, typically 4.5-6% (Damodaran).',
      'Beta: Measures systematic risk. β>1 = more volatile than market; β<1 = less volatile.',
      'For private companies: unlever public comps\' betas, take median, relever at target capital structure.',
      'Cost of debt: Use yield to maturity on long-term debt or weighted average borrowing rate.',
      'Higher leverage → higher WACC if cost of financial distress outweighs tax shield benefit.',
      'Higher WACC → lower DCF value (future cash flows discounted more heavily).',
      'Use market values (not book values) of debt and equity for capital structure weights.',
    ],
    commonMistakes: [
      'Using short-term T-bill rate instead of 10-year treasury for risk-free rate.',
      'Using book value of equity for WACC weights — should use market cap.',
      'Not tax-affecting the cost of debt.',
      'Using a single comp\'s beta without averaging/unlevering multiple peers.',
      'Forgetting to relever beta at the target company\'s capital structure (not the comps\' structures).',
    ],
    interviewQuestions: [
      'Walk me through how you calculate WACC.',
      'How do you calculate beta for a private company?',
      'Why do we multiply cost of debt by (1 – tax rate) in WACC?',
      'What happens to WACC if the company takes on more debt?',
      'What is the equity risk premium and where does it come from?',
    ],
  },

  {
    id: 'lbo',
    title: 'LBO Mechanics',
    icon: '🏦',
    color: '#F43F5E',
    summary: 'An LBO acquisition is financed primarily with debt, targeting 20%+ IRR through EBITDA growth, multiple expansion, and debt paydown.',
    keyFormulas: [
      { label: 'Purchase Price', formula: 'Entry EV/EBITDA Multiple × LTM EBITDA' },
      { label: 'PE Equity Check', formula: 'Purchase Price + Fees – Total Debt Raised' },
      { label: 'Exit Equity Proceeds', formula: 'Exit EV – Remaining Debt at Exit' },
      { label: 'MOIC', formula: 'Total Equity Proceeds / Initial Equity Investment' },
      { label: 'IRR Approximation', formula: 'MOIC^(1/n) – 1', note: 'n = hold period in years' },
      { label: 'Cash Sweep', formula: 'MAX(0, FCF – Min Cash Balance)', note: 'Applied to most expensive debt' },
      { label: 'FCFF (for debt service)', formula: 'EBITDA – Cash Taxes – CapEx – ΔNWC – Interest' },
    ],
    keyPoints: [
      'Sources = Uses: PE equity + debt raised = purchase price + transaction fees.',
      'Good LBO targets: stable FCF, low leverage, pricing power, non-cyclical, clear exit.',
      'Typical leverage: 4-6x EBITDA total debt. Equity = 30-40% of total capitalization.',
      'IRR drivers: EBITDA growth (most controllable) + multiple expansion (market-dependent) + debt paydown (structural).',
      'PE targets: 20%+ gross IRR, 2.0-3.0x MOIC over 5-year hold.',
      'TLB: 7-year tenor, 1% mandatory amortization, ~99% bullet at maturity, SOFR+3-5%.',
      'Covenant-lite loans have no maintenance covenants — preferred by PE for operational flexibility.',
      'Exit options: strategic sale (highest price), secondary buyout, IPO (highest potential, most complex).',
      'IRR falls dramatically with hold period: 3.0x at 3y = 44% IRR vs. 3.0x at 7y = 17% IRR.',
    ],
    commonMistakes: [
      'Using levered FCF to calculate MOIC — entry equity is the denominator, not total EV.',
      'Forgetting transaction fees in the Sources & Uses (fees go in Uses, equity check funds them).',
      'Modeling mandatory amortization incorrectly — TLB is typically 1% per year, not 0%.',
      'Assuming exit multiple = entry multiple — always run sensitivity on exit multiples.',
      'Ignoring the interest expense circularity — interest depends on beginning debt balance.',
    ],
    interviewQuestions: [
      'What is an LBO and how does a PE firm make money?',
      'What makes a good LBO candidate?',
      'Walk me through the steps of building an LBO model.',
      'What are the three drivers of IRR in an LBO?',
      'What is the difference between MOIC and IRR? Which is more important?',
      'Why do PE firms use leverage?',
    ],
  },

  {
    id: 'ma',
    title: 'M&A Concepts',
    icon: '🤝',
    color: '#A855F7',
    summary: 'M&A analysis centers on synergies, deal structure, accretion/dilution, and the process of running an optimal auction.',
    keyFormulas: [
      { label: 'Accretion/Dilution', formula: '(Pro Forma EPS – Acquirer Standalone EPS) / Acquirer Standalone EPS' },
      { label: 'Pro Forma EPS', formula: '(Acquirer NI + Target NI + Synergies – Financing Cost) / PF Share Count' },
      { label: 'Breakeven Synergies', formula: 'Deal Value × (Acquirer After-Tax Yield – Target Earnings Yield)' },
      { label: 'Synergy PV (Perpetuity)', formula: 'Annual Run-Rate Synergies / WACC' },
      { label: 'Control Premium', formula: '(Offer Price – Unaffected Share Price) / Unaffected Share Price' },
      { label: 'Exchange Ratio (Stock Deal)', formula: 'Offer Price Per Target Share / Acquirer Share Price' },
    ],
    keyPoints: [
      'Accretive deal: Pro Forma EPS > Acquirer standalone EPS. Dilutive: Pro Forma EPS < Standalone EPS.',
      'Cash deal accretion: target earnings yield must exceed after-tax cost of financing.',
      'Stock deal accretion: target P/E must be lower than acquirer P/E (buying cheaper earnings).',
      'Accretion/dilution is accounting, not economics — a deal can be accretive but value-destructive.',
      'Control premium = 20-40% typical. Reflects value of 100% control and synergies.',
      'Synergies: Cost synergies (certain, valued at 100%) > Revenue synergies (uncertain, discounted 30-50%).',
      'PPA: allocate purchase price to fair-value assets/liabilities; residual = goodwill.',
      'Goodwill not amortized under US GAAP — tested annually for impairment (ASC 350).',
      'Sell-side process: mandate → CIM → IOIs → management meetings → final bids → SPA → close (6-9 months).',
    ],
    commonMistakes: [
      'Confusing EPS accretion with value creation — focus on ROIC vs. WACC for economic analysis.',
      'Forgetting integration costs when calculating net synergy value.',
      'Using reported EBITDA without normalizing for one-time items (Quality of Earnings adjustments).',
      'Applying trading comp multiples to a control transaction without adding a control premium.',
      'Forgetting that goodwill is not tax-deductible in stock deals but may be in asset deals.',
    ],
    interviewQuestions: [
      'Walk me through an accretion/dilution analysis.',
      'When is a cash deal vs. stock deal preferable?',
      'What types of synergies exist and how do you value them?',
      'What is goodwill and how does it arise in a deal?',
      'Walk me through the sell-side M&A process.',
      'How do you determine the maximum price a strategic buyer should pay?',
    ],
  },

  {
    id: 'key-formulas',
    title: 'Key Formulas & Ratios Reference',
    icon: '📋',
    color: '#F97316',
    summary: 'The essential formulas every investment banking candidate must know cold.',
    keyFormulas: [
      // Profitability
      { label: 'Gross Margin', formula: 'Gross Profit / Revenue' },
      { label: 'EBITDA Margin', formula: 'EBITDA / Revenue' },
      { label: 'EBIT Margin', formula: 'EBIT / Revenue' },
      { label: 'Net Margin', formula: 'Net Income / Revenue' },
      { label: 'ROE', formula: 'Net Income / Average Shareholders\' Equity' },
      { label: 'ROA', formula: 'Net Income / Average Total Assets' },
      { label: 'ROIC', formula: 'NOPAT / Invested Capital', note: 'NOPAT = EBIT × (1-t)' },
      // Leverage
      { label: 'Net Debt / EBITDA', formula: '(Gross Debt – Cash) / EBITDA' },
      { label: 'Interest Coverage', formula: 'EBIT / Interest Expense' },
      { label: 'Debt / Equity', formula: 'Total Debt / Total Equity' },
      // Liquidity
      { label: 'Current Ratio', formula: 'Current Assets / Current Liabilities' },
      { label: 'Quick Ratio', formula: '(Current Assets – Inventory) / Current Liabilities' },
      // Efficiency
      { label: 'DSO', formula: 'Accounts Receivable / Revenue × 365', note: 'Days Sales Outstanding' },
      { label: 'DIO', formula: 'Inventory / COGS × 365', note: 'Days Inventory Outstanding' },
      { label: 'DPO', formula: 'Accounts Payable / COGS × 365', note: 'Days Payable Outstanding' },
      { label: 'Cash Conversion Cycle', formula: 'DSO + DIO – DPO' },
      // Valuation
      { label: 'P/E Ratio', formula: 'Share Price / EPS' },
      { label: 'EV/EBITDA', formula: 'Enterprise Value / EBITDA' },
      { label: 'EV/Revenue', formula: 'Enterprise Value / Revenue' },
      { label: 'Price/Book', formula: 'Share Price / Book Value Per Share' },
    ],
    keyPoints: [
      'Profitability ratios: Gross, EBITDA, EBIT, and Net margins tell you where costs are being incurred.',
      'ROE = Net Margin × Asset Turnover × Equity Multiplier (DuPont decomposition).',
      'Leverage: Net Debt/EBITDA is the primary credit metric. <2x = investment grade; 4-6x = typical LBO.',
      'Liquidity: Current Ratio > 1x means current assets cover short-term obligations.',
      'Working capital: DSO↑ = slower collection (bad); DPO↑ = slower payment (good); DIO↑ = inventory building (context-dependent).',
      'FCF Conversion = FCF / Net Income. >1x suggests high-quality earnings.',
      'Always compare ratios to peers and historical trends — no ratio is meaningful in isolation.',
    ],
    commonMistakes: [
      'Using total debt in Net Debt calculation without subtracting cash — always use net debt.',
      'Confusing EBIT and EBITDA in ratio calculations.',
      'Using EV multiples with equity-level metrics (e.g., EV/Net Income) — wrong pairing.',
      'Not annualizing quarterly figures before computing ratios.',
    ],
    interviewQuestions: [
      'What is the difference between EBIT and EBITDA? When would you prefer EBIT?',
      'Walk me through the DuPont decomposition of ROE.',
      'A company\'s current ratio is 0.8x — what does this mean and should you be concerned?',
      'What does a negative cash conversion cycle mean operationally?',
      'If net income is $50M and FCF is $80M, what does the difference imply?',
    ],
  },
];
