'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Block } from '@/lib/schedule';

const STORAGE_KEY = 'day-overrides';

type Store = Record<string, Block[]>;

function readStorage(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function writeStorage(store: Store) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch {}
}

export function useDayOverrides() {
  const [store, setStore] = useState<Store>({});
  const [loaded, setLoaded] = useState(false);
  const initRef = useRef(false);

  useEffect(() => {
    if (initRef.current) return;
    initRef.current = true;
    setStore(readStorage());
    setLoaded(true);
  }, []);

  const getOverride = useCallback((date: string): Block[] | null => {
    return store[date] ?? null;
  }, [store]);

  const saveOverride = useCallback((date: string, blocks: Block[]) => {
    setStore(prev => {
      const next = { ...prev, [date]: blocks };
      writeStorage(next);
      return next;
    });
  }, []);

  const clearOverride = useCallback((date: string) => {
    setStore(prev => {
      const next = { ...prev };
      delete next[date];
      writeStorage(next);
      return next;
    });
  }, []);

  const hasOverride = useCallback((date: string) => date in store, [store]);

  return { getOverride, saveOverride, clearOverride, hasOverride, loaded };
}
