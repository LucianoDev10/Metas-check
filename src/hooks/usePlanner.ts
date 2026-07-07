'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'planner-checks';

type ChecksStore = Record<string, string[]>; // date -> block ids

function load(): ChecksStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function usePlanner(date: string) {
  const [store, setStore] = useState<ChecksStore>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStore(load());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }, [store, loaded]);

  const checked = store[date] ?? [];

  const toggle = useCallback((blockId: string) => {
    setStore(prev => {
      const current = prev[date] ?? [];
      const next = current.includes(blockId)
        ? current.filter(id => id !== blockId)
        : [...current, blockId];
      return { ...prev, [date]: next };
    });
  }, [date]);

  const isChecked = useCallback((blockId: string) => checked.includes(blockId), [checked]);

  return { checked, toggle, isChecked, loaded };
}
