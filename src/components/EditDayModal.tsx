'use client';

import { useState } from 'react';
import { Block, ActivityType, activityColors } from '@/lib/schedule';

interface EditableBlock {
  id: string;
  startTime: string;
  endTime: string;
  activity: string;
  type: ActivityType;
}

function toEditable(b: Block): EditableBlock {
  const match = b.time.match(/(\d{2}:\d{2})\s*[–-]\s*(\d{2}:\d{2})/);
  return {
    id: b.id,
    startTime: match?.[1] ?? '09:00',
    endTime: match?.[2] ?? '10:00',
    activity: b.activity ?? '',
    type: b.type === 'off' ? 'work' : b.type,
  };
}

function toHour(t: string) {
  const [h, m] = t.split(':').map(Number);
  return h + m / 60;
}

function toBlock(e: EditableBlock): Block {
  return {
    id: e.id,
    time: `${e.startTime} – ${e.endTime}`,
    startHour: toHour(e.startTime),
    endHour: toHour(e.endTime),
    activity: e.activity.trim() || null,
    type: e.activity.trim() ? e.type : 'off',
  };
}

function newId() {
  return 'custom-' + Math.random().toString(36).slice(2, 7);
}

const TYPE_OPTIONS: ActivityType[] = ['work', 'study', 'sass', 'mentoring', 'linkedin', 'english', 'gym'];
const TYPE_LABELS: Record<ActivityType, string> = {
  work: 'Trabalho', study: 'AWS/Estudo', sass: 'Sass', mentoring: 'Mentoria',
  linkedin: 'LinkedIn', english: 'Inglês', gym: 'Academia', off: 'Off',
};

interface Props {
  date: string;
  blocks: Block[];
  hasOverride: boolean;
  onSave: (blocks: Block[]) => void;
  onReset: () => void;
  onClose: () => void;
}

export function EditDayModal({ date, blocks, hasOverride, onSave, onReset, onClose }: Props) {
  const [rows, setRows] = useState<EditableBlock[]>(blocks.filter(b => b.type !== 'off').map(toEditable));

  const dateLabel = new Date(date + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' });

  function update(id: string, field: keyof EditableBlock, value: string) {
    setRows(prev => prev.map(r => r.id === id ? { ...r, [field]: value } : r));
  }

  function remove(id: string) {
    setRows(prev => prev.filter(r => r.id !== id));
  }

  function addRow() {
    const last = rows[rows.length - 1];
    setRows(prev => [...prev, {
      id: newId(),
      startTime: last?.endTime ?? '19:00',
      endTime: last ? addHour(last.endTime) : '20:00',
      activity: '',
      type: 'work',
    }]);
  }

  function handleSave() {
    const sorted = [...rows].sort((a, b) => toHour(a.startTime) - toHour(b.startTime));
    onSave(sorted.map(toBlock));
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end justify-center z-50" onClick={onClose}>
      <div className="bg-white w-full max-w-lg rounded-t-3xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-gray-100 flex-shrink-0">
          <div>
            <h2 className="font-bold text-gray-800">Editar dia</h2>
            <p className="text-xs text-gray-400 capitalize">{dateLabel}</p>
          </div>
          <div className="flex items-center gap-2">
            {hasOverride && (
              <button
                onClick={onReset}
                className="text-xs text-red-400 hover:text-red-600 font-medium"
              >
                Resetar
              </button>
            )}
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none w-8 h-8 flex items-center justify-center">×</button>
          </div>
        </div>

        {/* Block list */}
        <div className="overflow-y-auto flex-1 px-4 py-3 space-y-2">
          {rows.map(row => {
            const colors = activityColors[row.type];
            return (
              <div key={row.id} className={`rounded-2xl p-3 ${colors.bg}`}>
                {/* Time row */}
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="time"
                    value={row.startTime}
                    onChange={e => update(row.id, 'startTime', e.target.value)}
                    className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-violet-300 w-24"
                  />
                  <span className="text-gray-400 text-xs">–</span>
                  <input
                    type="time"
                    value={row.endTime}
                    onChange={e => update(row.id, 'endTime', e.target.value)}
                    className="text-xs border border-gray-200 rounded-lg px-2 py-1 bg-white focus:outline-none focus:ring-2 focus:ring-violet-300 w-24"
                  />
                  <button onClick={() => remove(row.id)} className="ml-auto text-gray-300 hover:text-red-400 transition-colors text-xl leading-none">×</button>
                </div>

                {/* Activity name */}
                <input
                  type="text"
                  value={row.activity}
                  onChange={e => update(row.id, 'activity', e.target.value)}
                  placeholder="Nome da atividade"
                  className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-violet-300 mb-2"
                />

                {/* Type pills */}
                <div className="flex flex-wrap gap-1">
                  {TYPE_OPTIONS.map(t => {
                    const c = activityColors[t];
                    return (
                      <button
                        key={t}
                        onClick={() => update(row.id, 'type', t)}
                        className={`text-xs px-2 py-0.5 rounded-full font-medium border transition-all ${
                          row.type === t
                            ? `${c.bg} ${c.text} border-current ring-1 ring-current`
                            : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {TYPE_LABELS[t]}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {/* Add block */}
          <button
            onClick={addRow}
            className="w-full py-3 rounded-2xl border-2 border-dashed border-gray-200 text-gray-400 text-sm hover:border-violet-300 hover:text-violet-500 transition-all flex items-center justify-center gap-2"
          >
            <span className="text-lg leading-none">+</span> Adicionar horário
          </button>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-4 py-4 border-t border-gray-100 flex-shrink-0">
          <button onClick={onClose} className="flex-1 py-3 rounded-2xl bg-gray-100 text-gray-600 text-sm font-semibold hover:bg-gray-200 transition-all">
            Cancelar
          </button>
          <button onClick={handleSave} className="flex-1 py-3 rounded-2xl bg-violet-600 text-white text-sm font-semibold hover:bg-violet-700 transition-all">
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
}

function addHour(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const next = h + 1;
  return next >= 24 ? '23:59' : `${String(next).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}
