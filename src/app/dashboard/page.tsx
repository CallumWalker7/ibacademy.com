'use client';

import Link from 'next/link';
import AppShell from '@/components/layout/AppShell';
import ProgressBar from '@/components/ui/ProgressBar';
import { useProgress } from '@/lib/hooks/useProgress';
import { getLevelInfo } from '@/lib/utils/levels';
import { MODULES, getTotalLessons } from '@/lib/content/modules';
import { QUESTIONS } from '@/lib/content/questions';

export default function DashboardPage() {
  const { progress, loaded, getModuleProgress } = useProgress();
  const level = getLevelInfo(progress.xp);
  const totalLessons = getTotalLessons();
  const completedCount = progress.completedLessons.length;
  const overallPct = Math.round((completedCount / totalLessons) * 100);
  const answeredQs = Object.keys(progress.questionResults).length;
  const correctQs = Object.values(progress.questionResults).filter((r) => r.correct).length;
  const accuracy = answeredQs > 0 ? Math.round((correctQs / answeredQs) * 100) : 0;

  if (!loaded) {
    return (
      <AppShell title="Dashboard">
        <div className="flex items-center justify-center h-48 text-sm" style={{ color: 'var(--text-3)' }}>Loading...</div>
      </AppShell>
    );
  }

  return (
    <AppShell title="Dashboard">
      <div className="max-w-5xl mx-auto space-y-6">

        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-2xl p-6"
          style={{ background: 'linear-gradient(135deg, rgba(75,132,255,0.15), rgba(37,99,235,0.08))', border: '1px solid rgba(75,132,255,0.2)' }}>
          <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10 pointer-events-none"
            style={{ background: 'radial-gradient(#4B84FF, transparent)', filter: 'blur(30px)', transform: 'translate(30%, -30%)' }} />
          <div className="relative flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold mb-1" style={{ color: 'var(--text-1)' }}>
                {completedCount === 0 ? 'Welcome to IB Academy!' : 'Keep Going!'}
              </h2>
              <p className="text-sm" style={{ color: 'var(--text-2)' }}>
                {completedCount === 0
                  ? 'Start with Module 1: Accounting Fundamentals'
                  : `${completedCount} of ${totalLessons} lessons complete (${overallPct}%)`}
              </p>
            </div>
            <Link href="/modules/accounting"
              className="shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)', boxShadow: '0 2px 12px rgba(75,132,255,0.3)' }}>
              {completedCount === 0 ? 'Start Learning →' : 'Continue →'}
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total XP', value: progress.xp.toLocaleString(), unit: 'XP', color: '#F5C518' },
            { label: 'Level', value: level.name, unit: '', color: level.color },
            { label: 'Lessons Done', value: `${completedCount}/${totalLessons}`, unit: '', color: '#10B981' },
            { label: 'Accuracy', value: `${accuracy}%`, unit: '', color: '#4B84FF' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl p-5"
              style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
              <div className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs" style={{ color: 'var(--text-3)' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Level Progress */}
        <div className="rounded-2xl p-5" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold" style={{ color: level.color }}>{level.name}</span>
              {level.nextLevel && <span className="text-xs" style={{ color: 'var(--text-3)' }}>→ {level.nextLevel}</span>}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold" style={{ color: '#F5C518' }}>{progress.xp} XP</span>
              {level.maxXP !== Infinity && <span className="text-xs" style={{ color: 'var(--text-3)' }}>/ {level.maxXP}</span>}
            </div>
          </div>
          <ProgressBar value={level.progress} color={level.color} height="h-2" />
          {level.xpToNext > 0 && (
            <p className="text-xs mt-2" style={{ color: 'var(--text-3)' }}>{level.xpToNext} XP to {level.nextLevel}</p>
          )}
        </div>

        {/* Module Progress */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--text-3)' }}>Module Progress</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {MODULES.map((mod) => {
              const modQs = QUESTIONS.filter((q) => q.moduleId === mod.id).length;
              const mp = getModuleProgress(mod.id, mod.lessonIds.length, modQs);
              return (
                <Link key={mod.id} href={`/modules/${mod.id}`}
                  className="rounded-xl p-4 transition-all block"
                  style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.border = `1px solid ${mod.color}30`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.border = '1px solid var(--border-dim)'; }}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{mod.icon}</span>
                      <span className="text-sm font-medium" style={{ color: 'var(--text-1)' }}>{mod.title}</span>
                    </div>
                    <span className="text-xs" style={{ color: 'var(--text-3)' }}>{mp.completedLessons}/{mod.lessonIds.length}</span>
                  </div>
                  <ProgressBar value={mp.lessonPct} color={mod.color} height="h-1" />
                  {mp.accuracy > 0 && <p className="text-xs mt-1.5" style={{ color: 'var(--text-3)' }}>Quiz: {mp.accuracy}% accuracy</p>}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--text-3)' }}>Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { href: '/practice', icon: '✏️', title: 'Practice', desc: '71+ MCQs & technicals', color: '#4B84FF' },
              { href: '/calculators', icon: '🧮', title: 'Calculators', desc: 'DCF, LBO, Comps', color: '#10B981' },
              { href: '/ai-tutor', icon: '🤖', title: 'AI Tutor', desc: 'Ask any finance question', color: '#A78BFA' },
            ].map((a) => (
              <Link key={a.href} href={a.href}
                className="rounded-xl p-4 transition-all block group"
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.border = `1px solid ${a.color}30`; (e.currentTarget as HTMLElement).style.background = `${a.color}08`; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.border = '1px solid var(--border-dim)'; (e.currentTarget as HTMLElement).style.background = 'var(--bg-surface)'; }}>
                <div className="text-xl mb-2">{a.icon}</div>
                <div className="text-sm font-semibold mb-0.5" style={{ color: 'var(--text-1)' }}>{a.title}</div>
                <div className="text-xs" style={{ color: 'var(--text-3)' }}>{a.desc}</div>
              </Link>
            ))}
          </div>
        </div>

        {/* Weak Topics */}
        {progress.weakTopics.length > 0 && (
          <div className="rounded-2xl p-5" style={{ background: 'rgba(244,63,94,0.06)', border: '1px solid rgba(244,63,94,0.2)' }}>
            <h3 className="text-sm font-semibold mb-3" style={{ color: '#F87171' }}>📉 Areas to Improve</h3>
            <div className="flex flex-wrap gap-2">
              {progress.weakTopics.map((topic) => (
                <Link key={topic} href={`/practice?module=${topic}`}
                  className="text-xs px-3 py-1.5 rounded-full transition-colors"
                  style={{ background: 'rgba(244,63,94,0.1)', border: '1px solid rgba(244,63,94,0.2)', color: '#FCA5A5' }}>
                  {topic}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
