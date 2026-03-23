'use client';

import { useState } from 'react';

interface Comp {
  name: string;
  ev: string;
  ebitda: string;
  revenue: string;
}

const DEFAULT_COMPS: Comp[] = [
  { name: 'Company A', ev: '2400', ebitda: '240', revenue: '800' },
  { name: 'Company B', ev: '1800', ebitda: '160', revenue: '600' },
  { name: 'Company C', ev: '3200', ebitda: '320', revenue: '1000' },
  { name: 'Company D', ev: '900', ebitda: '90', revenue: '350' },
];

function med(nums: number[]) {
  const sorted = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

export default function CompsCalculator() {
  const [comps, setComps] = useState<Comp[]>(DEFAULT_COMPS);
  const [targetEbitda, setTargetEbitda] = useState(200);
  const [targetRevenue, setTargetRevenue] = useState(700);
  const [targetNetDebt, setTargetNetDebt] = useState(100);

  const rows = comps.map((c) => ({
    ...c,
    evNum: parseFloat(c.ev) || 0,
    ebitdaNum: parseFloat(c.ebitda) || 0,
    revNum: parseFloat(c.revenue) || 0,
  })).map((c) => ({
    ...c,
    evEbitda: c.ebitdaNum > 0 ? c.evNum / c.ebitdaNum : 0,
    evRev: c.revNum > 0 ? c.evNum / c.revNum : 0,
  }));

  const evEbitdas = rows.map((r) => r.evEbitda).filter(Boolean);
  const evRevs = rows.map((r) => r.evRev).filter(Boolean);
  const medEVEBITDA = med(evEbitdas);
  const medEVRev = med(evRevs);

  const impliedEVbyEbitda = medEVEBITDA * targetEbitda;
  const impliedEVbyRev = medEVRev * targetRevenue;
  const avgImpliedEV = (impliedEVbyEbitda + impliedEVbyRev) / 2;
  const equityValue = avgImpliedEV - targetNetDebt;

  const updateComp = (i: number, field: keyof Comp, val: string) => {
    setComps((prev) => prev.map((c, idx) => idx === i ? { ...c, [field]: val } : c));
  };

  const addComp = () => setComps((prev) => [...prev, { name: `Company ${String.fromCharCode(65 + prev.length)}`, ev: '', ebitda: '', revenue: '' }]);
  const removeComp = (i: number) => setComps((prev) => prev.filter((_, idx) => idx !== i));

  return (
    <div className="space-y-5">
      {/* Comps Table */}
      <div className="rounded-2xl p-6 overflow-x-auto" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-sm" style={{ color: 'var(--text-1)' }}>Comparable Companies</h3>
          <button onClick={addComp}
            className="text-xs px-3 py-1.5 rounded-lg transition-colors"
            style={{ background: 'var(--bg-raised)', color: 'var(--text-2)', border: '1px solid var(--border)' }}>
            + Add Company
          </button>
        </div>
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr>
              {['Company', 'EV ($M)', 'EBITDA ($M)', 'Revenue ($M)', 'EV/EBITDA', 'EV/Rev', ''].map((h) => (
                <th key={h} className="text-left text-xs uppercase tracking-wide pb-2 px-2" style={{ color: 'var(--text-3)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} style={{ borderTop: '1px solid var(--border-dim)' }}>
                {(['name', 'ev', 'ebitda', 'revenue'] as (keyof Comp)[]).map((field) => (
                  <td key={field} className="px-2 py-2">
                    <input value={comps[i][field]} onChange={(e) => updateComp(i, field, e.target.value)}
                      className="w-full rounded-md px-2 py-1 text-xs outline-none transition-colors"
                      style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', color: 'var(--text-1)' }} />
                  </td>
                ))}
                <td className="px-2 py-2 text-center font-mono text-xs" style={{ color: 'var(--text-1)' }}>{row.evEbitda.toFixed(1)}x</td>
                <td className="px-2 py-2 text-center font-mono text-xs" style={{ color: 'var(--text-1)' }}>{row.evRev.toFixed(1)}x</td>
                <td className="px-2 py-2">
                  <button onClick={() => removeComp(i)} className="text-xs transition-colors"
                    style={{ color: 'var(--text-3)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#F43F5E'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-3)'; }}>✕</button>
                </td>
              </tr>
            ))}
            <tr style={{ borderTop: '2px solid var(--border)', background: 'var(--bg-raised)' }}>
              <td className="px-2 py-2 text-xs font-semibold" style={{ color: 'var(--text-2)' }}>Median</td>
              <td colSpan={3} />
              <td className="px-2 py-2 text-center font-bold text-xs" style={{ color: '#10B981' }}>{medEVEBITDA.toFixed(1)}x</td>
              <td className="px-2 py-2 text-center font-bold text-xs" style={{ color: '#10B981' }}>{medEVRev.toFixed(1)}x</td>
              <td />
            </tr>
          </tbody>
        </table>
      </div>

      {/* Target + Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl p-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
          <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--text-1)' }}>Target Company Metrics</h3>
          <div className="space-y-4">
            {[
              { label: 'EBITDA ($M)', value: targetEbitda, setter: setTargetEbitda },
              { label: 'Revenue ($M)', value: targetRevenue, setter: setTargetRevenue },
              { label: 'Net Debt ($M)', value: targetNetDebt, setter: setTargetNetDebt },
            ].map(({ label, value, setter }) => (
              <div key={label} className="flex items-center justify-between gap-4">
                <label className="text-xs" style={{ color: 'var(--text-3)' }}>{label}</label>
                <input type="number" value={value} onChange={(e) => setter(Number(e.target.value))}
                  className="w-28 rounded-lg px-3 py-1.5 text-xs text-right outline-none transition-colors"
                  style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', color: 'var(--text-1)' }} />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
          <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--text-1)' }}>Implied Valuation</h3>
          <div className="space-y-3">
            {[
              { label: `EV (via EV/EBITDA ${medEVEBITDA.toFixed(1)}x)`, value: `$${impliedEVbyEbitda.toFixed(0)}M` },
              { label: `EV (via EV/Rev ${medEVRev.toFixed(1)}x)`, value: `$${impliedEVbyRev.toFixed(0)}M` },
              { label: 'Average Implied EV', value: `$${avgImpliedEV.toFixed(0)}M`, bold: true },
              { label: 'Less: Net Debt', value: `–$${targetNetDebt}M`, sub: true },
              { label: 'Implied Equity Value', value: `$${equityValue.toFixed(0)}M`, highlight: true },
            ].map((row) => (
              <div key={row.label} className="flex justify-between text-sm" style={row.sub ? { paddingLeft: '1rem' } : {}}>
                <span style={{ color: row.bold ? 'var(--text-1)' : 'var(--text-2)', fontWeight: row.bold ? 600 : 400 }}>{row.label}</span>
                <span style={{
                  color: row.highlight ? '#10B981' : row.bold ? 'var(--text-1)' : 'var(--text-2)',
                  fontWeight: row.highlight ? 700 : row.bold ? 600 : 400,
                  fontSize: row.highlight ? '1rem' : undefined,
                }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
