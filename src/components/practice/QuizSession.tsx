'use client';

import { useState, useCallback } from 'react';
import { Question } from '@/lib/content/questions';
import { useProgress } from '@/lib/hooks/useProgress';

interface Props { questions: Question[]; }

export default function QuizSession({ questions }: Props) {
  const { progress, recordQuestion } = useProgress();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [sessionResults, setSessionResults] = useState<{ correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);

  const q = questions[currentIndex];

  const handleSelect = useCallback((idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    setShowExplanation(true);
    const correct = idx === q.correctIndex;
    recordQuestion(q.id, correct, q.xp, q.topic);
    setSessionResults((prev) => [...prev, { correct }]);
  }, [selected, q, recordQuestion]);

  const handleNext = useCallback(() => {
    if (currentIndex + 1 >= questions.length) setFinished(true);
    else { setCurrentIndex((i) => i + 1); setSelected(null); setShowExplanation(false); }
  }, [currentIndex, questions.length]);

  const handleRestart = () => {
    setCurrentIndex(0); setSelected(null); setShowExplanation(false);
    setSessionResults([]); setFinished(false);
  };

  if (!q) return <div style={{ color: 'var(--text-3)' }}>No questions available.</div>;

  if (finished) {
    const correct = sessionResults.filter((r) => r.correct).length;
    const total = sessionResults.length;
    const pct = Math.round((correct / total) * 100);
    return (
      <div className="max-w-xl mx-auto text-center py-16 fade-in">
        <div className="text-5xl mb-4">{pct >= 80 ? '🏆' : pct >= 60 ? '📈' : '📚'}</div>
        <h2 className="text-2xl font-black mb-2" style={{ color: 'var(--text-1)' }}>Session Complete!</h2>
        <p className="text-sm mb-8" style={{ color: 'var(--text-3)' }}>{correct}/{total} correct · {pct}%</p>
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Correct', value: correct, color: '#10B981' },
            { label: 'Incorrect', value: total - correct, color: '#F43F5E' },
            { label: 'XP Earned', value: `+${correct * 30}`, color: '#F5C518' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl p-4"
              style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
              <div className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs" style={{ color: 'var(--text-3)' }}>{s.label}</div>
            </div>
          ))}
        </div>
        <button onClick={handleRestart}
          className="px-6 py-2.5 text-sm font-bold text-white rounded-xl"
          style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)' }}>
          Practice Again
        </button>
      </div>
    );
  }

  const diffStyle = q.difficulty === 'Easy'
    ? { color: '#10B981', bg: 'rgba(16,185,129,0.1)' }
    : q.difficulty === 'Medium'
    ? { color: '#F5C518', bg: 'rgba(245,197,24,0.1)' }
    : { color: '#F43F5E', bg: 'rgba(244,63,94,0.1)' };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Track */}
      <div className="flex items-center justify-between mb-5">
        <span className="text-xs" style={{ color: 'var(--text-3)' }}>Question {currentIndex + 1} of {questions.length}</span>
        <div className="flex gap-1">
          {questions.map((_, i) => (
            <div key={i} className="h-1 w-5 rounded-full transition-all"
              style={{ background: i < currentIndex ? '#10B981' : i === currentIndex ? '#4B84FF' : 'var(--border)' }} />
          ))}
        </div>
      </div>

      {/* Card */}
      <div className="rounded-2xl p-6 mb-4 fade-in"
        style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
        {/* Meta */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-xs font-bold px-2.5 py-1 rounded-full"
            style={{ background: diffStyle.bg, color: diffStyle.color }}>
            {q.difficulty}
          </span>
          <span className="text-xs font-medium" style={{ color: 'var(--text-3)' }}>
            {q.type === 'technical' ? '⚡ Technical' : '📝 MCQ'}
          </span>
          <span className="ml-auto text-xs font-bold" style={{ color: '#F5C518' }}>+{q.xp} XP</span>
        </div>

        <p className="font-semibold leading-7 mb-6 text-sm" style={{ color: 'var(--text-1)' }}>{q.question}</p>

        <div className="flex flex-col gap-2.5">
          {q.options.map((opt, i) => {
            let bg = 'var(--bg-raised)';
            let borderColor = 'var(--border)';
            let textColor = 'var(--text-2)';
            let cursor = 'pointer';

            if (selected !== null) {
              cursor = 'default';
              if (i === q.correctIndex) { bg = 'rgba(16,185,129,0.12)'; borderColor = '#10B981'; textColor = '#34D399'; }
              else if (i === selected) { bg = 'rgba(244,63,94,0.1)'; borderColor = '#F43F5E'; textColor = '#FCA5A5'; }
              else { bg = 'transparent'; borderColor = 'var(--border-dim)'; textColor = 'var(--text-3)'; }
            }

            return (
              <button key={i} onClick={() => handleSelect(i)}
                className="w-full text-left px-4 py-3 rounded-xl text-sm transition-all"
                style={{ background: bg, border: `1px solid ${borderColor}`, color: textColor, cursor }}>
                <span className="font-bold mr-2" style={{ color: 'var(--text-3)' }}>{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Explanation */}
      {showExplanation && (
        <div className="rounded-xl px-5 py-4 mb-4 fade-in"
          style={selected === q.correctIndex
            ? { background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)' }
            : { background: 'rgba(244,63,94,0.07)', border: '1px solid rgba(244,63,94,0.2)' }}>
          <p className="text-xs font-bold uppercase tracking-wide mb-2"
            style={{ color: selected === q.correctIndex ? '#34D399' : '#F87171' }}>
            {selected === q.correctIndex ? '✓ Correct!' : '✗ Incorrect'}
          </p>
          <p className="text-sm leading-6" style={{ color: 'var(--text-2)' }}>{q.explanation}</p>
        </div>
      )}

      {selected !== null && (
        <div className="flex justify-end">
          <button onClick={handleNext}
            className="px-5 py-2.5 text-sm font-bold text-white rounded-xl transition-all"
            style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)', boxShadow: '0 2px 10px rgba(75,132,255,0.25)' }}>
            {currentIndex + 1 >= questions.length ? 'See Results →' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  );
}
