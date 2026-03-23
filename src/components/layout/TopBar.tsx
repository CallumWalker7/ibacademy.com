'use client';

import { useProgress } from '@/lib/hooks/useProgress';
import { getLevelInfo } from '@/lib/utils/levels';

interface TopBarProps { title: string; }

export default function TopBar({ title }: TopBarProps) {
  const { progress } = useProgress();
  const level = getLevelInfo(progress.xp);

  return (
    <header className="h-13 flex items-center justify-between px-6 sticky top-0 z-10"
      style={{
        background: 'rgba(7,12,24,0.85)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-dim)',
        height: '52px',
      }}>
      <h1 className="text-sm font-semibold" style={{ color: 'var(--text-1)' }}>{title}</h1>
      <div className="flex items-center gap-4">
        {/* Streak */}
        <div className="flex items-center gap-1.5">
          <span className="text-sm">🔥</span>
          <span className="text-sm font-bold" style={{ color: '#FB923C' }}>{progress.streak}</span>
          <span className="text-xs" style={{ color: 'var(--text-3)' }}>streak</span>
        </div>
        {/* Level + XP */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)' }}>
          <span style={{ color: level.color }}>{level.name}</span>
          <span style={{ color: 'var(--border)' }}>·</span>
          <span style={{ color: 'var(--gold)' }}>{progress.xp.toLocaleString()} XP</span>
        </div>
      </div>
    </header>
  );
}
