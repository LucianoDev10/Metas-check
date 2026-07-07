'use client';

import { useState, useEffect, useCallback } from 'react';
import { WeekKey } from '@/lib/weeks';

const STORAGE_KEY = 'weekly-goals';

export interface WeekGoalData {
  noSodaDays: string[];  // date strings where no soda was consumed
  gymSessions: number;   // count of sessions
}

type Store = Partial<Record<WeekKey, WeekGoalData>>;

const DEFAULT: WeekGoalData = { noSodaDays: [], gymSessions: 0 };

function load(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function useWeeklyGoals() {
  const [store, setStore] = useState<Store>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStore(load());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }, [store, loaded]);

  function get(week: WeekKey): WeekGoalData {
    return store[week] ?? DEFAULT;
  }

  const toggleNoSodaDay = useCallback((week: WeekKey, dateStr: string) => {
    setStore(prev => {
      const cur = prev[week] ?? DEFAULT;
      const days = cur.noSodaDays.includes(dateStr)
        ? cur.noSodaDays.filter(d => d !== dateStr)
        : [...cur.noSodaDays, dateStr];
      return { ...prev, [week]: { ...cur, noSodaDays: days } };
    });
  }, []);

  const addGymSession = useCallback((week: WeekKey) => {
    setStore(prev => {
      const cur = prev[week] ?? DEFAULT;
      return { ...prev, [week]: { ...cur, gymSessions: cur.gymSessions + 1 } };
    });
  }, []);

  const removeGymSession = useCallback((week: WeekKey) => {
    setStore(prev => {
      const cur = prev[week] ?? DEFAULT;
      if (cur.gymSessions <= 0) return prev;
      return { ...prev, [week]: { ...cur, gymSessions: cur.gymSessions - 1 } };
    });
  }, []);

  return { get, toggleNoSodaDay, addGymSession, removeGymSession, loaded };
}
