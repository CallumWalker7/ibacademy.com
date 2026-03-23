'use client';

import Link from 'next/link';
import AppShell from '@/components/layout/AppShell';
import ProgressBar from '@/components/ui/ProgressBar';
import { useProgress } from '@/lib/hooks/useProgress';
import { MODULES } from '@/lib/content/modules';
import { QUESTIONS } from '@/lib/content/questions';

export default function ModulesPage() {
  const { getModuleProgress } = useProgress();
  return (
    <AppShell title="Curriculum">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-2xl font-black mb-2" style={{ color: 'var(--text-1)' }}>Course Curriculum</h2>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>6 modules · 42 lessons · 71+ practice questions</p>
        </div>
        <div className="space-y-4">
          {MODULES.map((mod, i) => {
            const modQs = QUESTIONS.filter((q) => q.moduleId === mod.id).length;
            const mp = getModuleProgress(mod.id, mod.lessonIds.length, modQs);
            return (
              <div key={mod.id} className="rounded-2xl overflow-hidden"
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0"
                      style={{ background: `${mod.color}18` }}>{mod.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: 'var(--text-3)' }}>Module {i + 1}</span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                          style={{ background: `${mod.color}15`, color: mod.color }}>{mod.level}</span>
                        {mp.lessonPct === 100 && <span className="text-xs font-bold" style={{ color: '#10B981' }}>✓ Complete</span>}
                      </div>
                      <h3 className="text-lg font-bold mb-1" style={{ color: 'var(--text-1)' }}>{mod.title}</h3>
                      <p className="text-sm mb-3" style={{ color: 'var(--text-3)' }}>{mod.description}</p>
                      <div className="flex items-center gap-5 text-xs mb-3" style={{ color: 'var(--text-3)' }}>
                        <span>{mod.lessonIds.length} lessons</span>
                        <span>{modQs} questions</span>
                        <span>{mod.xpTotal} XP</span>
                        {mp.accuracy > 0 && <span style={{ color: '#4B84FF' }}>Accuracy: {mp.accuracy}%</span>}
                      </div>
                      <ProgressBar value={mp.lessonPct} color={mod.color} height="h-1.5" />
                      <p className="text-xs mt-1.5" style={{ color: 'var(--text-3)' }}>{mp.completedLessons}/{mod.lessonIds.length} lessons done</p>
                    </div>
                    <Link href={`/modules/${mod.id}`}
                      className="shrink-0 px-4 py-2 text-xs font-bold rounded-lg transition-all"
                      style={{ background: `${mod.color}18`, color: mod.color }}>
                      {mp.completedLessons === 0 ? 'Start' : mp.lessonPct === 100 ? 'Review' : 'Continue'}
                    </Link>
                  </div>
                </div>
                <div className="px-6 py-3 flex flex-wrap gap-2" style={{ borderTop: '1px solid var(--border-dim)' }}>
                  {mod.lessonIds.slice(0, 5).map((lid) => (
                    <Link key={lid} href={`/modules/${mod.id}/${lid}`}
                      className="text-xs px-2.5 py-1 rounded-full transition-colors"
                      style={{ background: 'var(--bg-raised)', color: 'var(--text-3)', border: '1px solid var(--border-dim)' }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-1)'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-3)'; }}>
                      {lid.split('-').slice(1).join(' ')}
                    </Link>
                  ))}
                  {mod.lessonIds.length > 5 && (
                    <Link href={`/modules/${mod.id}`} className="text-xs px-2.5 py-1 rounded-full"
                      style={{ background: 'var(--bg-raised)', color: 'var(--text-3)', border: '1px solid var(--border-dim)' }}>
                      +{mod.lessonIds.length - 5} more
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
