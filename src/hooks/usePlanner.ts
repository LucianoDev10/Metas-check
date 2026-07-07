'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

const STORAGE_KEY = 'planner-checks';

type ChecksStore = Record<string, string[]>;

function readStorage(): ChecksStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function writeStorage(store: ChecksStore) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
}

export function usePlanner(date: string) {
  const [store, setStore] = useState<ChecksStore>({});
  const [loaded, setLoaded] = useState(false);
  const initRef = useRef(false);

  useEffect(() => {
    // Guard against React Strict Mode double-invoke
    if (initRef.current) return;
    initRef.current = true;
    setStore(readStorage());
    setLoaded(true);
  }, []);

  const toggle = useCallback((blockId: string) => {
    setStore(prev => {
      const current = prev[date] ?? [];
      const next = current.includes(blockId)
        ? current.filter(id => id !== blockId)
        : [...current, blockId];
      const newStore = { ...prev, [date]: next };
      writeStorage(newStore); // synchronous — never lost
      return newStore;
    });
  }, [date]);

  const isChecked = useCallback((blockId: string) => {
    return (store[date] ?? []).includes(blockId);
  }, [store, date]);

  return { toggle, isChecked, loaded };
}
