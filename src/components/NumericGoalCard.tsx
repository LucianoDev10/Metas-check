'use client';

import { useState } from 'react';
import { NumericGoal } from '@/types';

interface Props {
  goal: NumericGoal;
  today: string;
  onLog: (id: string, date: string, value: number) => void;
  onDelete: (id: string) => void;
}

export function NumericGoalCard({ goal, today, onLog, onDelete }: Props) {
  const total = Object.values(goal.progress).reduce((s, v) => s + v, 0);
  const percentage = Math.min(100, Math.round((total / goal.monthlyTarget) * 100));
  const todayValue = goal.progress[today] ?? 0;
  const [input, setInput] = useState(String(todayValue || ''));
  const [editing, setEditing] = useState(false);

  function handleSave() {
    const val = Number(input);
    if (!isNaN(val) && val >= 0) {
      onLog(goal.id, today, val);
    }
    setEditing(false);
  }

  const daysInJuly = 31;
  const daysPassed = parseInt(today.split('-')[2], 10);
  const expectedProgress = Math.round((daysPassed / daysInJuly) * goal.monthlyTarget);
  const ahead = total - expectedProgress;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-800">{goal.title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">
            {total.toLocaleString('pt-BR')} / {goal.monthlyTarget.toLocaleString('pt-BR')} {goal.unit}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${
            percentage >= 100
              ? 'bg-green-100 text-green-700'
              : ahead >= 0
              ? 'bg-blue-100 text-blue-700'
              : 'bg-amber-100 text-amber-700'
          }`}>
            {percentage}%
          </span>
          <button
            onClick={() => onDelete(goal.id)}
            className="text-gray-300 hover:text-red-400 transition-colors text-lg leading-none"
            title="Excluir"
          >
            ×
          </button>
        </div>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-2 mb-3">
        <div
          className={`h-2 rounded-full transition-all duration-500 ${
            percentage >= 100 ? 'bg-green-500' : 'bg-violet-500'
          }`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-gray-400">
          {ahead > 0 && `+${ahead.toLocaleString('pt-BR')} à frente`}
          {ahead < 0 && `${Math.abs(ahead).toLocaleString('pt-BR')} atrás`}
          {ahead === 0 && 'No ritmo certo'}
          {goal.dailyTarget && ` · Meta/dia: ${goal.dailyTarget} ${goal.unit}`}
        </div>

        {editing ? (
          <div className="flex items-center gap-2">
            <input
              autoFocus
              type="number"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              className="w-20 border border-violet-300 rounded-lg px-2 py-1 text-sm text-right focus:outline-none focus:ring-2 focus:ring-violet-400"
              min="0"
            />
            <span className="text-xs text-gray-500">{goal.unit}</span>
            <button
              onClick={handleSave}
              className="text-xs bg-violet-600 text-white px-3 py-1 rounded-lg hover:bg-violet-700"
            >
              Salvar
            </button>
          </div>
        ) : (
          <button
            onClick={() => { setInput(String(todayValue || '')); setEditing(true); }}
            className="text-xs text-violet-600 hover:text-violet-800 font-medium"
          >
            {todayValue > 0 ? `Hoje: ${todayValue} ${goal.unit} ✓` : '+ Registrar hoje'}
          </button>
        )}
      </div>
    </div>
  );
}
