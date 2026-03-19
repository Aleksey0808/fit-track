import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';

import { useAppContext } from '../context/AppContext';
import type { Workout } from '../types/app';
import type { RootStackParamList } from '../types/navigation';
import { formatDateTime } from '../utils/date';
import WorkoutDetailsModal from '../components/WorkoutDetailsModal';

type Props = StackScreenProps<RootStackParamList, 'Progress'>;

export default function ProgressScreen({ navigation }: Props) {
  const { userData, deleteWorkout } = useAppContext();
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);

  const daysToShow = timeRange === 'week' ? 7 : 30;

  const progressData = useMemo(
    () => userData.progress.slice(-daysToShow),
    [daysToShow, userData.progress]
  );

  const workoutData = useMemo(() => {
    const counts = userData.workouts.reduce((acc, workout) => {
      acc[workout.type] = (acc[workout.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(counts).map(([type, count]) => ({ type, count }));
  }, [userData.workouts]);

  const totalCalories = userData.progress.reduce((sum, p) => sum + p.calories, 0);
  const totalWorkouts = userData.workouts.length;
  const totalMinutes = userData.progress.reduce((sum, p) => sum + p.activeMinutes, 0);

  const achievements = [
    { title: 'First Workout', description: 'Complete your first workout', earned: totalWorkouts > 0 },
    { title: '5 Workouts', description: 'Complete 5 workouts', earned: totalWorkouts >= 5 },
    { title: '1000 Calories', description: 'Burn 1000 calories', earned: totalCalories >= 1000 },
    { title: '10 Hours', description: 'Exercise for 10 hours', earned: totalMinutes >= 600 },
  ];

  const maxCalories = Math.max(...progressData.map((p) => p.calories), 1);

  return (
    <View style={styles.root}>
      <LinearGradient colors={['#A855F7', '#EC4899']} style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}><Text style={styles.backText}>‹</Text></Pressable>
          <Text style={styles.headerTitle}>Your Progress</Text>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}><Text style={styles.summaryValue}>{totalWorkouts}</Text><Text style={styles.summaryLabel}>Workouts</Text></View>
          <View style={styles.summaryCard}><Text style={styles.summaryValue}>{totalCalories}</Text><Text style={styles.summaryLabel}>Calories</Text></View>
          <View style={styles.summaryCard}><Text style={styles.summaryValue}>{totalMinutes}</Text><Text style={styles.summaryLabel}>Minutes</Text></View>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.switchWrap}>
          <Pressable onPress={() => setTimeRange('week')} style={[styles.switchBtn, timeRange === 'week' && styles.switchActive]}>
            <Text style={[styles.switchText, timeRange === 'week' && styles.switchTextActive]}>Week</Text>
          </Pressable>
          <Pressable onPress={() => setTimeRange('month')} style={[styles.switchBtn, timeRange === 'month' && styles.switchActive]}>
            <Text style={[styles.switchText, timeRange === 'month' && styles.switchTextActive]}>Month</Text>
          </Pressable>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Calories Burned</Text>
          {progressData.length > 0 ? (
            progressData.map((point, idx) => (
              <View key={`${point.date}-${idx}`} style={styles.barRow}>
                <Text style={styles.barLabel}>{new Date(point.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
                <View style={styles.barTrack}>
                  <LinearGradient
                    colors={['#A855F7', '#EC4899']}
                    style={[styles.barFill, { width: `${Math.max((point.calories / maxCalories) * 100, 8)}%` }]}
                  />
                </View>
                <Text style={styles.barValue}>{point.calories}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.emptyText}>No data yet. Start working out to see your progress!</Text>
          )}
        </View>

        {workoutData.length > 0 ? (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Workout Distribution</Text>
            {workoutData.map((item) => (
              <View key={item.type} style={styles.distRow}>
                <Text style={styles.distType}>{item.type}</Text>
                <Text style={styles.distCount}>{item.count}</Text>
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.achievementsHead}>
          <Image source={require('../../assets/icons/trophyMini.png')} />
          <Text style={styles.bigTitle}>Achievements</Text>
        </View>
        <View style={styles.achievementsGrid}>
          {achievements.map((achievement) => (
            <View key={achievement.title} style={[styles.achievementCard, achievement.earned && styles.achievementCardEarned]}>
              <Image style={styles.achievementIcon} source={achievement.earned ? require('../../assets/icons/trophy.png') : require('../../assets/icons/trophyOff.png')} />
              <Text style={[styles.achievementTitle, achievement.earned && styles.achievementTitleEarned]}>{achievement.title}</Text>
              <Text style={[styles.achievementDesc, achievement.earned && styles.achievementDescEarned]}>{achievement.description}</Text>
            </View>
          ))}
        </View>

        <View style={styles.achievementsHead}>
          <Image source={require('../../assets/icons/calendar.png')} />
          <Text style={styles.bigTitle}>Workout History</Text>
        </View>
        {userData.workouts.slice().reverse().map((workout) => (
          <Pressable key={workout.id} onPress={() => setSelectedWorkout(workout)} style={styles.historyRow}>
            <LinearGradient colors={['#22D3EE', '#3B82F6']} style={styles.historyIcon}>
              <Image source={require('../../assets/icons/workout.png')} />
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={styles.historyTitle}>{workout.type} Workout</Text>
              <Text style={styles.historyMeta}>{workout.duration} min • {workout.calories} cal</Text>
              {workout.exercises?.length ? (
                <Text style={styles.historyExercise} numberOfLines={1}>Exercises: {workout.exercises.map((e) => e.name).join(', ')}</Text>
              ) : null}
            </View>
            <Text style={styles.historyDate} numberOfLines={2}>{formatDateTime(workout.date)}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <WorkoutDetailsModal
        workout={selectedWorkout}
        onClose={() => setSelectedWorkout(null)}
        onDelete={(id) => {
          deleteWorkout(id);
          setSelectedWorkout(null);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },
  header: {
    paddingTop: 58,
    paddingHorizontal: 20,
    paddingBottom: 22,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  backBtn: { width: 40, height: 40, borderRadius: 999, backgroundColor: '#FFFFFF33', alignItems: 'center', justifyContent: 'center' },
  backText: { color: '#fff', fontSize: 28, fontWeight: '900', lineHeight: 30 },
  headerTitle: { color: '#fff', fontSize: 29, fontWeight: '900' },
  summaryRow: { flexDirection: 'row', gap: 10 },
  summaryCard: { flex: 1, borderRadius: 14, backgroundColor: '#FFFFFFF2', padding: 10, alignItems: 'center' },
  summaryValue: { fontSize: 24, fontWeight: '900', color: '#1F2937' },
  summaryLabel: { fontSize: 12, color: '#6B7280', fontWeight: '700' },
  content: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },
  switchWrap: { backgroundColor: '#fff', borderRadius: 14, padding: 6, flexDirection: 'row', gap: 8, marginBottom: 14 },
  switchBtn: { flex: 1, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  switchActive: { backgroundColor: '#A855F7' },
  switchText: { color: '#6B7280', fontWeight: '800' },
  switchTextActive: { color: '#fff' },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 14, marginBottom: 14 },
  cardTitle: { color: '#111827', fontWeight: '900', fontSize: 16, marginBottom: 10 },
  barRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  barLabel: { width: 56, color: '#64748B', fontSize: 11, fontWeight: '700' },
  barTrack: { flex: 1, backgroundColor: '#F1F5F9', borderRadius: 999, height: 10, overflow: 'hidden' },
  barFill: { height: 10, borderRadius: 999 },
  barValue: { width: 38, textAlign: 'right', color: '#64748B', fontSize: 11, fontWeight: '700' },
  distRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  distType: { color: '#111827', fontWeight: '700' },
  distCount: { color: '#6B7280', fontWeight: '700' },
  achievementsHead: {
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  bigTitle: { color: '#111827', fontSize: 24, fontWeight: '900' },
  achievementsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, marginBottom: 14 },
  achievementCard: { width: '48.4%', backgroundColor: '#fff', borderRadius: 16, padding: 12 },
  achievementCardEarned: { backgroundColor: '#FBBF24' },
  achievementIcon: { marginBottom: 4 },
  achievementTitle: { color: '#1F2937', fontSize: 13, fontWeight: '900' },
  achievementTitleEarned: { color: '#fff' },
  achievementDesc: { color: '#64748B', fontSize: 11, marginTop: 4, fontWeight: '600' },
  achievementDescEarned: { color: '#FFFFFFE5' },
  historyRow: { backgroundColor: '#fff', borderRadius: 16, padding: 12, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  historyIcon: {
    height: 50,
    width: 50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center'
  },
  historyTitle: { color: '#111827', fontWeight: '800' },
  historyMeta: { color: '#6B7280', fontSize: 12, marginTop: 2, fontWeight: '600' },
  historyExercise: { color: '#6B7280', fontSize: 11, marginTop: 4 },
  historyDate: { color: '#9CA3AF', fontSize: 10, width: 82, textAlign: 'right', fontWeight: '700' },
  emptyText: { color: '#6B7280', fontWeight: '700', textAlign: 'center' },
});
