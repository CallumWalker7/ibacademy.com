'use client';

import Link from 'next/link';
import { MODULES } from '@/lib/content/modules';

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-base)', color: 'var(--text-1)' }}>

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-4 mx-auto max-w-7xl">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-black text-sm"
            style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)' }}>IB</div>
          <span className="font-bold text-base">IB Academy</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/modules" className="text-sm transition-colors" style={{ color: 'var(--text-2)' }}>Curriculum</Link>
          <Link href="/practice" className="text-sm transition-colors" style={{ color: 'var(--text-2)' }}>Practice</Link>
          <Link href="/dashboard" className="px-4 py-2 rounded-lg text-sm font-semibold text-white transition-all"
            style={{ background: 'var(--accent)' }}>
            Start Learning →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-28 px-6 text-center">
        {/* Background glow blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full opacity-20"
            style={{ background: 'radial-gradient(ellipse, #2563EB 0%, transparent 70%)', filter: 'blur(60px)' }} />
          <div className="absolute top-32 left-1/4 w-64 h-64 rounded-full opacity-10"
            style={{ background: 'radial-gradient(ellipse, #22D3EE 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div className="absolute top-40 right-1/4 w-48 h-48 rounded-full opacity-10"
            style={{ background: 'radial-gradient(ellipse, #4B84FF 0%, transparent 70%)', filter: 'blur(40px)' }} />
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8"
            style={{ background: 'rgba(75,132,255,0.1)', border: '1px solid rgba(75,132,255,0.25)', color: '#7EB3FF' }}>
            <span>🏦</span> Wall Street Prep · Free · Interactive
          </div>

          <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 leading-[1.1]">
            Master{' '}
            <span style={{ background: 'linear-gradient(135deg, #7EB3FF, #4B84FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Investment Banking
            </span>
            <br />From Zero to Job-Ready
          </h1>

          <p className="text-lg mb-10 max-w-2xl mx-auto leading-relaxed" style={{ color: 'var(--text-2)' }}>
            Structured curriculum, 70+ practice questions, interactive financial models, and an AI tutor.
            Everything you need to ace IB interviews and land your first deal.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link href="/dashboard"
              className="px-8 py-3.5 rounded-xl text-base font-bold text-white transition-all"
              style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)', boxShadow: '0 4px 24px rgba(75,132,255,0.35)' }}>
              Start for Free →
            </Link>
            <Link href="/modules"
              className="px-8 py-3.5 rounded-xl text-base font-semibold transition-all"
              style={{ background: 'var(--bg-raised)', border: '1px solid var(--border)', color: 'var(--text-2)' }}>
              View Curriculum
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '6', label: 'Core Modules', icon: '📚', color: '#4B84FF' },
            { value: '42', label: 'In-Depth Lessons', icon: '📖', color: '#22D3EE' },
            { value: '71+', label: 'Practice Questions', icon: '✏️', color: '#10B981' },
            { value: '3', label: 'Live Calculators', icon: '🧮', color: '#A78BFA' },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl p-5 text-center"
              style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs" style={{ color: 'var(--text-3)' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold mb-2">Complete Curriculum</h2>
          <p className="text-sm" style={{ color: 'var(--text-3)' }}>From accounting basics to advanced LBO modeling</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULES.map((mod, i) => (
            <Link key={mod.id} href={`/modules/${mod.id}`}
              className="rounded-2xl p-5 transition-all group block"
              style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.border = `1px solid ${mod.color}40`;
                (e.currentTarget as HTMLElement).style.background = `${mod.color}08`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.border = '1px solid var(--border-dim)';
                (e.currentTarget as HTMLElement).style.background = 'var(--bg-surface)';
              }}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: `${mod.color}18` }}>
                  {mod.icon}
                </div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full"
                  style={{ background: `${mod.color}15`, color: mod.color }}>
                  {mod.level}
                </span>
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--text-3)' }}>
                Module {i + 1}
              </div>
              <h3 className="font-bold mb-1.5 transition-colors" style={{ color: 'var(--text-1)' }}>{mod.title}</h3>
              <p className="text-xs leading-5" style={{ color: 'var(--text-3)' }}>{mod.description}</p>
              <div className="mt-3 text-xs" style={{ color: 'var(--text-3)' }}>
                {mod.lessonIds.length} lessons · {mod.xpTotal} XP
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6" style={{ borderTop: '1px solid var(--border-dim)', background: 'var(--bg-surface)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-2">Everything You Need to Succeed</h2>
            <p className="text-sm" style={{ color: 'var(--text-3)' }}>Built for aspiring investment bankers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: '🎓', title: 'Structured Learning', desc: 'Step-by-step modules from accounting fundamentals to advanced LBO modeling.', color: '#4B84FF' },
              { icon: '⚡', title: 'Technical Questions', desc: '71+ MCQs and technical IB interview questions with instant feedback.', color: '#22D3EE' },
              { icon: '🧮', title: 'Live Calculators', desc: 'Interactive DCF, LBO, and Comps calculators — change inputs, see results instantly.', color: '#10B981' },
              { icon: '🤖', title: 'AI Tutor', desc: 'Ask any finance question and get clear explanations — available 24/7.', color: '#A78BFA' },
              { icon: '📈', title: 'Progress Tracking', desc: 'Track XP, lessons, accuracy, and weak areas. Level up from Analyst to MD.', color: '#F59E0B' },
              { icon: '🏆', title: 'Gamification', desc: 'Earn XP, maintain streaks, level up: Analyst → Associate → VP → MD.', color: '#F43F5E' },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl p-5"
                style={{ background: 'var(--bg-base)', border: '1px solid var(--border-dim)' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3"
                  style={{ background: `${f.color}15` }}>{f.icon}</div>
                <h3 className="font-bold text-sm mb-2" style={{ color: 'var(--text-1)' }}>{f.title}</h3>
                <p className="text-xs leading-5" style={{ color: 'var(--text-3)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(37,99,235,0.12) 0%, transparent 70%)' }} />
        <div className="relative max-w-xl mx-auto">
          <h2 className="text-3xl font-black mb-4">Ready to Break Into Banking?</h2>
          <p className="mb-8 text-sm" style={{ color: 'var(--text-2)' }}>
            No signup required. Start learning immediately.
          </p>
          <Link href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #4B84FF, #2563EB)', boxShadow: '0 4px 24px rgba(75,132,255,0.3)' }}>
            Launch IB Academy →
          </Link>
        </div>
      </section>

      <footer className="py-6 text-center" style={{ borderTop: '1px solid var(--border-dim)' }}>
        <p className="text-xs" style={{ color: 'var(--text-3)' }}>IB Academy · Free Investment Banking Learning Platform · Educational Use Only</p>
      </footer>
    </div>
  );
}
