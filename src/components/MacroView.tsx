'use client';

import { WEEKS, WEEK_KEYS, WeekKey, DAY_LABELS } from '@/lib/weeks';
import { WeekGoalData } from '@/hooks/useWeeklyGoals';
import { getScheduleForDate } from '@/lib/schedule';

interface Props {
  today: string;
  plannerStore: Record<string, string[]>;
  weeklyGoals: {
    get: (w: WeekKey) => WeekGoalData;
    toggleNoSodaDay: (w: WeekKey, d: string) => void;
    addGymSession: (w: WeekKey) => void;
    removeGymSession: (w: WeekKey) => void;
    addBookPages: (w: WeekKey, p: number) => void;
    removeBookPages: (w: WeekKey, p: number) => void;
    addMeditation: (w: WeekKey) => void;
    removeMeditation: (w: WeekKey) => void;
  };
  onSelectDay: (date: string) => void;
}

function getDayCompletion(dateStr: string, store: Record<string, string[]>): { done: number; total: number } | null {
  const blocks = getScheduleForDate(dateStr);
  if (!blocks) return null;
  const active = blocks.filter(b => b.type !== 'off');
  return { done: (store[dateStr] ?? []).length, total: active.length };
}

function MacroCounterRow({ emoji, label, value, target, done, onAdd, onRemove }: {
  emoji: string; label: string; value: number; target: number; done: boolean;
  onAdd: () => void; onRemove: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <span>{emoji}</span>
        <div>
          <p className="text-xs font-medium text-gray-700">{label}</p>
          <p className={`text-xs ${done ? 'text-green-600 font-medium' : 'text-gray-400'}`}>
            {value}/{target} {done ? '✓' : ''}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button onClick={onRemove} disabled={value === 0}
          className="w-6 h-6 rounded-md bg-gray-100 text-gray-500 font-bold text-sm flex items-center justify-center hover:bg-gray-200 disabled:opacity-30 transition-all">−</button>
        <div className="flex gap-1">
          {Array.from({ length: target }, (_, i) => (
            <div key={i} className={`w-3 h-3 rounded-full border-2 transition-all ${value > i ? 'bg-violet-500 border-violet-500' : 'border-gray-300'}`} />
          ))}
          {value > target && <span className="text-xs text-violet-600 font-bold">+{value - target}</span>}
        </div>
        <button onClick={onAdd}
          className="w-6 h-6 rounded-md bg-violet-100 text-violet-600 font-bold text-sm flex items-center justify-center hover:bg-violet-200 transition-all">+</button>
      </div>
    </div>
  );
}

function DayDot({ date, today, store, onClick }: { date: string; today: string; store: Record<string, string[]>; onClick: () => void }) {
  const isFuture = date > today;
  const comp = getDayCompletion(date, store);

  let bg = 'bg-gray-100 text-gray-300'; // future
  let title = '';

  if (!isFuture && comp) {
    const pct = comp.total > 0 ? comp.done / comp.total : 0;
    if (pct >= 0.8) { bg = 'bg-green-100 text-green-700'; title = `${comp.done}/${comp.total}`; }
    else if (pct > 0) { bg = 'bg-amber-100 text-amber-700'; title = `${comp.done}/${comp.total}`; }
    else { bg = 'bg-gray-100 text-gray-400'; title = '0'; }
  }

  const isToday = date === today;

  return (
    <button
      onClick={onClick}
      title={date + (title ? ` (${title})` : '')}
      className={`w-9 h-9 rounded-xl text-xs font-semibold flex items-center justify-center transition-all hover:scale-105 active:scale-95 ${bg} ${isToday ? 'ring-2 ring-violet-400 ring-offset-1' : ''}`}
    >
      {parseInt(date.split('-')[2], 10)}
    </button>
  );
}

export function MacroView({ today, plannerStore, weeklyGoals, onSelectDay }: Props) {
  // Compute overall monthly stats
  const allWorkDays = WEEK_KEYS.flatMap(k => WEEKS[k].days);
  const pastDays = allWorkDays.filter(d => d <= today);

  let totalDone = 0;
  let totalBlocks = 0;
  let daysWithData = 0;

  for (const d of pastDays) {
    const comp = getDayCompletion(d, plannerStore);
    if (comp && comp.total > 0) {
      totalDone += comp.done;
      totalBlocks += comp.total;
      if (comp.done > 0) daysWithData++;
    }
  }

  const overallPct = totalBlocks > 0 ? Math.round((totalDone / totalBlocks) * 100) : 0;

  return (
    <div className="space-y-4 pb-10">
      {/* Monthly header card */}
      <div className="bg-violet-600 rounded-2xl p-5 text-white">
        <p className="text-violet-300 text-xs font-semibold uppercase tracking-widest mb-1">Progresso total · Julho 2026</p>
        <div className="flex items-end gap-3 mb-3">
          <span className="text-5xl font-bold">{overallPct}%</span>
          <span className="text-violet-300 text-sm mb-1">{totalDone}/{totalBlocks} blocos concluídos</span>
        </div>
        <div className="w-full bg-violet-500/50 rounded-full h-2">
          <div
            className="h-2 rounded-full bg-white transition-all duration-700"
            style={{ width: `${overallPct}%` }}
          />
        </div>
        <p className="text-violet-300 text-xs mt-2">{pastDays.length} dias trabalhados registrados até hoje</p>
      </div>

      {/* Weekly cards */}
      {WEEK_KEYS.map(wk => {
        const week = WEEKS[wk];
        const wData = weeklyGoals.get(wk);
        const isCurrentWeek = week.days.some(d => d <= today) && week.days.some(d => d >= today);
        const isPastWeek = week.days[week.days.length - 1] < today;
        const isFutureWeek = week.days[0] > today;

        const weekDone = week.days.reduce((sum, d) => sum + (getDayCompletion(d, plannerStore)?.done ?? 0), 0);
        const weekTotal = week.days.reduce((sum, d) => sum + (getDayCompletion(d, plannerStore)?.total ?? 0), 0);
        const weekPct = weekTotal > 0 ? Math.round((weekDone / weekTotal) * 100) : 0;

        const gymDone = wData.gymSessions >= 2;
        const bookDone = wData.bookPages >= 20;
        const meditationDone = wData.meditationSessions >= 3;
        const sodaPct = Math.round((wData.noSodaDays.length / 5) * 100);

        return (
          <div
            key={wk}
            className={`bg-white rounded-2xl border p-4 space-y-4 ${
              isCurrentWeek ? 'border-violet-200 shadow-sm shadow-violet-100' : 'border-gray-100'
            } ${isFutureWeek ? 'opacity-50' : ''}`}
          >
            {/* Week header */}
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-gray-800">{week.label}</p>
                  {isCurrentWeek && (
                    <span className="text-xs bg-violet-100 text-violet-600 px-2 py-0.5 rounded-full font-medium">atual</span>
                  )}
                  {isPastWeek && (
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${weekPct >= 80 ? 'bg-green-100 text-green-600' : weekPct > 0 ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-400'}`}>
                      {weekPct}%
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-400">{week.range}</p>
              </div>
              {!isFutureWeek && weekTotal > 0 && (
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-700">{weekDone}<span className="text-gray-400 font-normal">/{weekTotal}</span></p>
                  <p className="text-xs text-gray-400">blocos</p>
                </div>
              )}
            </div>

            {/* Day dots */}
            <div className="flex gap-1.5 items-center">
              <div className="flex gap-1.5">
                {week.days.map((date, i) => (
                  <div key={date} className="flex flex-col items-center gap-1">
                    <span className="text-[10px] text-gray-400 font-medium">{DAY_LABELS[i]}</span>
                    <DayDot date={date} today={today} store={plannerStore} onClick={() => onSelectDay(date)} />
                  </div>
                ))}
              </div>
              {!isFutureWeek && weekTotal > 0 && (
                <div className="flex-1 ml-2">
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div
                      className={`h-1.5 rounded-full transition-all ${weekPct >= 80 ? 'bg-green-400' : 'bg-violet-400'}`}
                      style={{ width: `${weekPct}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Weekly goals */}
            {!isFutureWeek && (
              <div className="border-t border-gray-50 pt-3 space-y-2.5">
                {/* Soda */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span>🥤</span>
                    <div>
                      <p className="text-xs font-medium text-gray-700">Sem refrigerante</p>
                      <p className={`text-xs ${sodaPct === 100 ? 'text-green-600 font-medium' : 'text-gray-400'}`}>
                        {wData.noSodaDays.length}/5 dias {sodaPct === 100 ? '✓' : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {week.days.map((date, i) => {
                      const isPast = date <= today;
                      const checked = wData.noSodaDays.includes(date);
                      return (
                        <button
                          key={date}
                          onClick={() => isPast && weeklyGoals.toggleNoSodaDay(wk, date)}
                          disabled={!isPast}
                          className={`w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center transition-all ${
                            checked ? 'bg-green-100 text-green-700' : isPast ? 'bg-gray-100 text-gray-400 hover:bg-red-50' : 'bg-gray-50 text-gray-200 cursor-default'
                          }`}
                          title={DAY_LABELS[i]}
                        >
                          {checked ? '✓' : DAY_LABELS[i]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Gym */}
                <MacroCounterRow
                  emoji="🏋️" label="Atividade física" value={wData.gymSessions} target={2} done={gymDone}
                  onAdd={() => weeklyGoals.addGymSession(wk)} onRemove={() => weeklyGoals.removeGymSession(wk)}
                />

                {/* Book pages */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span>📖</span>
                    <div>
                      <p className="text-xs font-medium text-gray-700">Leitura</p>
                      <p className={`text-xs ${bookDone ? 'text-green-600 font-medium' : 'text-gray-400'}`}>
                        {wData.bookPages}/20 páginas {bookDone ? '✓' : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => weeklyGoals.removeBookPages(wk, 5)} disabled={wData.bookPages === 0}
                      className="w-6 h-6 rounded-md bg-gray-100 text-gray-500 font-bold text-sm flex items-center justify-center hover:bg-gray-200 disabled:opacity-30 transition-all">−</button>
                    <div className="w-16 bg-gray-100 rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full transition-all ${bookDone ? 'bg-green-400' : 'bg-violet-400'}`}
                        style={{ width: `${Math.min(100, Math.round((wData.bookPages / 20) * 100))}%` }} />
                    </div>
                    <button onClick={() => weeklyGoals.addBookPages(wk, 5)}
                      className="w-6 h-6 rounded-md bg-violet-100 text-violet-600 font-bold text-sm flex items-center justify-center hover:bg-violet-200 transition-all">+</button>
                  </div>
                </div>

                {/* Meditation */}
                <MacroCounterRow
                  emoji="🧘" label="Meditação" value={wData.meditationSessions} target={3} done={meditationDone}
                  onAdd={() => weeklyGoals.addMeditation(wk)} onRemove={() => weeklyGoals.removeMeditation(wk)}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
