'use client';

import { useState, useEffect, useCallback } from 'react';
import { Block } from '@/lib/schedule';

const STORAGE_KEY = 'day-overrides';

type Store = Record<string, Block[]>;

function load(): Store {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

export function useDayOverrides() {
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

  const getOverride = useCallback((date: string): Block[] | null => {
    return store[date] ?? null;
  }, [store]);

  const saveOverride = useCallback((date: string, blocks: Block[]) => {
    setStore(prev => ({ ...prev, [date]: blocks }));
  }, []);

  const clearOverride = useCallback((date: string) => {
    setStore(prev => {
      const next = { ...prev };
      delete next[date];
      return next;
    });
  }, []);

  const hasOverride = useCallback((date: string) => date in store, [store]);

  return { getOverride, saveOverride, clearOverride, hasOverride, loaded };
}
