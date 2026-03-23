'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Lesson, ContentBlock } from '@/lib/content/lessons';
import { Module } from '@/lib/content/modules';
import { useProgress } from '@/lib/hooks/useProgress';
import { LESSON_REVIEWS, LessonQuestion } from '@/lib/content/lessonQuestions';

// ─── Content Block Renderer ──────────────────────────────────────────────────

function renderBlock(block: ContentBlock, i: number) {
  switch (block.type) {
    case 'heading':
      return (
        <h2 key={i} className="text-lg font-bold mt-10 mb-3" style={{ color: 'var(--text-1)' }}>
          {block.text}
        </h2>
      );
    case 'paragraph':
      return <p key={i} className="leading-7 mb-4 text-sm" style={{ color: 'var(--text-2)' }}>{block.text}</p>;
    case 'formula':
      return (
        <div key={i} className="my-4 rounded-xl px-5 py-3"
          style={{ background: 'rgba(75,132,255,0.08)', border: '1px solid rgba(75,132,255,0.2)' }}>
          <p className="font-mono text-sm font-semibold" style={{ color: '#7EB3FF' }}>{block.text}</p>
        </div>
      );
    case 'example':
      return (
        <div key={i} className="my-4 rounded-xl px-5 py-4"
          style={{ background: 'rgba(34,211,238,0.06)', border: '1px solid rgba(34,211,238,0.2)' }}>
          <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: '#22D3EE' }}>Example</p>
          <p className="text-sm leading-6" style={{ color: 'var(--text-2)' }}>{block.text}</p>
        </div>
      );
    case 'tip':
      return (
        <div key={i} className="my-4 rounded-xl px-5 py-4"
          style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.2)' }}>
          <p className="text-xs font-bold uppercase tracking-wide mb-2" style={{ color: '#34D399' }}>💡 Banker&apos;s Tip</p>
          <p className="text-sm leading-6" style={{ color: 'var(--text-2)' }}>{block.text}</p>
        </div>
      );
    case 'list':
      return (
        <ul key={i} className="my-4 space-y-2">
          {block.items?.map((item, j) => (
            <li key={j} className="flex gap-3 text-sm leading-6">
              <span className="mt-0.5 shrink-0" style={{ color: 'var(--accent)' }}>▸</span>
              <span style={{ color: 'var(--text-2)' }}>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div key={i} className="my-4 overflow-x-auto rounded-xl" style={{ border: '1px solid var(--border)' }}>
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: 'var(--bg-raised)' }}>
                {block.headers?.map((h, j) => (
                  <th key={j} className="px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wide"
                    style={{ color: 'var(--text-3)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows?.map((row, j) => (
                <tr key={j} style={{ background: j % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--border-dim)' }}>
                  {row.map((cell, k) => (
                    <td key={k} className="px-4 py-2.5 text-sm" style={{ color: 'var(--text-2)' }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return null;
  }
}

// ─── Single Question Card ────────────────────────────────────────────────────

function QuestionCard({
  q, qIdx, selectedAnswer, onAnswer,
}: {
  q: LessonQuestion;
  qIdx: number;
  selectedAnswer: number | undefined;
  onAnswer: (optIdx: number) => void;
}) {
  const answered = selectedAnswer !== undefined;
  const isCorrect = answered && selectedAnswer === q.correctIndex;

  return (
    <div className="mb-6 rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)', background: 'var(--bg-surface)' }}>
      {/* Question header */}
      <div className="px-5 py-4" style={{ borderBottom: '1px solid var(--border-dim)' }}>
        <div className="flex items-start gap-3">
          <span className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
            style={{
              background: answered ? (isCorrect ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)') : 'var(--bg-raised)',
              color: answered ? (isCorrect ? '#34D399' : '#F87171') : 'var(--text-3)',
            }}>
            {answered ? (isCorrect ? '✓' : '✗') : qIdx + 1}
          </span>
          <p className="text-sm font-semibold leading-6" style={{ color: 'var(--text-1)' }}>{q.question}</p>
        </div>
      </div>

      {/* Options */}
      <div className="p-4 space-y-2">
        {q.options.map((opt, optIdx) => {
          let bg = 'var(--bg-raised)';
          let border = 'var(--border-dim)';
          let textColor = 'var(--text-2)';

          if (answered) {
            if (optIdx === q.correctIndex) {
              bg = 'rgba(16,185,129,0.1)';
              border = 'rgba(16,185,129,0.4)';
              textColor = '#34D399';
            } else if (optIdx === selectedAnswer && selectedAnswer !== q.correctIndex) {
              bg = 'rgba(244,63,94,0.1)';
              border = 'rgba(244,63,94,0.3)';
              textColor = '#F87171';
            }
          }

          return (
            <button
              key={optIdx}
              onClick={() => onAnswer(optIdx)}
              disabled={answered}
              className="w-full text-left px-4 py-3 rounded-xl text-sm transition-all"
              style={{
                background: bg,
                border: `1px solid ${border}`,
                color: textColor,
                cursor: answered ? 'default' : 'pointer',
              }}
            >
              <span className="font-bold mr-2" style={{ color: 'var(--text-3)' }}>
                {['A', 'B', 'C', 'D'][optIdx]}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {answered && (
        <div className="px-5 pb-4">
          <div className="rounded-xl px-4 py-3"
            style={{ background: isCorrect ? 'rgba(16,185,129,0.07)' : 'rgba(244,63,94,0.07)', border: `1px solid ${isCorrect ? 'rgba(16,185,129,0.2)' : 'rgba(244,63,94,0.2)'}` }}>
            <p className="text-xs font-bold uppercase tracking-wide mb-1" style={{ color: isCorrect ? '#34D399' : '#F87171' }}>
              {isCorrect ? '✓ Correct' : '✗ Incorrect'} — Explanation
            </p>
            <p className="text-xs leading-5" style={{ color: 'var(--text-2)' }}>{q.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Score Card ──────────────────────────────────────────────────────────────

function ScoreCard({ score, total }: { score: number; total: number }) {
  const pct = Math.round((score / total) * 100);
  const color = pct === 100 ? '#10B981' : pct >= 66 ? '#4B84FF' : '#F5C518';
  const label = pct === 100 ? 'Perfect! 🎉' : pct >= 66 ? 'Good work!' : 'Keep reviewing';

  return (
    <div className="rounded-2xl p-5 mb-6 flex items-center gap-5"
      style={{ background: 'var(--bg-raised)', border: `1px solid ${color}30` }}>
      {/* Circle */}
      <div className="shrink-0 w-16 h-16 rounded-full flex flex-col items-center justify-center"
        style={{ background: `${color}15`, border: `2px solid ${color}` }}>
        <span className="text-lg font-black" style={{ color }}>{score}/{total}</span>
      </div>
      <div>
        <p className="font-bold text-sm" style={{ color: 'var(--text-1)' }}>{label}</p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>
          {pct === 100
            ? 'You nailed every question. Mark this lesson complete!'
            : pct >= 66
            ? 'Solid understanding. Review any wrong answers before moving on.'
            : 'Re-read the lesson sections where you struggled, then mark complete.'}
        </p>
      </div>
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

interface Props {
  lesson: Lesson;
  module: Module;
  prevLessonId?: string;
  nextLessonId?: string;
}

export default function LessonViewer({ lesson, module, prevLessonId, nextLessonId }: Props) {
  const { progress, completeLesson } = useProgress();
  const [completed, setCompleted] = useState(progress.completedLessons.includes(lesson.id));
  const [scrollProgress, setScrollProgress] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const review = LESSON_REVIEWS[lesson.id];
  const questions = review?.questions ?? [];
  const keyTakeaways = review?.keyTakeaways ?? [];

  const answeredCount = Object.keys(answers).length;
  const allAnswered = questions.length === 0 || answeredCount >= questions.length;
  const score = questions.filter((q, i) => answers[i] === q.correctIndex).length;

  // Scroll progress bar
  useEffect(() => {
    function onScroll() {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setScrollProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleAnswer(qIdx: number, optIdx: number) {
    if (answers[qIdx] !== undefined) return;
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  }

  function handleComplete() {
    if (!completed && allAnswered) {
      completeLesson(lesson.id, lesson.xp);
      setCompleted(true);
    }
  }

  return (
    <>
      {/* ── Scroll progress bar (fixed, full width) ── */}
      <div className="fixed top-0 left-0 right-0 z-50 h-[3px]" style={{ background: 'var(--border-dim)' }}>
        <div
          className="h-full transition-all duration-100"
          style={{ width: `${scrollProgress}%`, background: 'linear-gradient(90deg, #4B84FF, #22D3EE)' }}
        />
      </div>

      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs mb-6" style={{ color: 'var(--text-3)' }}>
          <Link href="/modules" className="hover:text-white transition-colors">Curriculum</Link>
          <span>›</span>
          <Link href={`/modules/${module.id}`} className="hover:text-white transition-colors">{module.title}</Link>
          <span>›</span>
          <span style={{ color: 'var(--text-2)' }}>{lesson.title}</span>
        </div>

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3 flex-wrap">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full"
              style={{ background: `${module.color}18`, color: module.color }}>{module.title}</span>
            <span className="text-xs" style={{ color: 'var(--text-3)' }}>{lesson.readTime} min read</span>
            {questions.length > 0 && (
              <span className="text-xs" style={{ color: 'var(--text-3)' }}>· {questions.length} check questions</span>
            )}
            <span className="text-xs font-bold" style={{ color: '#F5C518' }}>+{lesson.xp} XP</span>
          </div>
          <h1 className="text-2xl font-black mb-2" style={{ color: 'var(--text-1)' }}>{lesson.title}</h1>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>{lesson.subtitle}</p>
        </div>

        {/* Lesson content */}
        <div>{lesson.content.map((block, i) => renderBlock(block, i))}</div>

        {/* ── Key Takeaways ── */}
        {keyTakeaways.length > 0 && (
          <div className="mt-12 rounded-2xl p-6" style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">📋</span>
              <h3 className="font-bold text-sm" style={{ color: 'var(--text-1)' }}>Key Takeaways</h3>
            </div>
            <ul className="space-y-3">
              {keyTakeaways.map((t, i) => (
                <li key={i} className="flex gap-3 text-sm">
                  <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold mt-0.5"
                    style={{ background: 'var(--accent-dim)', color: 'var(--accent)' }}>{i + 1}</span>
                  <span style={{ color: 'var(--text-2)' }}>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ── Knowledge Check ── */}
        {questions.length > 0 && (
          <div className="mt-10">
            {/* Section header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <span className="text-lg">🧠</span>
                <div>
                  <h3 className="font-bold text-sm" style={{ color: 'var(--text-1)' }}>Knowledge Check</h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>
                    Answer all questions to unlock Mark Complete
                  </p>
                </div>
              </div>
              {/* Progress dots */}
              <div className="flex items-center gap-1.5">
                {questions.map((q, i) => {
                  const ans = answers[i];
                  const isRight = ans === q.correctIndex;
                  return (
                    <div key={i} className="w-2.5 h-2.5 rounded-full transition-all"
                      style={{
                        background: ans !== undefined
                          ? (isRight ? '#10B981' : '#F43F5E')
                          : 'var(--border)',
                      }} />
                  );
                })}
                <span className="ml-1 text-xs font-bold" style={{ color: 'var(--text-3)' }}>
                  {answeredCount}/{questions.length}
                </span>
              </div>
            </div>

            {/* Questions */}
            {questions.map((q, qIdx) => (
              <QuestionCard
                key={qIdx}
                q={q}
                qIdx={qIdx}
                selectedAnswer={answers[qIdx]}
                onAnswer={(optIdx) => handleAnswer(qIdx, optIdx)}
              />
            ))}

            {/* Score summary (shown after all answered) */}
            {allAnswered && questions.length > 0 && (
              <ScoreCard score={score} total={questions.length} />
            )}
          </div>
        )}

        {/* ── Footer Nav ── */}
        <div className="mt-12 pt-6 flex items-center justify-between" style={{ borderTop: '1px solid var(--border-dim)' }}>
          <div>
            {prevLessonId && (
              <Link href={`/modules/${module.id}/${prevLessonId}`}
                className="px-4 py-2 text-sm rounded-lg transition-all"
                style={{ background: 'var(--bg-raised)', color: 'var(--text-2)', border: '1px solid var(--border)' }}>
                ← Previous
              </Link>
            )}
          </div>
          <div className="flex items-center gap-3">
            {completed ? (
              <span className="flex items-center gap-2 text-sm font-medium" style={{ color: '#34D399' }}>
                ✓ Completed (+{lesson.xp} XP)
              </span>
            ) : (
              <div className="flex flex-col items-end gap-1">
                <button
                  onClick={handleComplete}
                  disabled={!allAnswered}
                  className="px-5 py-2 text-sm font-bold text-white rounded-lg transition-all"
                  style={{
                    background: allAnswered
                      ? 'linear-gradient(135deg, #4B84FF, #2563EB)'
                      : 'var(--bg-raised)',
                    boxShadow: allAnswered ? '0 2px 10px rgba(75,132,255,0.3)' : 'none',
                    color: allAnswered ? 'white' : 'var(--text-3)',
                    border: allAnswered ? 'none' : '1px solid var(--border)',
                    cursor: allAnswered ? 'pointer' : 'not-allowed',
                  }}
                >
                  Mark Complete (+{lesson.xp} XP)
                </button>
                {!allAnswered && questions.length > 0 && (
                  <p className="text-xs" style={{ color: 'var(--text-3)' }}>
                    Answer {questions.length - answeredCount} more question{questions.length - answeredCount !== 1 ? 's' : ''} to unlock
                  </p>
                )}
              </div>
            )}
            {nextLessonId && (
              <Link href={`/modules/${module.id}/${nextLessonId}`}
                className="px-4 py-2 text-sm font-bold text-white rounded-lg transition-all"
                style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', color: 'var(--accent)' }}>
                Next →
              </Link>
            )}
          </div>
        </div>

        {/* Bottom padding so content clears sticky nav */}
        <div className="h-16" />
      </div>
    </>
  );
}
