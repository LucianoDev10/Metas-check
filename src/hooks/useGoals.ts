'use client';

import { useState, useEffect, useCallback } from 'react';
import { Goal, NumericGoal, TaskGoal } from '@/types';

const STORAGE_KEY = 'mes-perfeito-goals';

function generateId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function useGoals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setGoals(JSON.parse(stored));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  }, [goals, loaded]);

  const addNumericGoal = useCallback((title: string, unit: string, monthlyTarget: number, dailyTarget?: number) => {
    const goal: NumericGoal = {
      id: generateId(),
      type: 'numeric',
      title,
      unit,
      monthlyTarget,
      dailyTarget,
      progress: {},
      createdAt: new Date().toISOString(),
    };
    setGoals(prev => [...prev, goal]);
  }, []);

  const addTaskGoal = useCallback((title: string) => {
    const goal: TaskGoal = {
      id: generateId(),
      type: 'task',
      title,
      completedDate: null,
      createdAt: new Date().toISOString(),
    };
    setGoals(prev => [...prev, goal]);
  }, []);

  const logNumericProgress = useCallback((id: string, date: string, value: number) => {
    setGoals(prev => prev.map(g => {
      if (g.id !== id || g.type !== 'numeric') return g;
      return { ...g, progress: { ...g.progress, [date]: value } };
    }));
  }, []);

  const toggleTaskComplete = useCallback((id: string) => {
    setGoals(prev => prev.map(g => {
      if (g.id !== id || g.type !== 'task') return g;
      return {
        ...g,
        completedDate: g.completedDate ? null : new Date().toISOString().split('T')[0],
      };
    }));
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  }, []);

  return {
    goals,
    loaded,
    addNumericGoal,
    addTaskGoal,
    logNumericProgress,
    toggleTaskComplete,
    deleteGoal,
  };
}
