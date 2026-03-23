'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import QuizSession from '@/components/practice/QuizSession';
import { MODULES } from '@/lib/content/modules';
import { QUESTIONS, getQuestionsByModule } from '@/lib/content/questions';

function PracticeContent() {
  const searchParams = useSearchParams();
  const initModule = searchParams.get('module') || 'all';
  const [selectedModule, setSelectedModule] = useState(initModule);
  const [difficulty, setDifficulty] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [started, setStarted] = useState(false);
  const [sessionKey, setSessionKey] = useState(0);

  const pool = selectedModule === 'all' ? QUESTIONS : getQuestionsByModule(selectedModule);
  const filteredQs = pool
    .filter((q) => difficulty === 'All' || q.difficulty === difficulty)
    .sort(() => Math.random() - 0.5)
    .slice(0, 15);

  if (started) {
    return (
      <div>
        <button onClick={() => setStarted(false)} className="text-xs mb-6 block transition-colors"
          style={{ color: 'var(--text-3)' }}>← Back to Setup</button>
        <QuizSession key={sessionKey} questions={filteredQs} />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-black mb-2" style={{ color: 'var(--text-1)' }}>Practice Questions</h2>
        <p className="text-sm" style={{ color: 'var(--text-3)' }}>Test your knowledge with IB-style MCQs and technical questions</p>
      </div>

      <div className="rounded-2xl p-6 mb-5 space-y-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
        {/* Topic */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest mb-3 block" style={{ color: 'var(--text-3)' }}>Topic</label>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setSelectedModule('all')}
              className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
              style={selectedModule === 'all'
                ? { background: 'rgba(75,132,255,0.15)', color: '#7EB3FF', border: '1px solid rgba(75,132,255,0.3)' }
                : { background: 'var(--bg-raised)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>
              All ({QUESTIONS.length})
            </button>
            {MODULES.map((mod) => {
              const count = getQuestionsByModule(mod.id).length;
              const active = selectedModule === mod.id;
              return (
                <button key={mod.id} onClick={() => setSelectedModule(mod.id)}
                  className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
                  style={active
                    ? { background: `${mod.color}18`, color: mod.color, border: `1px solid ${mod.color}35` }
                    : { background: 'var(--bg-raised)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>
                  {mod.icon} {mod.title} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Difficulty */}
        <div>
          <label className="text-xs font-bold uppercase tracking-widest mb-3 block" style={{ color: 'var(--text-3)' }}>Difficulty</label>
          <div className="flex gap-2">
            {([
              { d: 'All', color: '#4B84FF', bg: 'rgba(75,132,255,0.12)', border: 'rgba(75,132,255,0.3)' },
              { d: 'Easy', color: '#10B981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)' },
              { d: 'Medium', color: '#F5C518', bg: 'rgba(245,197,24,0.1)', border: 'rgba(245,197,24,0.3)' },
              { d: 'Hard', color: '#F43F5E', bg: 'rgba(244,63,94,0.1)', border: 'rgba(244,63,94,0.3)' },
            ] as const).map(({ d, color, bg, border }) => {
              const active = difficulty === d;
              return (
                <button key={d} onClick={() => setDifficulty(d as typeof difficulty)}
                  className="px-3 py-1.5 rounded-lg text-sm font-semibold transition-all"
                  style={active
                    ? { background: bg, color, border: `1px solid ${border}` }
                    : { background: 'var(--bg-raised)', color: 'var(--text-3)', border: '1px solid var(--border)' }}>
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Start */}
      <div className="rounded-2xl p-5 mb-6 flex items-center justify-between"
        style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
        <div>
          <div className="font-semibold text-sm mb-1" style={{ color: 'var(--text-1)' }}>Ready to practice</div>
          <div className="text-xs" style={{ color: 'var(--text-3)' }}>15 randomised questions · {filteredQs.length} available</div>
        </div>
        <button onClick={() => { setSessionKey(k => k + 1); setStarted(true); }}
          disabled={filteredQs.length === 0}
          className="px-5 py-2.5 text-sm font-bold text-white rounded-xl disabled:opacity-40"
          style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)', boxShadow: '0 2px 12px rgba(75,132,255,0.25)' }}>
          Start Session →
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Easy', value: QUESTIONS.filter(q => q.difficulty === 'Easy').length, color: '#10B981' },
          { label: 'Medium', value: QUESTIONS.filter(q => q.difficulty === 'Medium').length, color: '#F5C518' },
          { label: 'Hard', value: QUESTIONS.filter(q => q.difficulty === 'Hard').length, color: '#F43F5E' },
        ].map((s) => (
          <div key={s.label} className="rounded-xl p-3 text-center"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
            <div className="text-xl font-black mb-0.5" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs" style={{ color: 'var(--text-3)' }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PracticePage() {
  return (
    <AppShell title="Practice Questions">
      <Suspense fallback={<div className="text-sm" style={{ color: 'var(--text-3)' }}>Loading...</div>}>
        <PracticeContent />
      </Suspense>
    </AppShell>
  );
}
