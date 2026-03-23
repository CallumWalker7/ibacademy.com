'use client';

import { useState } from 'react';
import { CHEAT_SECTIONS } from '@/lib/content/cheatSheet';

export default function CheatSheetPage() {
  const [activeSection, setActiveSection] = useState(CHEAT_SECTIONS[0].id);
  const [expandedFormulas, setExpandedFormulas] = useState(false);

  const section = CHEAT_SECTIONS.find(s => s.id === activeSection) ?? CHEAT_SECTIONS[0];

  return (
    <div className="flex gap-0 max-w-5xl mx-auto">
      {/* Sticky sidebar nav */}
      <div className="w-52 shrink-0 sticky top-6 self-start mr-6">
        <p className="text-[10px] font-bold uppercase tracking-widest px-1 mb-2" style={{ color: 'var(--text-3)' }}>
          Quick Reference
        </p>
        <nav className="space-y-1">
          {CHEAT_SECTIONS.map(s => {
            const active = activeSection === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                className="w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-all"
                style={{
                  background: active ? `${s.color}15` : 'transparent',
                  color: active ? s.color : 'var(--text-3)',
                  border: active ? `1px solid ${s.color}30` : '1px solid transparent',
                  fontWeight: active ? 700 : 400,
                }}
              >
                <span>{s.icon}</span>
                <span className="leading-4">{s.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="mt-6 rounded-xl p-3" style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}>
          <p className="text-[10px] font-bold uppercase tracking-wide mb-2" style={{ color: 'var(--text-3)' }}>Study Tip</p>
          <p className="text-[11px] leading-4" style={{ color: 'var(--text-3)' }}>
            Can you recite each formula cold without looking? That&apos;s the bar for interviews.
          </p>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Section header */}
        <div className="rounded-2xl p-6 mb-6"
          style={{ background: `${section.color}08`, border: `1px solid ${section.color}25` }}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">{section.icon}</span>
            <h1 className="text-xl font-black" style={{ color: 'var(--text-1)' }}>{section.title}</h1>
          </div>
          <p className="text-sm leading-6" style={{ color: 'var(--text-2)' }}>{section.summary}</p>
        </div>

        {/* Formulas */}
        <div className="rounded-2xl overflow-hidden mb-5" style={{ border: '1px solid var(--border)' }}>
          <button
            className="w-full flex items-center justify-between px-5 py-3 text-left"
            style={{ background: 'var(--bg-raised)', borderBottom: expandedFormulas ? '1px solid var(--border-dim)' : 'none' }}
            onClick={() => setExpandedFormulas(!expandedFormulas)}
          >
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold" style={{ color: 'var(--text-1)' }}>📐 Key Formulas</span>
              <span className="text-xs px-2 py-0.5 rounded-full"
                style={{ background: `${section.color}15`, color: section.color }}>
                {section.keyFormulas.length}
              </span>
            </div>
            <span className="text-xs" style={{ color: 'var(--text-3)' }}>{expandedFormulas ? '▲ Collapse' : '▼ Expand'}</span>
          </button>
          {expandedFormulas && (
            <div className="p-4 grid gap-2">
              {section.keyFormulas.map((f, i) => (
                <div key={i} className="rounded-xl px-4 py-3"
                  style={{ background: `${section.color}07`, border: `1px solid ${section.color}20` }}>
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <span className="text-xs font-bold" style={{ color: 'var(--text-3)' }}>{f.label}</span>
                    <span className="font-mono text-sm font-bold" style={{ color: section.color }}>{f.formula}</span>
                  </div>
                  {f.note && (
                    <p className="text-xs mt-1 italic" style={{ color: 'var(--text-3)' }}>{f.note}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Key Concepts */}
        <div className="rounded-2xl overflow-hidden mb-5" style={{ border: '1px solid var(--border)' }}>
          <div className="px-5 py-3" style={{ background: 'var(--bg-raised)', borderBottom: '1px solid var(--border-dim)' }}>
            <span className="text-sm font-bold" style={{ color: 'var(--text-1)' }}>💡 Key Concepts</span>
          </div>
          <div className="p-5 space-y-3">
            {section.keyPoints.map((point, i) => (
              <div key={i} className="flex gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
                  style={{ background: `${section.color}15`, color: section.color }}>{i + 1}</div>
                <p className="text-sm leading-6" style={{ color: 'var(--text-2)' }}>{point}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Common mistakes */}
        <div className="rounded-2xl overflow-hidden mb-5" style={{ border: '1px solid rgba(244,63,94,0.3)' }}>
          <div className="px-5 py-3" style={{ background: 'rgba(244,63,94,0.07)', borderBottom: '1px solid rgba(244,63,94,0.2)' }}>
            <span className="text-sm font-bold" style={{ color: '#F87171' }}>⚠️ Common Interview Mistakes</span>
          </div>
          <div className="p-5 space-y-2">
            {section.commonMistakes.map((mistake, i) => (
              <div key={i} className="flex gap-3">
                <span className="text-sm shrink-0" style={{ color: '#F43F5E' }}>✗</span>
                <p className="text-sm leading-6" style={{ color: 'var(--text-2)' }}>{mistake}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Interview questions */}
        <div className="rounded-2xl overflow-hidden mb-6" style={{ border: '1px solid var(--border)' }}>
          <div className="px-5 py-3" style={{ background: 'var(--bg-raised)', borderBottom: '1px solid var(--border-dim)' }}>
            <span className="text-sm font-bold" style={{ color: 'var(--text-1)' }}>🎯 Common Interview Questions on This Topic</span>
          </div>
          <div className="p-5 space-y-2">
            {section.interviewQuestions.map((q, i) => (
              <div key={i} className="flex gap-3 rounded-xl px-4 py-2.5"
                style={{ background: 'var(--bg-raised)', border: '1px solid var(--border-dim)' }}>
                <span className="text-xs font-bold w-5 shrink-0 mt-0.5" style={{ color: 'var(--text-3)' }}>Q{i + 1}</span>
                <p className="text-sm leading-5" style={{ color: 'var(--text-2)' }}>{q}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section navigation */}
        <div className="flex items-center justify-between">
          {CHEAT_SECTIONS.findIndex(s => s.id === activeSection) > 0 ? (
            <button
              onClick={() => {
                const idx = CHEAT_SECTIONS.findIndex(s => s.id === activeSection);
                setActiveSection(CHEAT_SECTIONS[idx - 1].id);
                setExpandedFormulas(false);
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg"
              style={{ background: 'var(--bg-raised)', color: 'var(--text-2)', border: '1px solid var(--border)' }}>
              ← Previous
            </button>
          ) : <div />}
          {CHEAT_SECTIONS.findIndex(s => s.id === activeSection) < CHEAT_SECTIONS.length - 1 ? (
            <button
              onClick={() => {
                const idx = CHEAT_SECTIONS.findIndex(s => s.id === activeSection);
                setActiveSection(CHEAT_SECTIONS[idx + 1].id);
                setExpandedFormulas(false);
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-lg"
              style={{ background: `${section.color}20`, color: section.color, border: `1px solid ${section.color}30` }}>
              Next Section →
            </button>
          ) : <div />}
        </div>
      </div>
    </div>
  );
}
