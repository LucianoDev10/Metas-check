'use client';

import { WeekKey, WEEKS, DAY_LABELS } from '@/lib/weeks';
import { WeekGoalData } from '@/hooks/useWeeklyGoals';

interface Props {
  weekKey: WeekKey;
  data: WeekGoalData;
  today: string;
  onToggleSoda: (date: string) => void;
  onAddGym: () => void;
  onRemoveGym: () => void;
}

const GYM_TARGET = 2;

export function WeeklyGoalsStrip({ weekKey, data, today, onToggleSoda, onAddGym, onRemoveGym }: Props) {
  const week = WEEKS[weekKey];
  const sodaCount = data.noSodaDays.length;
  const gymDone = data.gymSessions >= GYM_TARGET;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-3">
      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Metas da semana</p>

      {/* No soda */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base">🥤</span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-700 leading-tight">Sem refrigerante</p>
            <p className="text-xs text-gray-400">{sodaCount}/5 dias</p>
          </div>
        </div>
        <div className="flex gap-1.5 flex-shrink-0">
          {week.days.map((date, i) => {
            const isPast = date <= today;
            const isChecked = data.noSodaDays.includes(date);
            return (
              <button
                key={date}
                onClick={() => isPast && onToggleSoda(date)}
                disabled={!isPast}
                title={date}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all flex flex-col items-center justify-center gap-0
                  ${isChecked
                    ? 'bg-green-100 text-green-700 border border-green-300'
                    : isPast
                    ? 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 border border-transparent'
                    : 'bg-gray-50 text-gray-300 cursor-default border border-transparent'
                  }
                `}
              >
                <span className="leading-none text-[10px]">{DAY_LABELS[i]}</span>
                {isChecked && <span className="leading-none text-[8px]">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gym */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base">🏋️</span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-700 leading-tight">Atividade física</p>
            <p className={`text-xs font-medium ${gymDone ? 'text-green-600' : 'text-gray-400'}`}>
              {data.gymSessions}/{GYM_TARGET} sessões {gymDone ? '✓' : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={onRemoveGym}
            disabled={data.gymSessions === 0}
            className="w-7 h-7 rounded-lg bg-gray-100 text-gray-500 font-bold text-base flex items-center justify-center hover:bg-gray-200 disabled:opacity-30 transition-all"
          >
            −
          </button>
          <div className="flex gap-1">
            {[1, 2].map(n => (
              <div
                key={n}
                className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${
                  data.gymSessions >= n
                    ? 'bg-violet-500 border-violet-500'
                    : 'border-gray-300'
                }`}
              />
            ))}
          </div>
          <button
            onClick={onAddGym}
            className="w-7 h-7 rounded-lg bg-violet-100 text-violet-600 font-bold text-base flex items-center justify-center hover:bg-violet-200 transition-all"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
