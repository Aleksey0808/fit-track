import React, { useEffect, useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';

import { popularExercisesByType } from '../data/workout';
import AddExerciseModal from '../components/modals/AddExerciseModal';
import { useAppContext } from '../context/AppContext';
import type { Exercise } from '../types/app';
import type { RootStackParamList } from '../types/navigation';

type Props = StackScreenProps<RootStackParamList, 'WorkoutSession'>;

export default function WorkoutSessionScreen({ route, navigation }: Props) {
  const { workoutType } = route.params;
  const [isActive, setIsActive] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [newExercise, setNewExercise] = useState({ name: '', sets: 0, reps: 0 });
  const [showAddExercise, setShowAddExercise] = useState(false);

  const { addWorkout } = useAppContext();

  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [isActive]);

  const quick = useMemo(() => popularExercisesByType[workoutType] ?? popularExercisesByType.Quick, [workoutType]);

  const formatTime = (total: number) => {
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const addCustomExercise = () => {
    if (newExercise.name.trim() && newExercise.sets > 0 && newExercise.reps > 0) {
      setExercises((prev) => [...prev, { ...newExercise, name: newExercise.name.trim() }]);
      setNewExercise({ name: '', sets: 0, reps: 0 });
      setShowAddExercise(false);
    }
  };

  const handleFinish = () => {
    const duration = Math.max(1, Math.floor(seconds / 60));
    const calories = Math.max(1, Math.round(duration * 7));

    addWorkout({
      type: workoutType,
      duration,
      calories,
      date: new Date().toISOString(),
      exercises: exercises.length ? exercises : undefined,
    });

    navigation.replace('Dashboard');
  };

  return (
    <View style={styles.root}>
      <LinearGradient colors={['#06B6D4', '#2563EB']} style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>{workoutType} Workout</Text>
          <Pressable style={styles.closeBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
        </View>

        <View style={styles.timerCard}>
          <Text style={styles.timerValue}>{formatTime(seconds)}</Text>
          <Text style={styles.timerSub}>{Math.round((seconds / 60) * 7)} calories burned</Text>

          <View style={styles.controls}>
            <Pressable onPress={() => setIsActive((v) => !v)} style={[styles.roundBtn, isActive ? styles.pause : styles.play]}>
              <Text style={styles.roundBtnText}>{isActive ? '⏸' : '▶'}</Text>
            </Pressable>
            {seconds > 0 ? (
              <Pressable onPress={handleFinish} style={[styles.roundBtn, styles.stop]}>
                <Text style={styles.roundBtnText}>⏹</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Exercise Log</Text>
          <Pressable style={styles.addSmallBtn} onPress={() => setShowAddExercise(true)}>
            <Text style={styles.addSmallText}>＋</Text>
          </Pressable>
        </View>

        {exercises.length === 0 ? (
          <View style={styles.emptyCard}><Text style={styles.emptyText}>No exercises logged yet. Add exercises to track your workout!</Text></View>
        ) : (
          exercises.map((exercise, index) => (
            <View key={`${exercise.name}-${index}`} style={styles.exerciseRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.exerciseName}>{exercise.name}</Text>
                <Text style={styles.exerciseMeta}>{exercise.sets} sets × {exercise.reps} reps</Text>
              </View>
              <Pressable onPress={() => setExercises((prev) => prev.filter((_, i) => i !== index))}>
                <Image source={require('../../assets/icons/delete.png')} />
              </Pressable>
            </View>
          ))
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 18 }}>
          <Image source={require('../../assets/icons/lightning.png')} />
          <Text style={styles.sectionTitle}>Quick Add Popular Exercises</Text>
        </View>
        <View style={styles.quickGrid}>
          {quick.map((exercise, index) => (
            <Pressable key={`${exercise.name}-${index}`} onPress={() => setExercises((prev) => [...prev, exercise])}>
              <LinearGradient colors={['#A855F7', '#EC4899']} style={styles.quickCard}>
                <Text style={styles.quickName}>{exercise.name}</Text>
                <Text style={styles.quickMeta}>{exercise.sets} × {exercise.reps}</Text>
              </LinearGradient>
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <AddExerciseModal
        visible={showAddExercise}
        workoutType={workoutType}
        quickExercises={quick}
        newExercise={newExercise}
        onChangeNewExercise={setNewExercise}
        onClose={() => setShowAddExercise(false)}
        onAddCustom={addCustomExercise}
        onQuickAdd={(exercise) => {
          setExercises((prev) => [...prev, exercise]);
          setShowAddExercise(false);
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
    paddingBottom: 20,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: '900' },
  closeBtn: { width: 40, height: 40, borderRadius: 999, backgroundColor: '#FFFFFF2D', alignItems: 'center', justifyContent: 'center' },
  closeText: { color: '#fff', fontWeight: '900', fontSize: 20 },
  timerCard: { backgroundColor: '#FFFFFFF2', borderRadius: 24, padding: 20, alignItems: 'center' },
  timerValue: { color: '#1F2937', fontSize: 54, fontWeight: '900' },
  timerSub: { color: '#6B7280', fontWeight: '700', marginTop: 4, marginBottom: 14 },
  controls: { flexDirection: 'row', gap: 14 },
  roundBtn: { width: 62, height: 62, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  play: { backgroundColor: '#22C55E' },
  pause: { backgroundColor: '#F97316' },
  stop: { backgroundColor: '#EF4444' },
  roundBtnText: { color: '#fff', fontSize: 25 },
  content: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 40 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { color: '#111827', fontSize: 22, fontWeight: '900' },
  addSmallBtn: { width: 40, height: 40, borderRadius: 999, backgroundColor: '#06B6D4', alignItems: 'center', justifyContent: 'center' },
  addSmallText: { color: '#fff', fontSize: 24, fontWeight: '900', lineHeight: 24 },
  emptyCard: { backgroundColor: '#fff', borderRadius: 18, padding: 18, alignItems: 'center' },
  emptyText: { color: '#6B7280', fontWeight: '700', textAlign: 'center' },
  exerciseRow: { backgroundColor: '#fff', borderRadius: 16, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  exerciseName: { color: '#1F2937', fontWeight: '800', fontSize: 15 },
  exerciseMeta: { color: '#6B7280', fontWeight: '600', marginTop: 2 },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, marginTop: 10 },
  quickCard: { width: 164, borderRadius: 12, padding: 12 },
  quickName: { color: '#fff', fontSize: 14, fontWeight: '800' },
  quickMeta: { color: '#FFFFFFCC', fontSize: 12, fontWeight: '600', marginTop: 4 },
});
