'use client';

import { TaskGoal } from '@/types';

interface Props {
  goal: TaskGoal;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskGoalCard({ goal, onToggle, onDelete }: Props) {
  const done = !!goal.completedDate;

  return (
    <div className={`bg-white rounded-2xl p-5 shadow-sm border transition-all ${
      done ? 'border-green-200 bg-green-50' : 'border-gray-100'
    }`}>
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(goal.id)}
          className={`w-7 h-7 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
            done
              ? 'border-green-500 bg-green-500 text-white'
              : 'border-gray-300 hover:border-violet-500'
          }`}
        >
          {done && (
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <p className={`font-medium truncate ${done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
            {goal.title}
          </p>
          {done && goal.completedDate && (
            <p className="text-xs text-green-600 mt-0.5">
              Concluído em {new Date(goal.completedDate + 'T12:00:00').toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' })}
            </p>
          )}
        </div>

        <button
          onClick={() => onDelete(goal.id)}
          className="text-gray-300 hover:text-red-400 transition-colors text-xl leading-none flex-shrink-0"
          title="Excluir"
        >
          ×
        </button>
      </div>
    </div>
  );
}
