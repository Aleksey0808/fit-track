import type { Exercise, UserData, WorkoutCategory, WorkoutIconName } from '../types/app';

export const CATEGORY_COLORS = [
  '#ef4444',
  '#f97316',
  '#22c55e',
  '#06b6d4',
  '#3b82f6',
  '#8b5cf6',
  '#ec4899',
  '#14b8a6',
] as const;

export const ICON_OPTIONS: Array<{ label: string; value: WorkoutIconName }> = [
  { label: 'Heart', value: 'heart' },
  { label: 'Dumbbell', value: 'dumbbell' },
  { label: 'Bike', value: 'bike' },
  { label: 'Activity', value: 'activity' },
  { label: 'Flash', value: 'flash' },
  { label: 'Target', value: 'target' },
  { label: 'Flame', value: 'flame' },
  { label: 'Leaf', value: 'leaf' },
];

export const defaultCategories: WorkoutCategory[] = [
  { id: '1', name: 'Cardio', icon: 'heart', color: '#ef4444' },
  { id: '2', name: 'Strength', icon: 'dumbbell', color: '#f97316' },
  { id: '3', name: 'Mountain', icon: 'mountain', color: '#22c55e' },
];

export const popularExercisesByType: Record<string, Exercise[]> = {
  Strength: [
    { name: 'Push-ups', sets: 3, reps: 15 },
    { name: 'Squats', sets: 4, reps: 12 },
    { name: 'Plank', sets: 3, reps: 45 },
  ],
  Cardio: [
    { name: 'Running', sets: 1, reps: 20 },
    { name: 'Jumping Jacks', sets: 3, reps: 25 },
    { name: 'Burpees', sets: 3, reps: 10 },
  ],
  Yoga: [
    { name: 'Sun Salutation', sets: 4, reps: 1 },
    { name: 'Warrior Pose', sets: 3, reps: 1 },
    { name: 'Child Pose', sets: 1, reps: 3 },
  ],
  Quick: [
    { name: 'Push-ups', sets: 3, reps: 12 },
    { name: 'Squats', sets: 3, reps: 15 },
    { name: 'Plank', sets: 2, reps: 45 },
  ],
};

const day = 24 * 60 * 60 * 1000;
const toDate = (offset: number) => new Date(Date.now() - offset * day);

export const buildSampleUserData = (): UserData => {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = toDate(1).toISOString().split('T')[0];
  const twoDaysAgo = toDate(2).toISOString().split('T')[0];

  return {
    workouts: [
      { id: 'w1', type: 'Cardio', duration: 30, calories: 210, date: `${twoDaysAgo}T10:00:00.000Z` },
      { id: 'w2', type: 'Strength', duration: 40, calories: 300, date: `${yesterday}T14:15:00.000Z` },
    ],
    progress: [
      { date: twoDaysAgo, calories: 250, steps: 5200, activeMinutes: 30 },
      { date: yesterday, calories: 380, steps: 7800, activeMinutes: 45 },
      { date: today, calories: 120, steps: 2800, activeMinutes: 15 },
    ],
    goals: [
      { id: 'g1', type: 'Weekly Calories', target: 2000, current: 750, unit: 'cal' },
      { id: 'g2', type: 'Daily Steps', target: 10000, current: 2800, unit: 'steps' },
    ],
    workoutCategories: defaultCategories,
    profile: {
      name: '',
      weight: 0,
      height: 0,
      age: 0,
    },
    settings: {
      theme: 'light',
      notifications: true,
    },
    hasCompletedOnboarding: false,
  };
};
