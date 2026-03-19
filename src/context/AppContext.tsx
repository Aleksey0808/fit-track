import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { buildSampleUserData, defaultCategories } from '../data/workout';
import type { Goal, ProgressEntry, UserData, Workout, WorkoutCategory } from '../types/app';
import { getTodayDateKey } from '../utils/date';
import { colors } from '../utils/colors';
import { readStorage, STORAGE_KEY, writeStorage } from '../utils/storage';

type AppContextType = {
  userData: UserData;
  addWorkout: (workout: Omit<Workout, 'id'>) => void;
  deleteWorkout: (id: string) => void;
  updateProgress: (progress: ProgressEntry) => void;
  setGoal: (goal: Omit<Goal, 'id'>) => void;
  updateGoal: (id: string, current: number) => void;
  deleteGoal: (id: string) => void;
  updateProfile: (profile: Partial<UserData['profile']>) => void;
  updateSettings: (settings: Partial<UserData['settings']>) => void;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  getTodayStats: () => ProgressEntry | null;
  addWorkoutCategory: (category: Omit<WorkoutCategory, 'id'>) => void;
  deleteWorkoutCategory: (id: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const withFallbacks = (data: UserData): UserData => ({
  ...data,
  workoutCategories: data.workoutCategories?.length ? data.workoutCategories : defaultCategories,
  progress: data.progress ?? [],
  goals: data.goals ?? [],
  workouts: data.workouts ?? [],
  profile: data.profile ?? { name: '', weight: 0, height: 0, age: 0 },
  settings: data.settings ?? { theme: 'light', notifications: true },
  hasCompletedOnboarding: data.hasCompletedOnboarding ?? false,
});

const rebuildProgressFromWorkouts = (workouts: Workout[], previous: ProgressEntry[]) => {
  const stepsByDay = new Map(previous.map((item) => [item.date, item.steps]));
  const grouped = new Map<string, { calories: number; activeMinutes: number }>();

  workouts.forEach((workout) => {
    const key = workout.date.split('T')[0];
    const prev = grouped.get(key) ?? { calories: 0, activeMinutes: 0 };
    grouped.set(key, {
      calories: prev.calories + workout.calories,
      activeMinutes: prev.activeMinutes + workout.duration,
    });
  });

  return Array.from(grouped.entries())
    .map(([date, totals]) => ({
      date,
      calories: totals.calories,
      activeMinutes: totals.activeMinutes,
      steps: stepsByDay.get(date) ?? 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userData, setUserData] = useState<UserData>(buildSampleUserData());
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const saved = await readStorage<UserData>(STORAGE_KEY);
        if (saved) {
          setUserData(withFallbacks(saved));
        }
      } catch (error) {
        console.warn('Failed to read app data', error);
      } finally {
        setIsReady(true);
      }
    };

    load();
  }, []);

  const commit = useCallback((updater: (prev: UserData) => UserData) => {
    setUserData((prev) => {
      const next = updater(prev);
      void writeStorage(STORAGE_KEY, next).catch((error) => console.warn('Failed to save app data', error));
      return next;
    });
  }, []);

  const addWorkout = useCallback(
    (workout: Omit<Workout, 'id'>) => {
      commit((prev) => {
        const workouts = [...prev.workouts, { ...workout, id: `${Date.now()}` }];
        const progress = rebuildProgressFromWorkouts(workouts, prev.progress);
        return { ...prev, workouts, progress };
      });
    },
    [commit]
  );

  const deleteWorkout = useCallback(
    (id: string) => {
      commit((prev) => {
        const workouts = prev.workouts.filter((item) => item.id !== id);
        const progress = rebuildProgressFromWorkouts(workouts, prev.progress);
        return { ...prev, workouts, progress };
      });
    },
    [commit]
  );

  const updateProgress = useCallback(
    (entry: ProgressEntry) => {
      commit((prev) => {
        const existingIndex = prev.progress.findIndex((p) => p.date === entry.date);
        const progress = [...prev.progress];

        if (existingIndex >= 0) {
          progress[existingIndex] = entry;
        } else {
          progress.push(entry);
        }

        return { ...prev, progress };
      });
    },
    [commit]
  );

  const setGoal = useCallback(
    (goal: Omit<Goal, 'id'>) => {
      commit((prev) => ({ ...prev, goals: [...prev.goals, { ...goal, id: `${Date.now()}` }] }));
    },
    [commit]
  );

  const updateGoal = useCallback(
    (id: string, current: number) => {
      commit((prev) => ({ ...prev, goals: prev.goals.map((goal) => (goal.id === id ? { ...goal, current } : goal)) }));
    },
    [commit]
  );

  const deleteGoal = useCallback(
    (id: string) => {
      commit((prev) => ({ ...prev, goals: prev.goals.filter((goal) => goal.id !== id) }));
    },
    [commit]
  );

  const updateProfile = useCallback(
    (profile: Partial<UserData['profile']>) => {
      commit((prev) => ({ ...prev, profile: { ...prev.profile, ...profile } }));
    },
    [commit]
  );

  const updateSettings = useCallback(
    (settings: Partial<UserData['settings']>) => {
      commit((prev) => ({ ...prev, settings: { ...prev.settings, ...settings } }));
    },
    [commit]
  );

  const completeOnboarding = useCallback(() => {
    commit((prev) => (prev.hasCompletedOnboarding ? prev : { ...prev, hasCompletedOnboarding: true }));
  }, [commit]);

  const resetOnboarding = useCallback(() => {
    commit((prev) => ({ ...prev, hasCompletedOnboarding: false }));
  }, [commit]);

  const getTodayStats = useCallback(() => {
    const key = getTodayDateKey();
    return userData.progress.find((entry) => entry.date === key) ?? null;
  }, [userData.progress]);

  const addWorkoutCategory = useCallback(
    (category: Omit<WorkoutCategory, 'id'>) => {
      commit((prev) => ({ ...prev, workoutCategories: [...prev.workoutCategories, { ...category, id: `${Date.now()}` }] }));
    },
    [commit]
  );

  const deleteWorkoutCategory = useCallback(
    (id: string) => {
      commit((prev) => ({
        ...prev,
        workoutCategories: prev.workoutCategories.filter((category) => category.id !== id),
      }));
    },
    [commit]
  );

  const value = useMemo(
    () => ({
      userData,
      addWorkout,
      deleteWorkout,
      updateProgress,
      setGoal,
      updateGoal,
      deleteGoal,
      updateProfile,
      updateSettings,
      completeOnboarding,
      resetOnboarding,
      getTodayStats,
      addWorkoutCategory,
      deleteWorkoutCategory,
    }),
    [
      userData,
      addWorkout,
      deleteWorkout,
      updateProgress,
      setGoal,
      updateGoal,
      deleteGoal,
      updateProfile,
      updateSettings,
      completeOnboarding,
      resetOnboarding,
      getTodayStats,
      addWorkoutCategory,
      deleteWorkoutCategory,
    ]
  );

  if (!isReady) {
    return (
      <View style={styles.loadingRoot}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading data...</Text>
      </View>
    );
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider');
  }
  return context;
}

const styles = StyleSheet.create({
  loadingRoot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: colors.background,
  },
  loadingText: {
    color: colors.textMuted,
    fontSize: 16,
  },
});

export type { AppContextType };
export type { Goal, ProgressEntry, UserData, Workout, WorkoutCategory };
