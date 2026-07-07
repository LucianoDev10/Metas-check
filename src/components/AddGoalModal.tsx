'use client';

import { useState } from 'react';
import { GoalType } from '@/types';

interface Props {
  onAdd: (type: GoalType, data: {
    title: string;
    unit?: string;
    monthlyTarget?: number;
    dailyTarget?: number;
  }) => void;
  onClose: () => void;
}

export function AddGoalModal({ onAdd, onClose }: Props) {
  const [type, setType] = useState<GoalType>('numeric');
  const [title, setTitle] = useState('');
  const [unit, setUnit] = useState('');
  const [monthlyTarget, setMonthlyTarget] = useState('');
  const [dailyTarget, setDailyTarget] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    if (type === 'numeric') {
      if (!unit.trim() || !monthlyTarget) return;
      onAdd('numeric', {
        title: title.trim(),
        unit: unit.trim(),
        monthlyTarget: Number(monthlyTarget),
        dailyTarget: dailyTarget ? Number(dailyTarget) : undefined,
      });
    } else {
      onAdd('task', { title: title.trim() });
    }
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">
        <div className="p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-5">Nova meta</h2>

          <div className="flex gap-2 mb-5">
            <button
              type="button"
              onClick={() => setType('numeric')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                type === 'numeric'
                  ? 'bg-violet-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Numérica
            </button>
            <button
              type="button"
              onClick={() => setType('task')}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-all ${
                type === 'task'
                  ? 'bg-violet-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Tarefa única
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Título
              </label>
              <input
                autoFocus
                type="text"
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder={type === 'numeric' ? 'Ex: Leitura' : 'Ex: Organizar quarto'}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
            </div>

            {type === 'numeric' && (
              <>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Unidade
                    </label>
                    <input
                      type="text"
                      value={unit}
                      onChange={e => setUnit(e.target.value)}
                      placeholder="Ex: páginas, km"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Meta do mês
                    </label>
                    <input
                      type="number"
                      value={monthlyTarget}
                      onChange={e => setMonthlyTarget(e.target.value)}
                      placeholder="Ex: 300"
                      min="1"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Meta diária <span className="text-gray-400 font-normal">(opcional)</span>
                  </label>
                  <input
                    type="number"
                    value={dailyTarget}
                    onChange={e => setDailyTarget(e.target.value)}
                    placeholder="Ex: 10"
                    min="1"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                </div>
              </>
            )}

            <div className="flex gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white bg-violet-600 hover:bg-violet-700 transition-all"
              >
                Adicionar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
