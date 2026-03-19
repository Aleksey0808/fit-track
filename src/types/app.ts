export type ThemeMode = 'light' | 'dark';

export interface Exercise {
  name: string;
  sets: number;
  reps: number;
}

export interface Workout {
  id: string;
  type: string;
  duration: number;
  calories: number;
  date: string;
  exercises?: Exercise[];
}

export interface ProgressEntry {
  date: string;
  calories: number;
  steps: number;
  activeMinutes: number;
}

export interface Goal {
  id: string;
  type: string;
  target: number;
  current: number;
  unit: string;
}

export interface WorkoutCategory {
  id: string;
  name: string;
  icon: WorkoutIconName;
  color: string;
}

export interface UserProfile {
  name: string;
  weight: number;
  height: number;
  age: number;
}

export interface UserSettings {
  theme: ThemeMode;
  notifications: boolean;
}

export interface UserData {
  workouts: Workout[];
  progress: ProgressEntry[];
  goals: Goal[];
  workoutCategories: WorkoutCategory[];
  profile: UserProfile;
  settings: UserSettings;
  hasCompletedOnboarding: boolean;
}

export type WorkoutIconName =
  | 'heart'
  | 'dumbbell'
  | 'bike'
  | 'activity'
  | 'zap'
  | 'flash'
  | 'target'
  | 'flame'
  | 'leaf'
  | 'wind'
  | 'mountain';
