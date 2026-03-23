'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import {
  INTERVIEW_QUESTIONS,
  buildInterviewDeck,
  scoreAnswer,
  QuestionScore,
  InterviewQuestion,
  FirmType,
} from '@/lib/content/interviewQuestions';
import { useInterviewProgress } from '@/lib/hooks/useInterviewProgress';

// ─── Types ───────────────────────────────────────────────────────────────────

type Phase = 'landing' | 'countdown' | 'questioning' | 'post-question' | 'results';
type Mode = 'full' | 'technical' | 'behavioral';

const FIRM_CONFIG = {
  bb: {
    name: 'Bulge Bracket',
    examples: 'Goldman Sachs, Morgan Stanley, JPMorgan',
    interviewer: 'Emily Chen',
    title: 'VP, Investment Banking',
    avatar: 'EC',
    color: '#4B84FF',
    description: 'Rigorous, high-pressure. Expect difficult technical follow-ups, market knowledge tests, and intense scrutiny of every answer.',
    questionCount: 8,
  },
  eb: {
    name: 'Elite Boutique',
    examples: 'Evercore, Lazard, PJT Partners',
    interviewer: 'Michael Reeves',
    title: 'Director, Advisory',
    avatar: 'MR',
    color: '#10B981',
    description: 'Sophisticated, deal-focused. Emphasis on strategic thinking, transaction experience, and why you want an advisory-only role.',
    questionCount: 7,
  },
  mm: {
    name: 'Middle Market',
    examples: 'Jefferies, Houlihan Lokey, William Blair',
    interviewer: 'Sarah Johnson',
    title: 'Associate, M&A',
    avatar: 'SJ',
    color: '#F5C518',
    description: 'Practical, generalist. Deal breadth over depth. They want to know you can handle multiple workstreams and clients simultaneously.',
    questionCount: 6,
  },
};

const GRADE_CONFIG = {
  A: { color: '#10B981', bg: 'rgba(16,185,129,0.12)', label: 'Excellent' },
  B: { color: '#4B84FF', bg: 'rgba(75,132,255,0.12)', label: 'Good' },
  C: { color: '#F5C518', bg: 'rgba(245,197,24,0.12)', label: 'Needs Work' },
  D: { color: '#F97316', bg: 'rgba(249,115,22,0.12)', label: 'Poor' },
  F: { color: '#F43F5E', bg: 'rgba(244,63,94,0.12)', label: 'No Answer' },
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function TimerBar({ timeLimit, onExpire }: { timeLimit: number; onExpire: () => void }) {
  const [remaining, setRemaining] = useState(timeLimit);
  const expiredRef = useRef(false);

  useEffect(() => {
    expiredRef.current = false;
    setRemaining(timeLimit);
    const id = setInterval(() => {
      setRemaining(prev => {
        if (prev <= 1) {
          clearInterval(id);
          if (!expiredRef.current) {
            expiredRef.current = true;
            setTimeout(onExpire, 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timeLimit, onExpire]);

  const pct = (remaining / timeLimit) * 100;
  const color = pct > 50 ? '#10B981' : pct > 25 ? '#F5C518' : '#F43F5E';
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium" style={{ color: 'var(--text-3)' }}>Time remaining</span>
        <span className="text-sm font-mono font-bold" style={{ color }}>
          {mins}:{secs.toString().padStart(2, '0')}
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border-dim)' }}>
        <div className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function InterviewPage() {
  const { progress, saveSession } = useInterviewProgress();

  // Phase state
  const [phase, setPhase] = useState<Phase>('landing');
  const [firmType, setFirmType] = useState<FirmType>('bb');
  const [mode, setMode] = useState<Mode>('full');
  const [countdown, setCountdown] = useState(3);

  // Session state
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [scores, setScores] = useState<QuestionScore[]>([]);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [sessionStartTime, setSessionStartTime] = useState(Date.now());
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [followUpIdx, setFollowUpIdx] = useState(0);

  const firm = FIRM_CONFIG[firmType];
  const currentQuestion = questions[currentIdx];

  // ── Start interview ──────────────────────────────────────────────────────
  function startInterview() {
    const deck = buildInterviewDeck(firmType, mode, FIRM_CONFIG[firmType].questionCount);
    setQuestions(deck);
    setCurrentIdx(0);
    setScores([]);
    setCurrentAnswer('');
    setShowFollowUp(false);
    setFollowUpIdx(0);
    setCountdown(3);
    setSessionStartTime(Date.now());
    setPhase('countdown');
  }

  // Countdown effect
  useEffect(() => {
    if (phase !== 'countdown') return;
    if (countdown <= 0) {
      setPhase('questioning');
      setQuestionStartTime(Date.now());
      return;
    }
    const id = setTimeout(() => setCountdown(c => c - 1), 1000);
    return () => clearTimeout(id);
  }, [phase, countdown]);

  // ── Submit answer ────────────────────────────────────────────────────────
  const submitAnswer = useCallback(() => {
    if (!currentQuestion) return;
    const timeUsed = Math.round((Date.now() - questionStartTime) / 1000);
    const score = scoreAnswer(currentQuestion, currentAnswer, timeUsed);
    setScores(prev => [...prev, score]);
    setShowFollowUp(false);
    setFollowUpIdx(0);
    setPhase('post-question');
  }, [currentQuestion, currentAnswer, questionStartTime]);

  // Timer expiry → auto-submit
  const handleTimerExpire = useCallback(() => {
    submitAnswer();
  }, [submitAnswer]);

  // ── Next question ────────────────────────────────────────────────────────
  function nextQuestion() {
    const next = currentIdx + 1;
    if (next >= questions.length) {
      finishSession();
    } else {
      setCurrentIdx(next);
      setCurrentAnswer('');
      setShowFollowUp(false);
      setFollowUpIdx(0);
      setQuestionStartTime(Date.now());
      setPhase('questioning');
    }
  }

  // ── Finish session ───────────────────────────────────────────────────────
  function finishSession() {
    const allScores = scores;
    const techScores = allScores.filter((_, i) => questions[i]?.type === 'technical');
    const behScores = allScores.filter((_, i) => questions[i]?.type === 'behavioral');

    const avg = (arr: QuestionScore[]) =>
      arr.length > 0 ? Math.round(arr.reduce((a, s) => a + s.score, 0) / arr.length) : 0;

    const overallScore = avg(allScores);
    const technicalScore = avg(techScores);
    const behavioralScore = avg(behScores);

    // Category scores
    const questionScores = allScores.map((s, i) => ({
      questionId: s.questionId,
      score: s.score,
      category: questions[i]?.category ?? 'unknown',
    }));

    const catAverages: Record<string, number[]> = {};
    questionScores.forEach(({ category, score }) => {
      if (!catAverages[category]) catAverages[category] = [];
      catAverages[category].push(score);
    });

    const weakCategories = Object.entries(catAverages)
      .filter(([, scores]) => scores.reduce((a, b) => a + b, 0) / scores.length < 60)
      .map(([cat]) => cat);

    const strongCategories = Object.entries(catAverages)
      .filter(([, scores]) => scores.reduce((a, b) => a + b, 0) / scores.length >= 75)
      .map(([cat]) => cat);

    saveSession({
      firmType,
      mode,
      overallScore,
      technicalScore,
      behavioralScore,
      questionsAttempted: allScores.length,
      durationSeconds: Math.round((Date.now() - sessionStartTime) / 1000),
      weakCategories,
      strongCategories,
      questionScores,
    });

    setPhase('results');
  }

  // ─── LANDING ──────────────────────────────────────────────────────────────
  if (phase === 'landing') {
    return (
      <div className="max-w-4xl mx-auto px-2">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🎯</span>
            <div>
              <h1 className="text-2xl font-black" style={{ color: 'var(--text-1)' }}>Interview Simulator</h1>
              <p className="text-sm" style={{ color: 'var(--text-3)' }}>Superday-level IB interview practice with instant AI feedback</p>
            </div>
          </div>

          {/* Past performance strip */}
          {progress.totalSessions > 0 && (
            <div className="mt-4 rounded-xl px-5 py-3 flex items-center gap-6" style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}>
              <div className="text-center">
                <p className="text-xs" style={{ color: 'var(--text-3)' }}>Sessions</p>
                <p className="text-lg font-black" style={{ color: 'var(--text-1)' }}>{progress.totalSessions}</p>
              </div>
              <div className="text-center">
                <p className="text-xs" style={{ color: 'var(--text-3)' }}>Avg Score</p>
                <p className="text-lg font-black" style={{ color: 'var(--accent)' }}>{progress.averageScore}%</p>
              </div>
              <div className="text-center">
                <p className="text-xs" style={{ color: 'var(--text-3)' }}>Best Score</p>
                <p className="text-lg font-black" style={{ color: '#10B981' }}>{progress.bestScore}%</p>
              </div>
              <div className="text-center">
                <p className="text-xs" style={{ color: 'var(--text-3)' }}>Qs Answered</p>
                <p className="text-lg font-black" style={{ color: 'var(--text-1)' }}>{progress.totalQuestionsAnswered}</p>
              </div>
              {Object.keys(progress.categoryAverages).length > 0 && (
                <div className="flex-1">
                  <p className="text-xs mb-1.5" style={{ color: 'var(--text-3)' }}>Category Performance</p>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(progress.categoryAverages).map(([cat, score]) => (
                      <span key={cat} className="text-xs px-2 py-0.5 rounded-full font-bold capitalize"
                        style={{ background: score >= 70 ? 'rgba(16,185,129,0.15)' : 'rgba(244,63,94,0.12)', color: score >= 70 ? '#34D399' : '#F87171' }}>
                        {cat}: {score}%
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left: Firm selector */}
          <div>
            <h2 className="text-sm font-bold mb-3" style={{ color: 'var(--text-2)' }}>1. SELECT FIRM TYPE</h2>
            <div className="space-y-3">
              {(Object.keys(FIRM_CONFIG) as FirmType[]).map(ft => {
                const f = FIRM_CONFIG[ft];
                const active = firmType === ft;
                return (
                  <button key={ft} onClick={() => setFirmType(ft)}
                    className="w-full text-left rounded-xl p-4 transition-all"
                    style={{
                      background: active ? `${f.color}12` : 'var(--bg-raised)',
                      border: `1px solid ${active ? f.color : 'var(--border)'}`,
                    }}>
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <span className="font-bold text-sm" style={{ color: active ? f.color : 'var(--text-1)' }}>{f.name}</span>
                        {active && <span className="ml-2 text-xs font-bold" style={{ color: f.color }}>✓ Selected</span>}
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${f.color}20`, color: f.color }}>
                        {f.questionCount} Qs
                      </span>
                    </div>
                    <p className="text-xs mb-1" style={{ color: 'var(--text-3)' }}>{f.examples}</p>
                    <p className="text-xs leading-5" style={{ color: 'var(--text-3)' }}>{f.description}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Mode + preview */}
          <div>
            <h2 className="text-sm font-bold mb-3" style={{ color: 'var(--text-2)' }}>2. INTERVIEW MODE</h2>
            <div className="space-y-2 mb-6">
              {([
                ['full', '🎯 Full Interview', 'Mix of technical + behavioral (65/35 split)'],
                ['technical', '⚙️ Technical Only', 'Accounting, valuation, M&A, LBO questions'],
                ['behavioral', '💼 Behavioral Only', 'Fit, story, and motivation questions'],
              ] as const).map(([m, label, desc]) => (
                <button key={m} onClick={() => setMode(m)}
                  className="w-full text-left rounded-xl px-4 py-3 transition-all"
                  style={{
                    background: mode === m ? 'var(--accent-dim)' : 'var(--bg-raised)',
                    border: `1px solid ${mode === m ? 'var(--accent)' : 'var(--border)'}`,
                  }}>
                  <div className="font-bold text-sm" style={{ color: mode === m ? '#7EB3FF' : 'var(--text-1)' }}>{label}</div>
                  <div className="text-xs mt-0.5" style={{ color: 'var(--text-3)' }}>{desc}</div>
                </button>
              ))}
            </div>

            {/* Interviewer card */}
            <div className="rounded-xl p-4 mb-6" style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}>
              <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-3)' }}>Your Interviewer</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-white"
                  style={{ background: `linear-gradient(135deg, ${firm.color}, ${firm.color}aa)` }}>
                  {firm.avatar}
                </div>
                <div>
                  <p className="font-bold text-sm" style={{ color: 'var(--text-1)' }}>{firm.interviewer}</p>
                  <p className="text-xs" style={{ color: 'var(--text-3)' }}>{firm.title}</p>
                  <p className="text-xs" style={{ color: firm.color }}>{firm.name} — {firm.examples.split(',')[0].trim()}</p>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="rounded-xl p-4 mb-6" style={{ background: 'rgba(75,132,255,0.06)', border: '1px solid rgba(75,132,255,0.2)' }}>
              <p className="text-xs font-bold mb-2" style={{ color: 'var(--accent)' }}>💡 How it works</p>
              <ul className="space-y-1">
                {[
                  'Each question has a countdown timer — answer before time runs out',
                  'Type your full answer — more detail = higher score',
                  'Get instant feedback and model answer after each question',
                  'Receive a comprehensive performance report at the end',
                ].map((tip, i) => (
                  <li key={i} className="flex gap-2 text-xs" style={{ color: 'var(--text-3)' }}>
                    <span style={{ color: 'var(--accent)' }}>▸</span>{tip}
                  </li>
                ))}
              </ul>
            </div>

            <button onClick={startInterview}
              className="w-full py-3 font-bold text-white rounded-xl transition-all text-sm"
              style={{ background: `linear-gradient(135deg, ${firm.color}, ${firm.color}cc)`, boxShadow: `0 4px 20px ${firm.color}40` }}>
              Start Interview →
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ─── COUNTDOWN ────────────────────────────────────────────────────────────
  if (phase === 'countdown') {
    return (
      <div className="max-w-xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-xl text-white mb-6"
          style={{ background: `linear-gradient(135deg, ${firm.color}, ${firm.color}aa)` }}>
          {firm.avatar}
        </div>
        <p className="text-sm mb-1" style={{ color: 'var(--text-3)' }}>{firm.interviewer} · {firm.title}</p>
        <p className="font-bold text-lg mb-8" style={{ color: 'var(--text-1)' }}>
          {firm.name} Interview · {mode === 'full' ? 'Full' : mode === 'technical' ? 'Technical' : 'Behavioral'}
        </p>
        <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6"
          style={{ background: `${firm.color}15`, border: `3px solid ${firm.color}` }}>
          <span className="text-5xl font-black" style={{ color: firm.color }}>
            {countdown === 0 ? '🚀' : countdown}
          </span>
        </div>
        <p className="text-sm" style={{ color: 'var(--text-3)' }}>
          {countdown > 0 ? 'Get ready...' : 'Starting now'}
        </p>
      </div>
    );
  }

  // ─── QUESTIONING ──────────────────────────────────────────────────────────
  if (phase === 'questioning' && currentQuestion) {
    const diffLabel = currentQuestion.difficulty === 1 ? 'Easy' : currentQuestion.difficulty === 2 ? 'Medium' : 'Hard';
    const diffColor = currentQuestion.difficulty === 1 ? '#10B981' : currentQuestion.difficulty === 2 ? '#F5C518' : '#F43F5E';
    const followUp = currentQuestion.followUps[followUpIdx];

    return (
      <div className="max-w-3xl mx-auto">
        {/* Progress bar */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex gap-1.5 flex-1">
            {questions.map((_, i) => (
              <div key={i} className="h-1.5 flex-1 rounded-full"
                style={{ background: i < currentIdx ? firm.color : i === currentIdx ? `${firm.color}80` : 'var(--border)' }} />
            ))}
          </div>
          <span className="text-xs font-bold shrink-0" style={{ color: 'var(--text-3)' }}>
            {currentIdx + 1} / {questions.length}
          </span>
        </div>

        {/* Interviewer header */}
        <div className="flex items-center gap-3 mb-6 rounded-xl px-4 py-3"
          style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
            style={{ background: `linear-gradient(135deg, ${firm.color}, ${firm.color}aa)` }}>
            {firm.avatar}
          </div>
          <div className="flex-1">
            <span className="font-bold text-xs" style={{ color: 'var(--text-1)' }}>{firm.interviewer}</span>
            <span className="mx-2 text-xs" style={{ color: 'var(--text-3)' }}>·</span>
            <span className="text-xs" style={{ color: 'var(--text-3)' }}>{firm.title}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2 py-0.5 rounded-full font-bold capitalize"
              style={{ background: `${diffColor}15`, color: diffColor }}>{diffLabel}</span>
            <span className="text-xs px-2 py-0.5 rounded-full font-bold capitalize"
              style={{ background: 'var(--bg-surface)', color: 'var(--text-3)', border: '1px solid var(--border-dim)' }}>
              {currentQuestion.category}
            </span>
          </div>
        </div>

        {/* Question */}
        <div className="rounded-2xl p-6 mb-5" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
          <p className="text-base font-semibold leading-7" style={{ color: 'var(--text-1)' }}>
            {showFollowUp && followUp ? `↪ Follow-up: ${followUp}` : currentQuestion.question}
          </p>
          {showFollowUp && followUp && (
            <p className="text-xs mt-2 italic" style={{ color: 'var(--text-3)' }}>
              (Building on your previous answer)
            </p>
          )}
        </div>

        {/* Timer */}
        <TimerBar
          key={`${currentIdx}-${showFollowUp ? followUpIdx : 'main'}`}
          timeLimit={showFollowUp ? 60 : currentQuestion.timeLimit}
          onExpire={handleTimerExpire}
        />

        {/* Answer textarea */}
        <textarea
          value={currentAnswer}
          onChange={e => setCurrentAnswer(e.target.value)}
          placeholder="Type your answer here... Be thorough — the scoring system rewards comprehensive answers."
          className="w-full rounded-xl p-4 text-sm leading-7 resize-none outline-none transition-all"
          rows={8}
          style={{
            background: 'var(--bg-raised)',
            border: '1px solid var(--border)',
            color: 'var(--text-1)',
            fontFamily: 'inherit',
          }}
          onFocus={e => { e.target.style.borderColor = 'var(--accent)'; }}
          onBlur={e => { e.target.style.borderColor = 'var(--border)'; }}
        />

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            {!showFollowUp && currentQuestion.followUps.length > 0 && (
              <button onClick={() => setShowFollowUp(true)}
                className="text-xs px-3 py-1.5 rounded-lg transition-all"
                style={{ color: 'var(--text-3)', border: '1px solid var(--border-dim)' }}>
                Skip to follow-up
              </button>
            )}
          </div>
          <button onClick={submitAnswer}
            className="px-6 py-2.5 text-sm font-bold text-white rounded-xl transition-all"
            style={{ background: `linear-gradient(135deg, ${firm.color}, ${firm.color}cc)`, boxShadow: `0 2px 12px ${firm.color}40` }}>
            Submit Answer →
          </button>
        </div>
      </div>
    );
  }

  // ─── POST-QUESTION FEEDBACK ───────────────────────────────────────────────
  if (phase === 'post-question' && currentQuestion) {
    const latestScore = scores[scores.length - 1];
    const gradeConfig = GRADE_CONFIG[latestScore.grade];
    const isLast = currentIdx + 1 >= questions.length;

    return (
      <div className="max-w-3xl mx-auto">
        {/* Score header */}
        <div className="rounded-2xl p-6 mb-5" style={{ background: gradeConfig.bg, border: `1px solid ${gradeConfig.color}30` }}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full flex flex-col items-center justify-center shrink-0"
              style={{ background: `${gradeConfig.color}20`, border: `2px solid ${gradeConfig.color}` }}>
              <span className="text-xl font-black" style={{ color: gradeConfig.color }}>{latestScore.grade}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span className="font-bold" style={{ color: 'var(--text-1)' }}>{gradeConfig.label}</span>
                <span className="text-sm font-bold" style={{ color: gradeConfig.color }}>{latestScore.score}/100</span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-3)' }}>
                {latestScore.score >= 85
                  ? 'Strong answer — you covered the key concepts clearly.'
                  : latestScore.score >= 70
                  ? 'Good answer. A few important points could be strengthened.'
                  : latestScore.score >= 50
                  ? 'Partial answer. Several key concepts were missing or underdeveloped.'
                  : 'Needs significant improvement. Review the model answer carefully.'}
              </p>
            </div>
          </div>

          {/* Points covered/missed */}
          {currentQuestion.type === 'technical' && (
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div>
                <p className="text-xs font-bold mb-1.5" style={{ color: '#34D399' }}>✓ Covered ({latestScore.coveredPoints.length})</p>
                {latestScore.coveredPoints.length > 0 ? (
                  <ul className="space-y-1">
                    {latestScore.coveredPoints.map((p, i) => (
                      <li key={i} className="text-xs flex gap-1.5" style={{ color: 'var(--text-2)' }}>
                        <span style={{ color: '#34D399' }}>✓</span>
                        <span className="capitalize">{p.split('|')[0]}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-xs" style={{ color: 'var(--text-3)' }}>None detected</p>}
              </div>
              <div>
                <p className="text-xs font-bold mb-1.5" style={{ color: '#F87171' }}>✗ Missing ({latestScore.missedPoints.length})</p>
                {latestScore.missedPoints.length > 0 ? (
                  <ul className="space-y-1">
                    {latestScore.missedPoints.slice(0, 5).map((p, i) => (
                      <li key={i} className="text-xs flex gap-1.5" style={{ color: 'var(--text-2)' }}>
                        <span style={{ color: '#F87171' }}>✗</span>
                        <span className="capitalize">{p.split('|')[0]}</span>
                      </li>
                    ))}
                  </ul>
                ) : <p className="text-xs" style={{ color: '#34D399' }}>All key points covered!</p>}
              </div>
            </div>
          )}
        </div>

        {/* Model Answer */}
        <div className="rounded-2xl overflow-hidden mb-5" style={{ border: '1px solid var(--border)' }}>
          <div className="px-5 py-3 flex items-center gap-2"
            style={{ background: 'var(--bg-raised)', borderBottom: '1px solid var(--border-dim)' }}>
            <span className="text-sm">📖</span>
            <span className="text-sm font-bold" style={{ color: 'var(--text-1)' }}>Model Answer</span>
            <span className="text-xs ml-1" style={{ color: 'var(--text-3)' }}>— what an offer-level answer looks like</span>
          </div>
          <div className="p-5">
            <p className="text-sm leading-7 whitespace-pre-line" style={{ color: 'var(--text-2)' }}>
              {currentQuestion.modelAnswer}
            </p>
          </div>
        </div>

        {/* Follow-up questions */}
        {currentQuestion.followUps.length > 0 && (
          <div className="rounded-xl px-5 py-4 mb-5" style={{ background: 'rgba(75,132,255,0.06)', border: '1px solid rgba(75,132,255,0.2)' }}>
            <p className="text-xs font-bold mb-2" style={{ color: 'var(--accent)' }}>Common Follow-Up Questions</p>
            <ul className="space-y-1">
              {currentQuestion.followUps.map((fq, i) => (
                <li key={i} className="text-xs flex gap-2" style={{ color: 'var(--text-3)' }}>
                  <span style={{ color: 'var(--accent)' }}>▸</span>{fq}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <span className="text-xs" style={{ color: 'var(--text-3)' }}>
            Question {currentIdx + 1} of {questions.length}
          </span>
          <button onClick={isLast ? finishSession : nextQuestion}
            className="px-6 py-2.5 text-sm font-bold text-white rounded-xl"
            style={{ background: `linear-gradient(135deg, ${firm.color}, ${firm.color}cc)` }}>
            {isLast ? 'View Results →' : 'Next Question →'}
          </button>
        </div>
      </div>
    );
  }

  // ─── RESULTS ──────────────────────────────────────────────────────────────
  if (phase === 'results') {
    const overall = Math.round(scores.reduce((a, s) => a + s.score, 0) / scores.length);
    const techScores = scores.filter((_, i) => questions[i]?.type === 'technical');
    const behScores = scores.filter((_, i) => questions[i]?.type === 'behavioral');
    const techAvg = techScores.length ? Math.round(techScores.reduce((a, s) => a + s.score, 0) / techScores.length) : 0;
    const behAvg = behScores.length ? Math.round(behScores.reduce((a, s) => a + s.score, 0) / behScores.length) : 0;

    const overallGrade = overall >= 85 ? 'A' : overall >= 70 ? 'B' : overall >= 55 ? 'C' : 'D';
    const overallGradeConfig = GRADE_CONFIG[overallGrade];

    const verdict = overall >= 85
      ? 'Offer-Level Performance'
      : overall >= 70
      ? 'Strong Candidate'
      : overall >= 55
      ? 'Developing — Keep Practicing'
      : 'Needs Significant Work';

    // Category breakdown
    const catScores: Record<string, number[]> = {};
    scores.forEach((s, i) => {
      const cat = questions[i]?.category ?? 'unknown';
      if (!catScores[cat]) catScores[cat] = [];
      catScores[cat].push(s.score);
    });

    return (
      <div className="max-w-3xl mx-auto">
        {/* Hero score */}
        <div className="rounded-2xl p-8 mb-6 text-center" style={{ background: `${overallGradeConfig.color}10`, border: `1px solid ${overallGradeConfig.color}30` }}>
          <div className="inline-flex flex-col items-center">
            <div className="w-24 h-24 rounded-full flex flex-col items-center justify-center mb-3"
              style={{ background: `${overallGradeConfig.color}20`, border: `3px solid ${overallGradeConfig.color}` }}>
              <span className="text-3xl font-black" style={{ color: overallGradeConfig.color }}>{overall}%</span>
            </div>
            <h2 className="text-xl font-black mb-1" style={{ color: 'var(--text-1)' }}>{verdict}</h2>
            <p className="text-sm" style={{ color: 'var(--text-3)' }}>
              {firm.name} Interview · {mode === 'full' ? 'Full' : mode === 'technical' ? 'Technical' : 'Behavioral'} · {scores.length} questions
            </p>
          </div>
        </div>

        {/* Score breakdown */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Overall', score: overall, color: overallGradeConfig.color },
            { label: 'Technical', score: techAvg || '—', color: '#4B84FF' },
            { label: 'Behavioral', score: behAvg || '—', color: '#10B981' },
          ].map(({ label, score, color }) => (
            <div key={label} className="rounded-xl p-4 text-center" style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}>
              <p className="text-xs mb-1" style={{ color: 'var(--text-3)' }}>{label}</p>
              <p className="text-2xl font-black" style={{ color }}>{typeof score === 'number' ? `${score}%` : score}</p>
            </div>
          ))}
        </div>

        {/* Category performance */}
        {Object.keys(catScores).length > 1 && (
          <div className="rounded-2xl p-5 mb-6" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border)' }}>
            <h3 className="text-sm font-bold mb-4" style={{ color: 'var(--text-1)' }}>Performance by Category</h3>
            <div className="space-y-3">
              {Object.entries(catScores).map(([cat, catArr]) => {
                const avg = Math.round(catArr.reduce((a, b) => a + b, 0) / catArr.length);
                const col = avg >= 75 ? '#10B981' : avg >= 55 ? '#F5C518' : '#F43F5E';
                return (
                  <div key={cat}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-medium capitalize" style={{ color: 'var(--text-2)' }}>{cat}</span>
                      <span className="text-xs font-bold" style={{ color: col }}>{avg}%</span>
                    </div>
                    <div className="h-1.5 rounded-full" style={{ background: 'var(--border-dim)' }}>
                      <div className="h-full rounded-full" style={{ width: `${avg}%`, background: col }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Per-question breakdown */}
        <div className="rounded-2xl overflow-hidden mb-6" style={{ border: '1px solid var(--border)' }}>
          <div className="px-5 py-3" style={{ background: 'var(--bg-raised)', borderBottom: '1px solid var(--border-dim)' }}>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-1)' }}>Question-by-Question Breakdown</h3>
          </div>
          {scores.map((s, i) => {
            const q = questions[i];
            if (!q) return null;
            const gc = GRADE_CONFIG[s.grade];
            return (
              <div key={i} className="px-5 py-4" style={{ borderTop: i > 0 ? '1px solid var(--border-dim)' : 'none' }}>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black shrink-0"
                    style={{ background: gc.bg, color: gc.color }}>{s.grade}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium leading-5 mb-1" style={{ color: 'var(--text-1)' }}>{q.question}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold" style={{ color: gc.color }}>{s.score}/100</span>
                      <span className="text-xs capitalize" style={{ color: 'var(--text-3)' }}>{q.category}</span>
                      <span className="text-xs" style={{ color: 'var(--text-3)' }}>· {s.timeUsed}s used</span>
                      {s.missedPoints.length > 0 && (
                        <span className="text-xs" style={{ color: '#F87171' }}>
                          · Missing: {s.missedPoints.slice(0, 2).map(p => p.split('|')[0]).join(', ')}
                          {s.missedPoints.length > 2 ? ` +${s.missedPoints.length - 2} more` : ''}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Improvement plan */}
        <div className="rounded-2xl p-5 mb-6" style={{ background: 'rgba(75,132,255,0.06)', border: '1px solid rgba(75,132,255,0.2)' }}>
          <h3 className="text-sm font-bold mb-3" style={{ color: 'var(--accent)' }}>📈 Your Improvement Plan</h3>
          <div className="space-y-2">
            {Object.entries(catScores)
              .sort(([, a], [, b]) => {
                const avgA = a.reduce((x, y) => x + y, 0) / a.length;
                const avgB = b.reduce((x, y) => x + y, 0) / b.length;
                return avgA - avgB;
              })
              .slice(0, 3)
              .map(([cat, catArr]) => {
                const avg = Math.round(catArr.reduce((a, b) => a + b, 0) / catArr.length);
                const lessonMap: Record<string, string> = {
                  accounting: '/modules/accounting',
                  valuation: '/modules/valuation',
                  ma: '/modules/ma',
                  lbo: '/modules/lbo',
                };
                return (
                  <div key={cat} className="flex items-center justify-between">
                    <span className="text-sm capitalize" style={{ color: 'var(--text-2)' }}>
                      {avg < 60 ? '🔴' : '🟡'} {cat}: {avg}% — {avg < 60 ? 'needs review' : 'room for improvement'}
                    </span>
                    {lessonMap[cat] && (
                      <Link href={lessonMap[cat]}
                        className="text-xs px-2 py-1 rounded-lg"
                        style={{ color: 'var(--accent)', border: '1px solid var(--accent-dim)' }}>
                        Review →
                      </Link>
                    )}
                  </div>
                );
              })}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button onClick={() => setPhase('landing')}
            className="flex-1 py-2.5 text-sm font-bold rounded-xl transition-all"
            style={{ background: 'var(--bg-raised)', color: 'var(--text-2)', border: '1px solid var(--border)' }}>
            ← New Interview
          </button>
          <Link href="/cheatsheet"
            className="flex-1 py-2.5 text-sm font-bold text-center rounded-xl transition-all"
            style={{ background: 'var(--bg-raised)', color: 'var(--accent)', border: '1px solid var(--border)' }}>
            Review Cheat Sheet
          </Link>
          <button onClick={startInterview}
            className="flex-1 py-2.5 text-sm font-bold text-white rounded-xl"
            style={{ background: `linear-gradient(135deg, ${firm.color}, ${firm.color}cc)` }}>
            Retry →
          </button>
        </div>
      </div>
    );
  }

  return null;
}
