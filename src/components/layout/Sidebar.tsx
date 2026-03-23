'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MODULES } from '@/lib/content/modules';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '⊞' },
  { href: '/modules', label: 'Curriculum', icon: '📚' },
  { href: '/practice', label: 'Practice', icon: '✏️' },
  { href: '/calculators', label: 'Calculators', icon: '🧮' },
  { href: '/cheatsheet', label: 'Cheat Sheet', icon: '📋' },
  { href: '/interview', label: 'Interview Sim', icon: '🎯', highlight: true },
  { href: '/ai-tutor', label: 'AI Tutor', icon: '🤖' },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 shrink-0 flex flex-col h-screen sticky top-0 overflow-y-auto"
      style={{ background: 'var(--bg-surface)', borderRight: '1px solid var(--border-dim)' }}>

      {/* Logo */}
      <div className="px-5 py-4" style={{ borderBottom: '1px solid var(--border-dim)' }}>
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-sm"
            style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)' }}>
            IB
          </div>
          <div>
            <div className="font-bold text-sm leading-tight" style={{ color: 'var(--text-1)' }}>IB Academy</div>
            <div className="text-[10px] leading-tight" style={{ color: 'var(--text-3)' }}>Investment Banking</div>
          </div>
        </Link>
      </div>

      {/* Main Nav */}
      <nav className="px-3 py-3 flex flex-col gap-0.5">
        {navItems.map((item) => {
          const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all"
              style={active
                ? { background: 'var(--accent-dim)', color: '#7EB3FF', borderLeft: '2px solid var(--accent)' }
                : ('highlight' in item && item.highlight && !active)
                ? { color: '#F5C518', background: 'rgba(245,197,24,0.07)', border: '1px solid rgba(245,197,24,0.2)' }
                : { color: 'var(--text-3)' }
              }
              onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.color = 'var(--text-2)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}}
              onMouseLeave={e => {
                if (!active) {
                  const highlight = 'highlight' in item && item.highlight;
                  (e.currentTarget as HTMLElement).style.color = highlight ? '#F5C518' : 'var(--text-3)';
                  (e.currentTarget as HTMLElement).style.background = highlight ? 'rgba(245,197,24,0.07)' : '';
                }
              }}
            >
              <span className="text-base w-5 text-center">{item.icon}</span>
              <span className="flex-1">{item.label}</span>
              {'highlight' in item && item.highlight && !active && (
                <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(245,197,24,0.2)', color: '#F5C518' }}>NEW</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Modules */}
      <div className="px-3 py-2 flex-1">
        <p className="px-3 text-[10px] font-bold uppercase tracking-widest mb-2" style={{ color: 'var(--text-3)' }}>
          Modules
        </p>
        <div className="flex flex-col gap-0.5">
          {MODULES.map((mod) => {
            const active = pathname.startsWith(`/modules/${mod.id}`);
            return (
              <Link key={mod.id} href={`/modules/${mod.id}`}
                className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all"
                style={active
                  ? { background: 'rgba(255,255,255,0.06)', color: 'var(--text-1)' }
                  : { color: 'var(--text-3)' }
                }
                onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.color = 'var(--text-2)'; (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.04)'; }}}
                onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.color = 'var(--text-3)'; (e.currentTarget as HTMLElement).style.background = ''; }}}
              >
                <span className="text-sm">{mod.icon}</span>
                <span className="truncate text-xs">{mod.title}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3" style={{ borderTop: '1px solid var(--border-dim)' }}>
        <Link href="/" className="text-xs transition-colors"
          style={{ color: 'var(--text-3)' }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-2)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--text-3)'; }}>
          ← Home
        </Link>
      </div>
    </aside>
  );
}
