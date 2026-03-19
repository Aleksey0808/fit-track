import type { ImageSourcePropType } from 'react-native';
import type { WorkoutIconName } from '../types/app';

export const iconFor = (name: string): ImageSourcePropType => {
  const normalized = name.toLowerCase();
  if (normalized.includes('heart') || normalized.includes('cardio')) return require('../../assets/icons/1.png');
  if (normalized.includes('dumbbell') || normalized.includes('strength')) return require('../../assets/icons/2.png');
  if (normalized.includes('bike')) return require('../../assets/icons/3.png');
  if (normalized.includes('activity')) return require('../../assets/icons/4.png');
  if (normalized.includes('zap')) return require('../../assets/icons/5.png');
  if (normalized.includes('target')) return require('../../assets/icons/6.png');
  if (normalized.includes('flame')) return require('../../assets/icons/7.png');
  if (normalized.includes('wind')) return require('../../assets/icons/8.png');
  if (normalized.includes('mountain')) return require('../../assets/icons/9.png');
  return require('../../assets/icons/1.png');
};

export const colorFor = (name: string) => {
  const normalized = name.toLowerCase();
  if (normalized.includes('heart') || normalized.includes('cardio')) return '#ef4444';
  if (normalized.includes('dumbbell') || normalized.includes('strength')) '#FF8904';
  if (normalized.includes('bike')) return '#22c55e';
  if (normalized.includes('activity')) return '#06b6d4';
  if (normalized.includes('zap')) return '#3b82f6';
  if (normalized.includes('target')) return '#8b5cf6';
  if (normalized.includes('flame')) return '#ec4899';
  if (normalized.includes('wind')) return '#14b8a6';
  if (normalized.includes('mountain')) return '#ef4444';
  return '#ef4444';
};

export const iconOptions: { name: string; value: WorkoutIconName; symbol: ImageSourcePropType }[] = [
  { name: 'Heart', value: 'heart', symbol: require('../../assets/icons/1.png') },
  { name: 'Dumbbell', value: 'dumbbell', symbol: require('../../assets/icons/2.png') },
  { name: 'Bike', value: 'bike', symbol: require('../../assets/icons/3.png') },
  { name: 'Activity', value: 'activity', symbol: require('../../assets/icons/4.png') },
  { name: 'Zap', value: 'zap', symbol: require('../../assets/icons/5.png') },
  { name: 'Target', value: 'target', symbol: require('../../assets/icons/6.png') },
  { name: 'Flame', value: 'flame', symbol: require('../../assets/icons/7.png') },
  { name: 'Wind', value: 'wind', symbol: require('../../assets/icons/8.png') },
  { name: 'Mountain', value: 'mountain', symbol: require('../../assets/icons/9.png') },
];
