import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import { iconFor, colorFor } from '../utils/iconFor';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useAppContext } from '../context/AppContext';
import type { Workout } from '../types/app';
import type { RootStackParamList } from '../types/navigation';
import { formatShortDate } from '../utils/date';
import WorkoutDetailsModal from '../components/WorkoutDetailsModal';

type Props = StackScreenProps<RootStackParamList, 'Dashboard'>;

const categoryCardColor = (value?: string) => {
  if (!value) return '#ef4444';

  const normalized = value.trim().toLowerCase();
  if (normalized.startsWith('#')) return normalized;

  const colorByKey: Record<string, string> = {
    redpink: '#ec4899',
    orangered: '#ef4444',
    yelloworange: '#fb923c',
    greenteal: '#14b8a6',
    cyanblue: '#3b82f6',
    bluepurple: '#a855f7',
    purplepink: '#ec4899',
    indigopurple: '#7c3aed',
  };

  return colorByKey[normalized] ?? '#ef4444';
};

export default function DashboardScreen({ navigation }: Props) {
  const { getTodayStats, userData, addWorkout, deleteWorkout } = useAppContext();
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);

  const todayStats = getTodayStats() || { calories: 0, steps: 0, activeMinutes: 0, date: '' };
  const recentWorkouts = useMemo(() => userData.workouts.slice(-3).reverse(), [userData.workouts]);
  // console.log(recentWorkouts)

  const addSampleWorkouts = () => {
    const sampleWorkouts = [
      {
        type: 'Strength',
        duration: 45,
        calories: 315,
        date: new Date(Date.now() - 86400000).toISOString(),
        exercises: [
          { name: 'Push-ups', sets: 3, reps: 15 },
          { name: 'Squats', sets: 4, reps: 12 },
          { name: 'Plank', sets: 3, reps: 60 },
        ],
      },
      {
        type: 'Cardio',
        duration: 30,
        calories: 210,
        date: new Date(Date.now() - 172800000).toISOString(),
        exercises: [
          { name: 'Running', sets: 1, reps: 30 },
          { name: 'Jumping Jacks', sets: 3, reps: 20 },
        ],
      },
      {
        type: 'Yoga',
        duration: 60,
        calories: 180,
        date: new Date(Date.now() - 259200000).toISOString(),
        exercises: [
          { name: 'Sun Salutation', sets: 5, reps: 1 },
          { name: 'Warrior Pose', sets: 3, reps: 2 },
        ],
      },
    ];

    sampleWorkouts.forEach((workout) => addWorkout(workout));
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} style={styles.root}>
      <LinearGradient colors={['#06B6D4', '#2563EB']} style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.hiText}>Hi, {userData.profile.name || 'User'}! 👋</Text>
            <Text style={styles.subtitle}>Let's crush your goals today</Text>
          </View>
          <Pressable onPress={() => navigation.navigate('Settings')} style={styles.profileBtn}>
            <Text style={styles.profileIcon}>👤</Text>
          </Pressable>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Image style={styles.statIcon} source={require('../../assets/icons/fire.png')} />
            <Text style={styles.statValue}>{todayStats.calories}</Text>
            <Text style={styles.statLabel}>Calories</Text>
          </View>
          <View style={styles.statCard}>
            <Image style={styles.statIcon} source={require('../../assets/icons/time.png')} />
            <Text style={styles.statValue}>{todayStats.activeMinutes}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
          <View style={styles.statCard}>
            <Image style={styles.statIcon} source={require('../../assets/icons/height.png')} />
            <Text style={styles.statValue}>{todayStats.steps}</Text>
            <Text style={styles.statLabel}>Steps</Text>
          </View>
        </View>
      </LinearGradient>

      <SafeAreaView style={styles.content}>
        <Pressable onPress={() => navigation.navigate('WorkoutSession', { workoutType: 'Quick' })} style={styles.startBtnWrap}>
          <LinearGradient colors={['#FB923C', '#EC4899']} style={styles.startBtn}>
            <Text style={styles.startBtnIcon}>＋</Text>
            <Text style={styles.startBtnText}>Start Workout</Text>
          </LinearGradient>
        </Pressable>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Workout Categories</Text>
          <Pressable onPress={() => navigation.navigate('Categories')}>
            <Text style={styles.manageLink}>Manage</Text>
          </Pressable>
        </View>

        {userData.workoutCategories.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No workout categories yet</Text>
            <Pressable onPress={() => navigation.navigate('Categories')}>
              <Text style={styles.emptyLink}>Add Your First Category</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.categoriesGrid}>
            {userData.workoutCategories.map((category) => (
              <Pressable
                key={category.id}
                onPress={() => navigation.navigate('WorkoutSession', { workoutType: category.name })}
                style={styles.categoryPressable}
              >
                <View style={[styles.categoryCard, { backgroundColor: categoryCardColor(category.color) }]}>
                  <Image style={styles.categoryIcon} source={iconFor(category.icon)} />
                  <Text style={styles.categoryName} numberOfLines={2}>{category.name}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}

        <View style={[styles.sectionHeader, { marginTop: 0 }]}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <Pressable onPress={() => navigation.navigate('Progress')}>
            <Text style={styles.manageLink}>View All</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => navigation.navigate('WorkoutSession', { workoutType: 'Quick' })}>
          <LinearGradient colors={['#06B6D4', '#3B82F6', '#9333EA']} style={styles.quickCard}>
            <View style={styles.quickLeftIcon}><Text style={styles.quickPlus}>＋</Text></View>
            <View style={{ flex: 1 }}>
              <Text style={styles.quickTitle}>Add New Workout</Text>
              <Text style={styles.quickSubtitle}>Track your exercise and progress</Text>
            </View>
            <Text style={styles.quickArrow}>›</Text>
          </LinearGradient>
        </Pressable>

        {recentWorkouts.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>No workouts yet. Start your first workout!</Text>
            <Pressable onPress={addSampleWorkouts} style={styles.sampleBtn}>
              <Text style={styles.sampleBtnText}>Add Sample Workouts</Text>
            </Pressable>
          </View>
        ) : (
          recentWorkouts.map((workout) => (
            <Pressable key={workout.id} onPress={() => setSelectedWorkout(workout)} style={styles.workoutRow}>
              <View style={[styles.workoutIconBox, { backgroundColor: colorFor(workout.type) }]}>
                {/* <Text style={styles.workoutIcon}>🏋️</Text> */}
                <Image style={styles.workoutIcon} source={iconFor(workout.type)} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.workoutTitle}>{workout.type} Workout</Text>
                <Text style={styles.workoutMeta}>{workout.duration} min • {workout.calories} cal</Text>
              </View>
              <Text style={styles.workoutDate}>{formatShortDate(workout.date)}</Text>
            </Pressable>
          ))

        )}


        <WorkoutDetailsModal
          workout={selectedWorkout}
          onClose={() => setSelectedWorkout(null)}
          onDelete={(id) => {
            deleteWorkout(id);
            setSelectedWorkout(null);
          }}
        />
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    paddingTop: 58,
    paddingHorizontal: 20,
    paddingBottom: 22,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 },
  hiText: { color: '#fff', fontSize: 31, fontWeight: '900' },
  subtitle: { marginTop: 2, color: 'rgba(255,255,255,0.86)', fontSize: 14, fontWeight: '600' },
  profileBtn: {
    width: 48,
    height: 48,
    borderRadius: 999,
    backgroundColor: '#FFFFFF33',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileIcon: { fontSize: 23 },
  statsGrid: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, backgroundColor: '#FFFFFFF2', borderRadius: 16, padding: 12 },
  statIcon: { marginBottom: 4 },
  statValue: { color: '#1F2937', fontSize: 24, fontWeight: '900' },
  statLabel: { color: '#64748B', fontSize: 12, fontWeight: '700' },
  content: { flex: 1, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 20 },
  startBtnWrap: { marginBottom: 16 },
  startBtn: {
    height: 58,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
    marginTop: -40
  },
  startBtnIcon: { color: '#fff', fontSize: 22, fontWeight: '900', lineHeight: 24 },
  startBtnText: { color: '#fff', fontSize: 19, fontWeight: '900' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { color: '#111827', fontSize: 22, fontWeight: '900' },
  manageLink: { color: '#0891B2', fontSize: 13, fontWeight: '800' },
  emptyCard: { backgroundColor: '#fff', borderRadius: 18, padding: 18, alignItems: 'center', marginBottom: 12 },
  emptyText: { color: '#6B7280', fontWeight: '700', marginBottom: 10, textAlign: 'center' },
  emptyLink: { color: '#0891B2', fontWeight: '800' },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    columnGap: 2,
    rowGap: 20,
  },
  categoryPressable: {},
  categoryCard: {
    aspectRatio: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  categoryIcon: {
    height: 32,
    width: 32,
    tintColor: '#fff'
  },
  categoryName: { color: '#fff', fontWeight: '900', fontSize: 14, textAlign: 'center' },
  quickCard: {
    marginBottom: 12,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  quickLeftIcon: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#FFFFFF30',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickPlus: { color: '#fff', fontSize: 27, fontWeight: '800', lineHeight: 28 },
  quickTitle: { color: '#fff', fontWeight: '900', fontSize: 20 },
  quickSubtitle: { color: 'rgba(255,255,255,0.85)', fontSize: 13, fontWeight: '600', marginTop: 2 },
  quickArrow: { color: '#fff', fontSize: 26, fontWeight: '800' },
  sampleBtn: { marginTop: 6, backgroundColor: '#F97316', paddingHorizontal: 14, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  sampleBtnText: { color: '#fff', fontWeight: '800' },
  workoutRow: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  workoutIconBox: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  workoutIcon: { tintColor: '#fff' },
  workoutTitle: { color: '#1F2937', fontWeight: '800', fontSize: 15 },
  workoutMeta: { color: '#6B7280', fontSize: 12, fontWeight: '600', marginTop: 2 },
  workoutDate: { color: '#94A3B8', fontSize: 11, fontWeight: '700' },
});
