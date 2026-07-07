'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { WeekKey } from '@/lib/weeks';

const STORAGE_KEY = 'weekly-goals';

export interface WeekGoalData {
  noSodaDays: string[];
  gymSessions: number;
  bookPages: number;
  meditationSessions: number;
}

type Store = Partial<Record<WeekKey, WeekGoalData>>;

const DEFAULT: WeekGoalData = { noSodaDays: [], gymSessions: 0, bookPages: 0, meditationSessions: 0 };

function readStorage(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function writeStorage(store: Store) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
}

export function useWeeklyGoals() {
  const [store, setStore] = useState<Store>({});
  const [loaded, setLoaded] = useState(false);
  const initRef = useRef(false);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;
    setStore(readStorage());
    setLoaded(true);
  }, []);

  function get(week: WeekKey): WeekGoalData {
    const saved = store[week] ?? {};
    return { ...DEFAULT, ...saved };
  }

  const toggleNoSodaDay = useCallback((week: WeekKey, dateStr: string) => {
    setStore(prev => {
      const cur = { ...DEFAULT, ...prev[week] };
      const days = cur.noSodaDays.includes(dateStr)
        ? cur.noSodaDays.filter(d => d !== dateStr)
        : [...cur.noSodaDays, dateStr];
      const next = { ...prev, [week]: { ...cur, noSodaDays: days } };
      writeStorage(next);
      return next;
    });
  }, []);

  const addGymSession = useCallback((week: WeekKey) => {
    setStore(prev => {
      const cur = { ...DEFAULT, ...prev[week] };
      const next = { ...prev, [week]: { ...cur, gymSessions: cur.gymSessions + 1 } };
      writeStorage(next);
      return next;
    });
  }, []);

  const removeGymSession = useCallback((week: WeekKey) => {
    setStore(prev => {
      const cur = { ...DEFAULT, ...prev[week] };
      if (cur.gymSessions <= 0) return prev;
      const next = { ...prev, [week]: { ...cur, gymSessions: cur.gymSessions - 1 } };
      writeStorage(next);
      return next;
    });
  }, []);

  const addBookPages = useCallback((week: WeekKey, pages: number) => {
    if (pages <= 0) return;
    setStore(prev => {
      const cur = { ...DEFAULT, ...prev[week] };
      const next = { ...prev, [week]: { ...cur, bookPages: cur.bookPages + pages } };
      writeStorage(next);
      return next;
    });
  }, []);

  const removeBookPages = useCallback((week: WeekKey, pages: number) => {
    setStore(prev => {
      const cur = { ...DEFAULT, ...prev[week] };
      const next = { ...prev, [week]: { ...cur, bookPages: Math.max(0, cur.bookPages - pages) } };
      writeStorage(next);
      return next;
    });
  }, []);

  const addMeditation = useCallback((week: WeekKey) => {
    setStore(prev => {
      const cur = { ...DEFAULT, ...prev[week] };
      const next = { ...prev, [week]: { ...cur, meditationSessions: cur.meditationSessions + 1 } };
      writeStorage(next);
      return next;
    });
  }, []);

  const removeMeditation = useCallback((week: WeekKey) => {
    setStore(prev => {
      const cur = { ...DEFAULT, ...prev[week] };
      if (cur.meditationSessions <= 0) return prev;
      const next = { ...prev, [week]: { ...cur, meditationSessions: cur.meditationSessions - 1 } };
      writeStorage(next);
      return next;
    });
  }, []);

  return { get, toggleNoSodaDay, addGymSession, removeGymSession, addBookPages, removeBookPages, addMeditation, removeMeditation, loaded };
}
