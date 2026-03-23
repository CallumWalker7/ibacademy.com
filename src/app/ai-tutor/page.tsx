import AppShell from '@/components/layout/AppShell';
import AITutor from '@/components/ai/AITutor';

export default function AITutorPage() {
  return (
    <AppShell title="AI Tutor">
      <div className="max-w-4xl mx-auto h-full flex flex-col">
        <div className="mb-5">
          <h2 className="text-2xl font-bold text-white mb-1">AI Tutor</h2>
          <p className="text-zinc-400 text-sm">Ask any investment banking question — concepts, formulas, interview prep</p>
        </div>
        <div className="flex-1">
          <AITutor />
        </div>
      </div>
    </AppShell>
  );
}
