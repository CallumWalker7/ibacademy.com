'use client';

import { useState } from 'react';
import AppShell from '@/components/layout/AppShell';
import DCFCalculator from '@/components/calculators/DCFCalculator';
import LBOCalculator from '@/components/calculators/LBOCalculator';
import CompsCalculator from '@/components/calculators/CompsCalculator';

const TABS = [
  { id: 'dcf', label: 'DCF Valuation', icon: '📊', hint: 'Adjust sliders to see how WACC, growth, and margins affect company valuation. Notice how sensitive the result is to terminal value.', color: '#4B84FF' },
  { id: 'lbo', label: 'LBO Returns', icon: '🏦', hint: 'See how entry multiple, leverage, and EBITDA growth drive PE returns. Higher leverage boosts IRR — but increases risk.', color: '#A78BFA' },
  { id: 'comps', label: 'Comps Analysis', icon: '📈', hint: 'Edit comparable company data to derive implied valuation from peer trading multiples automatically.', color: '#10B981' },
];

export default function CalculatorsPage() {
  const [active, setActive] = useState('dcf');
  const tab = TABS.find(t => t.id === active)!;

  return (
    <AppShell title="Financial Calculators">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-2xl font-black mb-1" style={{ color: 'var(--text-1)' }}>Financial Calculators</h2>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>Interactive tools to build intuition for valuation and returns</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setActive(t.id)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
              style={active === t.id
                ? { background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}35` }
                : { background: 'var(--bg-surface)', color: 'var(--text-3)', border: '1px solid var(--border-dim)' }}>
              <span>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </div>

        {/* Hint */}
        <div className="rounded-xl px-4 py-3 mb-5 text-sm"
          style={{ background: `${tab.color}10`, border: `1px solid ${tab.color}25`, color: tab.color }}>
          💡 {tab.hint}
        </div>

        {active === 'dcf' && <DCFCalculator />}
        {active === 'lbo' && <LBOCalculator />}
        {active === 'comps' && <CompsCalculator />}
      </div>
    </AppShell>
  );
}
