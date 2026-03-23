'use client';

import { useState, useMemo } from 'react';

function InputRow({ label, value, setValue, min, max, step, suffix }: {
  label: string; value: number; setValue: (v: number) => void;
  min: number; max: number; step: number; suffix: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <label className="text-xs shrink-0 w-36" style={{ color: 'var(--text-3)' }}>{label}</label>
      <div className="flex items-center gap-2 flex-1">
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="flex-1 h-1 rounded-full accent-blue-500" style={{ accentColor: '#4B84FF' }} />
        <div className="flex items-center rounded-lg px-2 py-1 w-20"
          style={{ background: 'var(--bg-base)', border: '1px solid var(--border)' }}>
          <input type="number" value={value} min={min} max={max} step={step}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-12 bg-transparent text-xs text-right outline-none" style={{ color: 'var(--text-1)' }} />
          <span className="text-xs ml-0.5" style={{ color: 'var(--text-3)' }}>{suffix}</span>
        </div>
      </div>
    </div>
  );
}

export default function DCFCalculator() {
  const [revenue, setRevenue] = useState(1000);
  const [ebitdaMargin, setEbitdaMargin] = useState(20);
  const [growthRate, setGrowthRate] = useState(10);
  const [wacc, setWacc] = useState(10);
  const [terminalGrowth, setTerminalGrowth] = useState(2.5);
  const [taxRate, setTaxRate] = useState(25);
  const [capexPct, setCapexPct] = useState(4);
  const [netDebt, setNetDebt] = useState(0);
  const [shares, setShares] = useState(100);

  const results = useMemo(() => {
    const years = 5;
    const fcfs: number[] = [];
    let runRevenue = revenue;
    for (let y = 1; y <= years; y++) {
      runRevenue *= (1 + growthRate / 100);
      const ebitda = runRevenue * (ebitdaMargin / 100);
      const ebit = ebitda * 0.85;
      const nopat = ebit * (1 - taxRate / 100);
      const da = ebitda - ebit;
      const capex = runRevenue * (capexPct / 100);
      const nwcChange = runRevenue * 0.005;
      fcfs.push(nopat + da - capex - nwcChange);
    }
    const lastFCF = fcfs[fcfs.length - 1];
    const tv = (lastFCF * (1 + terminalGrowth / 100)) / ((wacc / 100) - (terminalGrowth / 100));
    let pv = 0;
    fcfs.forEach((f, i) => { pv += f / Math.pow(1 + wacc / 100, i + 1); });
    const pvTV = tv / Math.pow(1 + wacc / 100, years);
    const ev = pv + pvTV;
    const eq = ev - netDebt;
    return { fcfs, pv, pvTV, ev, eq, price: shares > 0 ? eq / shares : 0, tvPct: Math.round((pvTV / ev) * 100) };
  }, [revenue, ebitdaMargin, growthRate, wacc, terminalGrowth, taxRate, capexPct, netDebt, shares]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="rounded-2xl p-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
        <h3 className="font-bold text-sm mb-5" style={{ color: 'var(--text-1)' }}>Model Assumptions</h3>
        <div className="flex flex-col gap-4">
          <InputRow label="Revenue ($M)" value={revenue} setValue={setRevenue} min={100} max={10000} step={50} suffix="$M" />
          <InputRow label="EBITDA Margin" value={ebitdaMargin} setValue={setEbitdaMargin} min={5} max={60} step={0.5} suffix="%" />
          <InputRow label="Revenue Growth" value={growthRate} setValue={setGrowthRate} min={0} max={40} step={0.5} suffix="%" />
          <InputRow label="WACC" value={wacc} setValue={setWacc} min={5} max={20} step={0.25} suffix="%" />
          <InputRow label="Terminal Growth" value={terminalGrowth} setValue={setTerminalGrowth} min={0} max={5} step={0.25} suffix="%" />
          <InputRow label="Tax Rate" value={taxRate} setValue={setTaxRate} min={0} max={40} step={1} suffix="%" />
          <InputRow label="CapEx (% Rev)" value={capexPct} setValue={setCapexPct} min={0} max={20} step={0.5} suffix="%" />
          <InputRow label="Net Debt ($M)" value={netDebt} setValue={setNetDebt} min={-2000} max={5000} step={50} suffix="$M" />
          <InputRow label="Shares (M)" value={shares} setValue={setShares} min={1} max={1000} step={1} suffix="M" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-2xl p-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
          <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--text-1)' }}>Valuation Output</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Enterprise Value', value: `$${results.ev.toFixed(0)}M`, accent: true },
              { label: 'Equity Value', value: `$${results.eq.toFixed(0)}M`, accent: true },
              { label: 'Implied Share Price', value: `$${results.price.toFixed(2)}`, accent: true },
              { label: 'Terminal Value %', value: `${results.tvPct}%` },
              { label: 'PV of FCFs', value: `$${results.pv.toFixed(0)}M` },
              { label: 'PV of Terminal Value', value: `$${results.pvTV.toFixed(0)}M` },
            ].map((item) => (
              <div key={item.label} className="rounded-xl p-3"
                style={item.accent
                  ? { background: 'rgba(75,132,255,0.1)', border: '1px solid rgba(75,132,255,0.2)' }
                  : { background: 'var(--bg-raised)' }}>
                <div className="text-lg font-black mb-0.5" style={{ color: item.accent ? '#7EB3FF' : 'var(--text-1)' }}>{item.value}</div>
                <div className="text-xs" style={{ color: 'var(--text-3)' }}>{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl p-5" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
          <h3 className="font-bold text-xs mb-3" style={{ color: 'var(--text-2)' }}>Projected FCF ($M)</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="text-left pb-2" style={{ color: 'var(--text-3)' }}>Year</th>
                  {results.fcfs.map((_, i) => <th key={i} className="text-right pb-2" style={{ color: 'var(--text-3)' }}>Y{i+1}</th>)}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="py-1" style={{ color: 'var(--text-3)' }}>FCF</td>
                  {results.fcfs.map((f, i) => (
                    <td key={i} className="text-right font-mono py-1" style={{ color: 'var(--text-1)' }}>{f.toFixed(0)}</td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
