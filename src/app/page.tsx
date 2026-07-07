'use client';

import { useState, useEffect } from 'react';
import { usePlanner } from '@/hooks/usePlanner';
import { useWeeklyGoals } from '@/hooks/useWeeklyGoals';
import { useDayOverrides } from '@/hooks/useDayOverrides';
import { getScheduleForDate, getWeekLabel, activityColors, Block } from '@/lib/schedule';
import { getWeekForDate } from '@/lib/weeks';
import { WeeklyGoalsStrip } from '@/components/WeeklyGoalsStrip';
import { MacroView } from '@/components/MacroView';
import { EditDayModal } from '@/components/EditDayModal';

type View = 'day' | 'month';

const JULY_DAYS = Array.from({ length: 31 }, (_, i) => `2026-07-${String(i + 1).padStart(2, '0')}`);

function formatDate(dateStr: string) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
}

function isWeekend(dateStr: string) {
  const dow = new Date(dateStr + 'T12:00:00').getDay();
  return dow === 0 || dow === 6;
}

function getCurrentHour() {
  return new Date().getHours() + new Date().getMinutes() / 60;
}

function isActiveBlock(block: Block, now: number, isToday: boolean) {
  return isToday && now >= block.startHour && now < block.endHour;
}

function readAllPlannerData(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem('planner-checks');
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

export default function Home() {
  const today = new Date().toISOString().split('T')[0];
  const [view, setView] = useState<View>('day');
  const [selectedDate, setSelectedDate] = useState(today);
  const [now, setNow] = useState(getCurrentHour());
  const [allChecks, setAllChecks] = useState<Record<string, string[]>>({});
  const [editing, setEditing] = useState(false);

  const { toggle, isChecked, loaded } = usePlanner(selectedDate);
  const weeklyGoals = useWeeklyGoals();
  const overrides = useDayOverrides();

  useEffect(() => {
    const interval = setInterval(() => setNow(getCurrentHour()), 60_000);
    return () => clearInterval(interval);
  }, []);

  // Keep macro view in sync with daily checks
  useEffect(() => {
    if (loaded) setAllChecks(readAllPlannerData());
  }, [loaded, selectedDate]);

  const defaultBlocks = getScheduleForDate(selectedDate);
  const blocks = overrides.getOverride(selectedDate) ?? defaultBlocks;
  const isToday = selectedDate === today;
  const weekend = isWeekend(selectedDate);
  const weekKey = getWeekForDate(selectedDate);

  const activeBlocks = blocks?.filter(b => b.type !== 'off') ?? [];
  const doneCount = activeBlocks.filter(b => isChecked(b.id)).length;
  const totalCount = activeBlocks.length;
  const progressPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  function handleSelectDayFromMacro(date: string) {
    setSelectedDate(date);
    setView('day');
  }

  if (!loaded || !weeklyGoals.loaded || !overrides.loaded) return null;

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Sticky header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-10">
        <div className="max-w-lg mx-auto px-4 pt-4 pb-0">
          {/* Tab switcher */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-violet-500 uppercase tracking-widest">Julho 2026</span>
            <div className="flex bg-gray-100 rounded-xl p-0.5 gap-0.5">
              <button
                onClick={() => setView('day')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${view === 'day' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
              >
                Hoje
              </button>
              <button
                onClick={() => setView('month')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${view === 'month' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-500'}`}
              >
                Mês
              </button>
            </div>
          </div>

          {/* Day view header */}
          {view === 'day' && (
            <>
              <div className="flex items-center gap-3 mb-3">
                <button
                  onClick={() => { const i = JULY_DAYS.indexOf(selectedDate); if (i > 0) setSelectedDate(JULY_DAYS[i - 1]); }}
                  disabled={JULY_DAYS.indexOf(selectedDate) === 0}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 disabled:opacity-30 transition-all"
                >‹</button>
                <div className="flex-1 text-center">
                  <p className="font-semibold text-gray-800 capitalize text-sm">{formatDate(selectedDate)}</p>
                  <div className="flex items-center justify-center gap-1.5">
                    {!weekend && blocks && <p className="text-xs text-gray-400">{getWeekLabel(selectedDate)}</p>}
                    {overrides.hasOverride(selectedDate) && (
                      <span className="text-[10px] bg-amber-100 text-amber-600 px-1.5 py-0.5 rounded-full font-medium">editado</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => { const i = JULY_DAYS.indexOf(selectedDate); if (i < JULY_DAYS.length - 1) setSelectedDate(JULY_DAYS[i + 1]); }}
                  disabled={JULY_DAYS.indexOf(selectedDate) === JULY_DAYS.length - 1}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-gray-400 hover:bg-gray-100 disabled:opacity-30 transition-all"
                >›</button>
              </div>

              {!weekend && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-gray-400 mb-1">
                    <span>{totalCount > 0 ? `${doneCount}/${totalCount} blocos` : 'Sem atividades'}</span>
                    <div className="flex items-center gap-3">
                      {totalCount > 0 && <span>{progressPct}%</span>}
                      <button
                        onClick={() => setEditing(true)}
                        className="flex items-center gap-1 text-violet-500 hover:text-violet-700 font-medium transition-colors"
                        title="Editar dia"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536M9 13l6.586-6.586a2 2 0 012.828 2.828L11.828 15.828A4 4 0 019 17H7v-2a4 4 0 012.172-3.586L9 13z" />
                        </svg>
                        Editar
                      </button>
                    </div>
                  </div>
                  {totalCount > 0 && (
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className={`h-1.5 rounded-full transition-all duration-500 ${progressPct === 100 ? 'bg-green-500' : 'bg-violet-500'}`}
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-lg mx-auto px-4 py-4">

        {/* ── MONTH VIEW ─────────────────────────── */}
        {view === 'month' && (
          <MacroView
            today={today}
            plannerStore={allChecks}
            weeklyGoals={weeklyGoals}
            onSelectDay={handleSelectDayFromMacro}
          />
        )}

        {/* ── DAY VIEW ──────────────────────────── */}
        {view === 'day' && (
          <div className="space-y-2 pb-10">

            {/* Weekend */}
            {weekend && (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">😴</div>
                <h2 className="text-xl font-semibold text-gray-600">Fim de semana</h2>
                <p className="text-gray-400 text-sm mt-1">Descanse. Você merece.</p>
              </div>
            )}

            {/* No schedule */}
            {!weekend && !blocks && (
              <div className="text-center py-20">
                <div className="text-5xl mb-4">📅</div>
                <h2 className="text-xl font-semibold text-gray-600">Sem programação</h2>
                <p className="text-gray-400 text-sm mt-1">A agenda começa em 6 de julho.</p>
              </div>
            )}

            {blocks && !weekend && (
              <>
                {/* Done banner */}
                {progressPct === 100 && totalCount > 0 && (
                  <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
                    <p className="text-green-700 font-semibold text-sm">Dia completo! 🎉</p>
                  </div>
                )}

                {/* Weekly goals strip */}
                {weekKey && (
                  <WeeklyGoalsStrip
                    weekKey={weekKey}
                    data={weeklyGoals.get(weekKey)}
                    today={today}
                    onToggleSoda={date => weeklyGoals.toggleNoSodaDay(weekKey, date)}
                    onAddGym={() => weeklyGoals.addGymSession(weekKey)}
                    onRemoveGym={() => weeklyGoals.removeGymSession(weekKey)}
                    onAddPages={p => weeklyGoals.addBookPages(weekKey, p)}
                    onRemovePages={p => weeklyGoals.removeBookPages(weekKey, p)}
                    onAddMeditation={() => weeklyGoals.addMeditation(weekKey)}
                    onRemoveMeditation={() => weeklyGoals.removeMeditation(weekKey)}
                  />
                )}

                {/* Block list */}
                {blocks.map(block => {
                  const colors = activityColors[block.type];
                  const isOff = block.type === 'off';
                  const active = isActiveBlock(block, now, isToday);
                  const done = isChecked(block.id);

                  return (
                    <div
                      key={block.id}
                      onClick={() => !isOff && toggle(block.id)}
                      className={`
                        flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all
                        ${isOff ? 'opacity-40 cursor-default bg-white border border-gray-100' : `cursor-pointer ${colors.bg}`}
                        ${active && !done ? 'ring-2 ring-violet-400 ring-offset-1' : ''}
                        ${done ? 'opacity-60' : ''}
                      `}
                    >
                      {/* Checkbox */}
                      {isOff ? <div className="w-6 h-6 flex-shrink-0" /> : (
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${done ? 'bg-green-500 border-green-500' : 'border-gray-300'}`}>
                          {done && (
                            <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      )}

                      <div className="flex-1 min-w-0">
                        <p className={`text-xs font-medium mb-0.5 ${isOff ? 'text-gray-400' : colors.text}`}>
                          {block.time}
                          {active && !done && (
                            <span className="ml-2 inline-flex items-center gap-1 text-violet-500">
                              <span className="w-1.5 h-1.5 rounded-full bg-violet-500 animate-pulse inline-block" />
                              agora
                            </span>
                          )}
                        </p>
                        <p className={`font-semibold text-sm ${isOff ? 'text-gray-400' : done ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                          {block.activity ?? 'Descanso'}
                        </p>
                      </div>

                      {!isOff && (
                        <span className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${done ? 'bg-green-400' : colors.dot}`} />
                      )}
                    </div>
                  );
                })}

                {/* Legend */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {Object.entries(activityColors)
                    .filter(([type]) => type !== 'off' && blocks.some(b => b.type === type))
                    .map(([type, colors]) => (
                      <span key={type} className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full ${colors.bg} ${colors.text}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
                        {{ work:'Trabalho', study:'AWS Estudo', sass:'Sass', mentoring:'Mentoria', linkedin:'LinkedIn', english:'Inglês', gym:'Academia' }[type]}
                      </span>
                    ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {editing && (
        <EditDayModal
          date={selectedDate}
          blocks={blocks ?? defaultBlocks ?? []}
          hasOverride={overrides.hasOverride(selectedDate)}
          onSave={newBlocks => { overrides.saveOverride(selectedDate, newBlocks); setEditing(false); }}
          onReset={() => { overrides.clearOverride(selectedDate); setEditing(false); }}
          onClose={() => setEditing(false)}
        />
      )}
    </main>
  );
}
