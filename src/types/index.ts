export type GoalType = 'numeric' | 'task';

export interface NumericGoal {
  id: string;
  type: 'numeric';
  title: string;
  unit: string;
  monthlyTarget: number;
  dailyTarget?: number;
  progress: Record<string, number>; // "2026-07-01" -> value
  createdAt: string;
}

export interface TaskGoal {
  id: string;
  type: 'task';
  title: string;
  completedDate: string | null;
  createdAt: string;
}

export type Goal = NumericGoal | TaskGoal;

export interface GoalsState {
  goals: Goal[];
}
