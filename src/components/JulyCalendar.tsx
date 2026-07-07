'use client';

import { Goal, NumericGoal } from '@/types';

interface Props {
  goals: Goal[];
  today: string;
}

function getDayStatus(goals: Goal[], dateStr: string, today: string): 'future' | 'empty' | 'partial' | 'done' {
  if (dateStr > today) return 'future';

  const numericGoals = goals.filter(g => g.type === 'numeric') as NumericGoal[];
  if (numericGoals.length === 0) return 'empty';

  const withDailyTarget = numericGoals.filter(g => g.dailyTarget);
  if (withDailyTarget.length === 0) {
    const logged = numericGoals.filter(g => (g.progress[dateStr] ?? 0) > 0);
    if (logged.length === 0) return 'empty';
    if (logged.length === numericGoals.length) return 'done';
    return 'partial';
  }

  const met = withDailyTarget.filter(g => (g.progress[dateStr] ?? 0) >= (g.dailyTarget ?? 0));
  if (met.length === withDailyTarget.length) return 'done';
  const logged = withDailyTarget.filter(g => (g.progress[dateStr] ?? 0) > 0);
  if (logged.length === 0) return 'empty';
  return 'partial';
}

export function JulyCalendar({ goals, today }: Props) {
  const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const firstDay = new Date('2026-07-01').getDay();

  const days = Array.from({ length: 31 }, (_, i) => {
    const day = i + 1;
    const dateStr = `2026-07-${String(day).padStart(2, '0')}`;
    return { day, dateStr, status: getDayStatus(goals, dateStr, today) };
  });

  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <h2 className="font-semibold text-gray-700 mb-4 text-sm">Calendário de Julho</h2>

      <div className="grid grid-cols-7 gap-1 mb-1">
        {weekdays.map((d, i) => (
          <div key={i} className="text-center text-xs text-gray-400 font-medium py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {blanks.map(i => <div key={`b${i}`} />)}
        {days.map(({ day, dateStr, status }) => {
          const isToday = dateStr === today;
          return (
            <div
              key={day}
              className={`aspect-square flex items-center justify-center rounded-lg text-xs font-medium transition-all ${
                isToday
                  ? 'ring-2 ring-violet-500 ring-offset-1'
                  : ''
              } ${
                status === 'future'
                  ? 'text-gray-300'
                  : status === 'done'
                  ? 'bg-green-100 text-green-700'
                  : status === 'partial'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-gray-50 text-gray-500'
              }`}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-green-100 inline-block" /> Completo
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-amber-100 inline-block" /> Parcial
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-gray-50 border border-gray-200 inline-block" /> Sem registro
        </span>
      </div>
    </div>
  );
}
