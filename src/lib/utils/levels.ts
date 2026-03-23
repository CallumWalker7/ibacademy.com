export interface LevelInfo {
  name: string;
  minXP: number;
  maxXP: number;
  color: string;
  bgColor: string;
  nextLevel?: string;
}

export const LEVELS: LevelInfo[] = [
  { name: 'Analyst', minXP: 0, maxXP: 500, color: '#6B7280', bgColor: '#1F2937', nextLevel: 'Associate' },
  { name: 'Associate', minXP: 501, maxXP: 1500, color: '#3B82F6', bgColor: '#1E3A5F', nextLevel: 'VP' },
  { name: 'VP', minXP: 1501, maxXP: 3000, color: '#8B5CF6', bgColor: '#2D1B69', nextLevel: 'MD' },
  { name: 'MD', minXP: 3001, maxXP: Infinity, color: '#F59E0B', bgColor: '#451A03', nextLevel: undefined },
];

export function getLevelInfo(xp: number): LevelInfo & { progress: number; xpToNext: number } {
  const level = LEVELS.find((l) => xp >= l.minXP && xp <= l.maxXP) || LEVELS[LEVELS.length - 1];
  const progress =
    level.maxXP === Infinity
      ? 100
      : Math.round(((xp - level.minXP) / (level.maxXP - level.minXP)) * 100);
  const xpToNext = level.maxXP === Infinity ? 0 : level.maxXP - xp;
  return { ...level, progress, xpToNext };
}

export function getTotalXPForCompletion(): number {
  // Approximate: 6 modules * (7 lessons * 50 XP + 35 questions * 30 XP) = ~8,820 XP
  return 8820;
}
