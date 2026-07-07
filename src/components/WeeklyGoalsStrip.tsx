'use client';

import { useState } from 'react';
import { WeekKey, WEEKS, DAY_LABELS } from '@/lib/weeks';
import { WeekGoalData } from '@/hooks/useWeeklyGoals';

interface Props {
  weekKey: WeekKey;
  data: WeekGoalData;
  today: string;
  onToggleSoda: (date: string) => void;
  onAddGym: () => void;
  onRemoveGym: () => void;
  onAddPages: (pages: number) => void;
  onRemovePages: (pages: number) => void;
  onAddMeditation: () => void;
  onRemoveMeditation: () => void;
}

function CounterRow({
  emoji, label, value, target, onAdd, onRemove, extraDots,
}: {
  emoji: string; label: string; value: number; target: number;
  onAdd: () => void; onRemove: () => void; extraDots?: React.ReactNode;
}) {
  const done = value >= target;
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-base">{emoji}</span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-700 leading-tight">{label}</p>
          <p className={`text-xs font-medium ${done ? 'text-green-600' : 'text-gray-400'}`}>
            {value}/{target} {done ? '✓' : ''}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <button onClick={onRemove} disabled={value === 0}
          className="w-7 h-7 rounded-lg bg-gray-100 text-gray-500 font-bold text-base flex items-center justify-center hover:bg-gray-200 disabled:opacity-30 transition-all">
          −
        </button>
        {extraDots ?? (
          <div className="flex gap-1">
            {Array.from({ length: target }, (_, i) => (
              <div key={i} className={`w-3.5 h-3.5 rounded-full border-2 transition-all ${value > i ? 'bg-violet-500 border-violet-500' : 'border-gray-300'}`} />
            ))}
            {value > target && <span className="text-xs text-violet-600 font-bold">+{value - target}</span>}
          </div>
        )}
        <button onClick={onAdd}
          className="w-7 h-7 rounded-lg bg-violet-100 text-violet-600 font-bold text-base flex items-center justify-center hover:bg-violet-200 transition-all">
          +
        </button>
      </div>
    </div>
  );
}

export function WeeklyGoalsStrip({ weekKey, data, today, onToggleSoda, onAddGym, onRemoveGym, onAddPages, onRemovePages, onAddMeditation, onRemoveMeditation }: Props) {
  const week = WEEKS[weekKey];
  const [pageInput, setPageInput] = useState('');
  const [showPageInput, setShowPageInput] = useState(false);

  const BOOK_TARGET = 20;
  const MEDITATION_TARGET = 3;
  const bookDone = data.bookPages >= BOOK_TARGET;
  const sodaCount = data.noSodaDays.length;

  function submitPages() {
    const n = parseInt(pageInput, 10);
    if (!isNaN(n) && n > 0) onAddPages(n);
    setPageInput('');
    setShowPageInput(false);
  }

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
              <button key={date} onClick={() => isPast && onToggleSoda(date)} disabled={!isPast} title={date}
                className={`w-7 h-7 rounded-lg text-xs font-bold transition-all flex flex-col items-center justify-center
                  ${isChecked ? 'bg-green-100 text-green-700 border border-green-300' : isPast ? 'bg-gray-100 text-gray-500 hover:bg-red-50 hover:text-red-500 border border-transparent' : 'bg-gray-50 text-gray-300 cursor-default border border-transparent'}`}>
                <span className="leading-none text-[10px]">{DAY_LABELS[i]}</span>
                {isChecked && <span className="leading-none text-[8px]">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Gym */}
      <CounterRow emoji="🏋️" label="Atividade física" value={data.gymSessions} target={2} onAdd={onAddGym} onRemove={onRemoveGym} />

      {/* Book pages */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-base">📖</span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-700 leading-tight">Leitura</p>
            <p className={`text-xs font-medium ${bookDone ? 'text-green-600' : 'text-gray-400'}`}>
              {data.bookPages}/{BOOK_TARGET} páginas {bookDone ? '✓' : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <button onClick={() => onRemovePages(5)} disabled={data.bookPages === 0}
            className="w-7 h-7 rounded-lg bg-gray-100 text-gray-500 font-bold text-base flex items-center justify-center hover:bg-gray-200 disabled:opacity-30 transition-all">
            −
          </button>
          {showPageInput ? (
            <div className="flex items-center gap-1">
              <input
                autoFocus
                type="number"
                value={pageInput}
                onChange={e => setPageInput(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter') submitPages(); if (e.key === 'Escape') setShowPageInput(false); }}
                onBlur={submitPages}
                placeholder="pág"
                min="1"
                className="w-14 border border-violet-300 rounded-lg px-2 py-1 text-xs text-center focus:outline-none focus:ring-2 focus:ring-violet-400"
              />
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <div className="w-16 bg-gray-100 rounded-full h-1.5">
                <div className={`h-1.5 rounded-full transition-all ${bookDone ? 'bg-green-400' : 'bg-violet-400'}`}
                  style={{ width: `${Math.min(100, Math.round((data.bookPages / BOOK_TARGET) * 100))}%` }} />
              </div>
              <span className="text-xs text-gray-500 font-medium w-6 text-right">{data.bookPages}</span>
            </div>
          )}
          <button onClick={() => setShowPageInput(true)}
            className="w-7 h-7 rounded-lg bg-violet-100 text-violet-600 font-bold text-base flex items-center justify-center hover:bg-violet-200 transition-all">
            +
          </button>
        </div>
      </div>

      {/* Meditation */}
      <CounterRow emoji="🧘" label="Meditação" value={data.meditationSessions} target={MEDITATION_TARGET} onAdd={onAddMeditation} onRemove={onRemoveMeditation} />
    </div>
  );
}
