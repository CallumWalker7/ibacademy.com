import { use } from 'react';
import { notFound } from 'next/navigation';
import AppShell from '@/components/layout/AppShell';
import LessonViewer from '@/components/lessons/LessonViewer';
import { getModule } from '@/lib/content/modules';
import { getLesson } from '@/lib/content/lessons';

export default function LessonPage({ params }: { params: Promise<{ moduleId: string; lessonId: string }> }) {
  const { moduleId, lessonId } = use(params);
  const mod = getModule(moduleId);
  const lesson = getLesson(lessonId);
  if (!mod || !lesson) notFound();

  const idx = mod.lessonIds.indexOf(lessonId);
  const prevId = idx > 0 ? mod.lessonIds[idx - 1] : undefined;
  const nextId = idx < mod.lessonIds.length - 1 ? mod.lessonIds[idx + 1] : undefined;

  return (
    <AppShell title={lesson.title}>
      <LessonViewer lesson={lesson} module={mod} prevLessonId={prevId} nextLessonId={nextId} />
    </AppShell>
  );
}
