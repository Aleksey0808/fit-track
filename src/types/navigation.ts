export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Dashboard: undefined;
  WorkoutSession: { workoutType: string };
  Progress: undefined;
  Categories: undefined;
  Settings: undefined;
  Legal: { type: 'privacy' | 'terms' };
};
