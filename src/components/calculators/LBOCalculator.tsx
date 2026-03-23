'use client';

import { useState, useMemo } from 'react';

function InputRow({ label, value, setValue, min, max, step, suffix }: {
  label: string; value: number; setValue: (v: number) => void;
  min: number; max: number; step: number; suffix: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <label className="text-xs shrink-0 w-40" style={{ color: 'var(--text-3)' }}>{label}</label>
      <div className="flex items-center gap-2 flex-1">
        <input type="range" min={min} max={max} step={step} value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="flex-1 h-1 rounded-full" style={{ accentColor: '#A78BFA' }} />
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

export default function LBOCalculator() {
  const [ebitda, setEbitda] = useState(100);
  const [entryMultiple, setEntryMultiple] = useState(9);
  const [exitMultiple, setExitMultiple] = useState(10);
  const [ebitdaGrowth, setEbitdaGrowth] = useState(8);
  const [leveragePct, setLeveragePct] = useState(55);
  const [interestRate, setInterestRate] = useState(7);
  const [holdYears, setHoldYears] = useState(5);

  const results = useMemo(() => {
    const entryEV = ebitda * entryMultiple;
    const debtAtEntry = entryEV * (leveragePct / 100);
    const equityAtEntry = entryEV - debtAtEntry;

    let debt = debtAtEntry;
    let runEbitda = ebitda;
    for (let y = 0; y < holdYears; y++) {
      runEbitda = runEbitda * (1 + ebitdaGrowth / 100);
      const interest = debt * (interestRate / 100);
      const fcf = runEbitda * 0.6 - interest;
      const debtRepayment = Math.max(0, fcf);
      debt = Math.max(0, debt - debtRepayment);
    }

    const exitEV = runEbitda * exitMultiple;
    const equityProceeds = Math.max(0, exitEV - debt);
    const moic = equityProceeds / equityAtEntry;
    const irr = Math.pow(moic, 1 / holdYears) - 1;

    return { entryEV, debtAtEntry, equityAtEntry, exitEV, exitEbitda: runEbitda, remainingDebt: debt, equityProceeds, moic, irr };
  }, [ebitda, entryMultiple, exitMultiple, ebitdaGrowth, leveragePct, interestRate, holdYears]);

  const irrColor = results.irr >= 0.2 ? '#10B981' : results.irr >= 0.15 ? '#F5C518' : '#F43F5E';
  const moicColor = results.moic >= 3 ? '#10B981' : results.moic >= 2 ? '#F5C518' : '#F43F5E';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="rounded-2xl p-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
        <h3 className="font-bold text-sm mb-5" style={{ color: 'var(--text-1)' }}>LBO Assumptions</h3>
        <div className="flex flex-col gap-4">
          <InputRow label="Entry EBITDA ($M)" value={ebitda} setValue={setEbitda} min={10} max={1000} step={10} suffix="$M" />
          <InputRow label="Entry Multiple" value={entryMultiple} setValue={setEntryMultiple} min={4} max={20} step={0.5} suffix="x" />
          <InputRow label="Exit Multiple" value={exitMultiple} setValue={setExitMultiple} min={4} max={20} step={0.5} suffix="x" />
          <InputRow label="EBITDA Growth" value={ebitdaGrowth} setValue={setEbitdaGrowth} min={0} max={30} step={0.5} suffix="%" />
          <InputRow label="Leverage (% of EV)" value={leveragePct} setValue={setLeveragePct} min={20} max={80} step={5} suffix="%" />
          <InputRow label="Interest Rate" value={interestRate} setValue={setInterestRate} min={3} max={15} step={0.25} suffix="%" />
          <InputRow label="Hold Period" value={holdYears} setValue={setHoldYears} min={2} max={10} step={1} suffix="yrs" />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="rounded-2xl p-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
          <h3 className="font-bold text-sm mb-4" style={{ color: 'var(--text-1)' }}>Returns Summary</h3>
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="rounded-xl p-4 text-center" style={{ background: 'var(--bg-raised)' }}>
              <div className="text-3xl font-black mb-1" style={{ color: irrColor }}>{(results.irr * 100).toFixed(1)}%</div>
              <div className="text-xs" style={{ color: 'var(--text-3)' }}>IRR</div>
            </div>
            <div className="rounded-xl p-4 text-center" style={{ background: 'var(--bg-raised)' }}>
              <div className="text-3xl font-black mb-1" style={{ color: moicColor }}>{results.moic.toFixed(2)}x</div>
              <div className="text-xs" style={{ color: 'var(--text-3)' }}>MOIC</div>
            </div>
          </div>
          <div className="text-xs text-center" style={{ color: 'var(--text-3)' }}>
            PE targets: 20%+ IRR, 2.5–3.0x+ MOIC over 5 years
          </div>
        </div>

        <div className="rounded-2xl p-5" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
          <h3 className="font-bold text-xs mb-3" style={{ color: 'var(--text-2)' }}>Transaction Summary</h3>
          <div className="space-y-3 text-sm">
            {[
              { label: 'Entry EV', value: `$${results.entryEV.toFixed(0)}M` },
              { label: 'Debt at Entry', value: `$${results.debtAtEntry.toFixed(0)}M`, sub: true },
              { label: 'Equity at Entry', value: `$${results.equityAtEntry.toFixed(0)}M`, bold: true },
              { label: 'Exit EBITDA', value: `$${results.exitEbitda.toFixed(0)}M` },
              { label: 'Exit EV', value: `$${results.exitEV.toFixed(0)}M` },
              { label: 'Remaining Debt', value: `$${results.remainingDebt.toFixed(0)}M`, sub: true },
              { label: 'Equity Proceeds', value: `$${results.equityProceeds.toFixed(0)}M`, bold: true, green: true },
            ].map((row) => (
              <div key={row.label} className="flex justify-between" style={row.sub ? { paddingLeft: '1rem' } : {}}>
                <span style={{ color: row.bold ? 'var(--text-1)' : 'var(--text-2)', fontWeight: row.bold ? 600 : 400 }}>{row.label}</span>
                <span style={{ color: row.green ? '#10B981' : row.bold ? 'var(--text-1)' : 'var(--text-2)', fontWeight: row.bold ? 600 : 400 }}>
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
