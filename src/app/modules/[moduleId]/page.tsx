'use client';

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import ProgressBar from '@/components/ui/ProgressBar';
import { useProgress } from '@/lib/hooks/useProgress';
import { getModule } from '@/lib/content/modules';
import { getLessonsByModule } from '@/lib/content/lessons';
import { getQuestionsByModule } from '@/lib/content/questions';

export default function ModulePage({ params }: { params: Promise<{ moduleId: string }> }) {
  const { moduleId } = use(params);
  const mod = getModule(moduleId);
  if (!mod) notFound();

  const lessons = getLessonsByModule(moduleId);
  const questions = getQuestionsByModule(moduleId);
  const { progress, getModuleProgress } = useProgress();
  const mp = getModuleProgress(moduleId, lessons.length, questions.length);

  return (
    <AppShell title={mod.title}>
      <div className="max-w-3xl mx-auto">
        <Link href="/modules" className="text-xs mb-5 block transition-colors"
          style={{ color: 'var(--text-3)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-1)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-3)'; }}>
          ← All Modules
        </Link>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-start gap-4 mb-5">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shrink-0"
              style={{ background: `${mod.color}18` }}>{mod.icon}</div>
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full"
                  style={{ background: `${mod.color}15`, color: mod.color }}>{mod.level}</span>
                <span className="text-xs" style={{ color: 'var(--text-3)' }}>
                  {lessons.length} lessons · {questions.length} questions · {mod.xpTotal} XP
                </span>
              </div>
              <h1 className="text-2xl font-black mb-1" style={{ color: 'var(--text-1)' }}>{mod.title}</h1>
              <p className="text-sm" style={{ color: 'var(--text-3)' }}>{mod.description}</p>
            </div>
          </div>
          <div className="flex items-center justify-between text-xs mb-2" style={{ color: 'var(--text-3)' }}>
            <span>Progress</span><span>{mp.lessonPct}%</span>
          </div>
          <ProgressBar value={mp.lessonPct} color={mod.color} height="h-2" />
        </div>

        {/* Lessons */}
        <div className="mb-8">
          <h2 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--text-3)' }}>Lessons</h2>
          <div className="space-y-2">
            {lessons.map((lesson, i) => {
              const done = progress.completedLessons.includes(lesson.id);
              return (
                <Link key={lesson.id} href={`/modules/${moduleId}/${lesson.id}`}
                  className="flex items-center gap-4 rounded-xl p-4 transition-all block"
                  style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.border = `1px solid ${mod.color}30`; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.border = '1px solid var(--border-dim)'; }}>
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0"
                    style={done
                      ? { background: 'rgba(16,185,129,0.15)', color: '#34D399' }
                      : { background: 'var(--bg-raised)', color: 'var(--text-3)' }}>
                    {done ? '✓' : i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm mb-0.5 transition-colors" style={{ color: 'var(--text-1)' }}>{lesson.title}</div>
                    <div className="text-xs" style={{ color: 'var(--text-3)' }}>{lesson.subtitle}</div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 text-xs">
                    <span style={{ color: 'var(--text-3)' }}>{lesson.readTime}m</span>
                    <span className="font-bold" style={{ color: '#F5C518' }}>+{lesson.xp} XP</span>
                    <span style={{ color: 'var(--accent)' }}>→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Practice CTA */}
        <div className="rounded-2xl p-5 flex items-center justify-between"
          style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
          <div>
            <h3 className="font-semibold text-sm mb-1" style={{ color: 'var(--text-1)' }}>Test Your Knowledge</h3>
            <p className="text-xs" style={{ color: 'var(--text-3)' }}>{questions.length} questions · {mod.title}</p>
          </div>
          <Link href={`/practice?module=${moduleId}`}
            className="px-4 py-2 text-xs font-bold rounded-lg transition-all"
            style={{ background: `${mod.color}18`, color: mod.color }}>
            Practice Now →
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
