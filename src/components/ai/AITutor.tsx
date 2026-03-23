'use client';

import { useState, useRef, useEffect } from 'react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTED = [
  'Walk me through the 3 financial statements',
  'How do you value a company?',
  'What is EBITDA and why does it matter?',
  'Explain WACC like I\'m a first-year analyst',
  'What makes a good LBO candidate?',
  'How does accretion/dilution work in M&A?',
];

const KNOWLEDGE_BASE: Record<string, string> = {
  'financial statements': `The three core financial statements are:

**1. Income Statement** — Shows profitability over a period (Revenue → EBITDA → Net Income). Answers: "Did the company make money?"

**2. Balance Sheet** — Snapshot of Assets = Liabilities + Equity at a point in time. Answers: "What does the company own and owe?"

**3. Cash Flow Statement** — Tracks actual cash in/out via Operating, Investing, and Financing activities. Answers: "Where did cash come from and go?"

Key connection: Net Income from IS → Retained Earnings (BS) and starting point of CFS. Ending cash on CFS → Cash on BS.`,

  'ebitda': `**EBITDA** = Earnings Before Interest, Taxes, Depreciation & Amortization

Formula: EBITDA = Revenue – COGS – SG&A – R&D (i.e., Revenue minus all operating costs EXCEPT D&A)

**Why it matters:**
- Removes capital structure effects (Interest)
- Removes accounting/tax differences
- Removes non-cash charges (D&A)
- Reveals core operating profitability

**Most common IB uses:**
- EV/EBITDA multiple for valuation (typically 6–12x)
- Net Leverage ratio = Net Debt / EBITDA
- LBO entry/exit sizing

EBITDA is not a GAAP metric — it's an analyst-constructed number.`,

  'wacc': `**WACC** (Weighted Average Cost of Capital) is the blended required return for all of a company's capital providers.

**Formula:** WACC = (E/V) × Re + (D/V) × Rd × (1-t)

Where:
- E/V = equity weight, D/V = debt weight
- Re = Cost of Equity (via CAPM: Rf + β × ERP)
- Rd = Cost of Debt (pre-tax)
- t = tax rate (debt creates tax shield)

**Typical ranges:**
- Risk-free rate (10yr Treasury): ~4–5%
- Equity Risk Premium: ~5–6%
- WACC across industries: 7–12%

WACC is the discount rate used in DCF analysis for unlevered free cash flows.`,

  'lbo': `**LBO (Leveraged Buyout)** = Acquiring a company using mostly borrowed money

**How it works:**
1. PE firm buys company (e.g., for $1B)
2. Funds with ~40–60% debt, ~40–60% equity
3. Target's own cash flows service/repay the debt
4. After 5–7 years, PE sells at hopefully higher price
5. Returns amplified by leverage

**Ideal LBO candidate:**
- Stable, predictable cash flows
- Low existing leverage
- Strong EBITDA margins
- Tangible assets (collateral)
- Room for operational improvement
- Clear exit path

**Returns metrics:** IRR (target: 20%+) and MOIC (target: 2.5–3.5x)`,

  'valuation': `There are three core valuation methodologies in investment banking:

**1. Comparable Company Analysis (Trading Comps)**
- Value based on public company trading multiples (EV/EBITDA, P/E)
- Pros: Market-based, current; Cons: Minority discount, market noise

**2. Precedent Transaction Analysis**
- Value based on historical M&A deal multiples
- Includes control premium (typically 20–40% above trading)
- Best for M&A situations

**3. DCF (Discounted Cash Flow)**
- Intrinsic value based on projected future free cash flows
- FCF discounted at WACC; includes Terminal Value
- Most rigorous but highly sensitive to assumptions

Results are presented in a **"football field" chart** showing value ranges from each method.`,

  'accretion dilution': `**Accretion/Dilution** measures whether an acquisition improves or hurts the acquirer's EPS.

**Formula:**
Pro Forma EPS = (Acquirer NI + Target NI + Synergies – Financing Costs) / PF Shares

**Accretive:** PF EPS > Standalone EPS ✓
**Dilutive:** PF EPS < Standalone EPS ✗

**Financing affects EPS:**
- Cash deal → lose interest income (opportunity cost)
- Debt deal → add interest expense (after-tax)
- Stock deal → more shares dilute EPS

**Key insight:** A lower-P/E acquirer buying a higher-P/E target in a stock deal is typically dilutive. A higher-P/E acquirer buying a lower-P/E target is typically accretive.`,

  'dcf': `**DCF (Discounted Cash Flow)** values a company by discounting future free cash flows to present value.

**Steps:**
1. Project Unlevered Free Cash Flow (5–10 years)
   UFCF = EBIT×(1-t) + D&A – CapEx – ΔNWC
2. Calculate Terminal Value
   TV = FCF_n × (1+g) / (WACC – g)
3. Discount everything at WACC
4. Sum to get Enterprise Value
5. Subtract Net Debt → Equity Value
6. Divide by shares → Share Price

**Key sensitivities:**
- WACC and terminal growth rate dominate
- Terminal value = 60–80% of total value
- Always build a sensitivity table!`,

  'depreciation': `**Depreciation** is a non-cash charge on the Income Statement that allocates the cost of a long-term asset over its useful life.

**Impact walkthrough (assume $10 depreciation, 40% tax rate):**
- IS: D&A expense ↑$10 → Pre-tax income ↓$10 → Tax ↓$4 → Net Income ↓**$6**
- BS: PP&E ↓$10, Retained Earnings ↓$6, Tax Payable ↓$4 (BS still balances)
- CFS: Net Income ↓$6, but add back D&A +$10 → CFO **+$4**

The $4 positive cash impact = the tax shield ($10 × 40% = $4). Depreciation reduces taxes without costing cash.`,
};

function getAIResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();

  for (const [key, response] of Object.entries(KNOWLEDGE_BASE)) {
    if (lower.includes(key)) {
      return response;
    }
  }

  if (lower.includes('walk') && lower.includes('three')) return KNOWLEDGE_BASE['financial statements'];
  if (lower.includes('income statement') || lower.includes('p&l')) return KNOWLEDGE_BASE['financial statements'];
  if (lower.includes('balance sheet')) return KNOWLEDGE_BASE['financial statements'];
  if (lower.includes('cash flow')) return KNOWLEDGE_BASE['financial statements'];
  if (lower.includes('free cash flow') || lower.includes('fcf')) return `**Free Cash Flow (FCF) = Cash from Operations – CapEx**

FCF represents the cash a company generates after maintaining and growing its asset base. It's available to ALL capital providers.

**Why FCF matters:**
- Used in DCF valuation (discount FCF at WACC)
- Measures true cash generation quality
- Unaffected by non-cash accounting (unlike EPS)
- High FCF conversion (FCF/NI > 80%) = high quality earnings

**Levered vs Unlevered FCF:**
- Unlevered FCF: before interest/debt payments (use in DCF at WACC)
- Levered FCF: after interest/debt service (available to equity only)`;

  if (lower.includes('synerg')) return `**Synergies** are the incremental value created by combining two companies.

**Cost Synergies (most certain):**
- Headcount reduction (duplicate roles)
- Facility consolidation
- Procurement savings at scale
- IT/systems rationalization

**Revenue Synergies (harder to achieve):**
- Cross-selling to combined customer base
- Geographic expansion
- New product combinations

**Rule of thumb:**
- Cost synergies: typically 3–6% of combined cost base
- Revenue synergies: 1–3% of combined revenue
- Costs to achieve = 1–3x annual synergy run-rate

Studies show ~50% of synergy targets are never fully realized. Always apply a haircut.`;

  if (lower.includes('multiple') || lower.includes('ev/ebitda')) return `**Valuation Multiples** are ratios of company value to a financial metric.

**Most common EV multiples:**
| Multiple | Typical Range | Use Case |
|---|---|---|
| EV/EBITDA | 6–14x | Most common; capital structure neutral |
| EV/Revenue | 0.5–5x | Pre-profit or high-growth companies |
| EV/EBIT | 10–20x | Capital-intensive businesses |

**Why EV multiples over P/E?**
EV includes debt — making it capital-structure neutral. P/E is distorted by how a company is financed.

**Choosing a multiple:**
- Apply to LTM AND NTM metrics
- Use median of peer group
- Discount if target is smaller/lower-quality vs. comps`;

  return `Great question! Here's what I can help you with in investment banking:

**Popular Topics:**
- Financial statements (income statement, balance sheet, cash flows)
- Valuation (DCF, comps, precedent transactions)
- EBITDA, WACC, Free Cash Flow
- LBO analysis and returns (IRR/MOIC)
- M&A (accretion/dilution, synergies)
- Depreciation impact on financial statements

Try asking me something like:
- "Walk me through the three financial statements"
- "What is EBITDA and why does it matter?"
- "How does a DCF work?"
- "Explain LBOs"

I'm here to help you master investment banking concepts!`;
}

function formatMessage(text: string) {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**') && !line.includes(' ')) {
      return <div key={i} className="font-bold mt-3 mb-1" style={{ color: 'var(--text-1)' }}>{line.slice(2, -2)}</div>;
    }
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    const formatted = parts.map((p, j) =>
      p.startsWith('**') ? <strong key={j} className="font-semibold" style={{ color: 'var(--text-1)' }}>{p.slice(2, -2)}</strong> : p
    );
    if (line.startsWith('- ') || line.startsWith('• ')) {
      return <div key={i} className="flex gap-2 my-0.5 text-sm"><span className="shrink-0" style={{ color: 'var(--accent)' }}>▸</span><span>{formatted}</span></div>;
    }
    if (line === '') return <div key={i} className="h-2" />;
    return <div key={i} className="text-sm leading-6">{formatted}</div>;
  });
}

export default function AITutor() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Welcome to IB Academy! I\'m your AI tutor — here to explain investment banking concepts, help with practice questions, and guide you through financial analysis. What would you like to learn today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setLoading(true);
    setMessages((prev) => [...prev, { role: 'user', content: msg }]);
    setTimeout(() => {
      const response = getAIResponse(msg);
      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
      setLoading(false);
    }, 600);
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-8rem)]">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0 mt-0.5"
                style={{ background: 'rgba(75,132,255,0.15)', border: '1px solid rgba(75,132,255,0.3)' }}>🤖</div>
            )}
            <div className="max-w-2xl rounded-2xl px-4 py-3 text-sm"
              style={msg.role === 'user'
                ? { background: 'linear-gradient(135deg, #4B84FF, #2563EB)', color: '#fff', borderBottomRightRadius: '4px' }
                : { background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', color: 'var(--text-2)', borderBottomLeftRadius: '4px' }}>
              {msg.role === 'assistant' ? formatMessage(msg.content) : msg.content}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3 justify-start">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm shrink-0"
              style={{ background: 'rgba(75,132,255,0.15)', border: '1px solid rgba(75,132,255,0.3)' }}>🤖</div>
            <div className="rounded-2xl px-4 py-3" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)', borderBottomLeftRadius: '4px' }}>
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: 'var(--text-3)', animationDelay: `${i * 150}ms` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      {messages.length <= 2 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {SUGGESTED.map((s) => (
            <button key={s} onClick={() => send(s)}
              className="text-xs px-3 py-1.5 rounded-full transition-colors"
              style={{ background: 'var(--bg-raised)', color: 'var(--text-2)', border: '1px solid var(--border)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent)'; (e.currentTarget as HTMLElement).style.color = 'var(--accent)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)'; (e.currentTarget as HTMLElement).style.color = 'var(--text-2)'; }}>
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex gap-3">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && send()}
          placeholder="Ask anything about investment banking..."
          className="flex-1 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-1)' }}
        />
        <button onClick={() => send()}
          disabled={!input.trim() || loading}
          className="px-5 py-3 text-sm font-bold text-white rounded-xl disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)', boxShadow: '0 2px 12px rgba(75,132,255,0.25)' }}>
          Send
        </button>
      </div>
    </div>
  );
}
