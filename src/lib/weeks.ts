export type WeekKey = 'w1' | 'w2' | 'w3' | 'w4';

export interface WeekDef {
  key: WeekKey;
  label: string;
  range: string;
  days: string[];
}

export const WEEKS: Record<WeekKey, WeekDef> = {
  w1: { key: 'w1', label: 'Semana 1', range: '6 – 10 jul',  days: ['2026-07-06','2026-07-07','2026-07-08','2026-07-09','2026-07-10'] },
  w2: { key: 'w2', label: 'Semana 2', range: '13 – 17 jul', days: ['2026-07-13','2026-07-14','2026-07-15','2026-07-16','2026-07-17'] },
  w3: { key: 'w3', label: 'Semana 3', range: '20 – 24 jul', days: ['2026-07-20','2026-07-21','2026-07-22','2026-07-23','2026-07-24'] },
  w4: { key: 'w4', label: 'Semana 4', range: '27 – 31 jul', days: ['2026-07-27','2026-07-28','2026-07-29','2026-07-30','2026-07-31'] },
};

export const WEEK_KEYS: WeekKey[] = ['w1', 'w2', 'w3', 'w4'];

export function getWeekForDate(dateStr: string): WeekKey | null {
  for (const [key, week] of Object.entries(WEEKS)) {
    if (week.days.includes(dateStr)) return key as WeekKey;
  }
  return null;
}

// 'S','T','Q','Q','S' = Seg, Ter, Qua, Qui, Sex
export const DAY_LABELS = ['S', 'T', 'Q', 'Q', 'S'];
