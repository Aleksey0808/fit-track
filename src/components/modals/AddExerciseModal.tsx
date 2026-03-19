import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import type { Exercise } from '../../types/app';

type NewExerciseState = {
  name: string;
  sets: number;
  reps: number;
};

type Props = {
  visible: boolean;
  workoutType: string;
  quickExercises: Exercise[];
  newExercise: NewExerciseState;
  onChangeNewExercise: (next: NewExerciseState) => void;
  onClose: () => void;
  onAddCustom: () => void;
  onQuickAdd: (exercise: Exercise) => void;
};

export default function AddExerciseModal({
  visible,
  quickExercises,
  newExercise,
  onChangeNewExercise,
  onClose,
  onAddCustom,
  onQuickAdd,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <View style={styles.modalTop}>
            <Text style={styles.modalTitle}>Add Exercise</Text>
            <Pressable onPress={onClose} style={styles.modalClose}><Text style={styles.modalCloseText}>✕</Text></Pressable>
          </View>

          <TextInput
            value={newExercise.name}
            onChangeText={(v) => onChangeNewExercise({ ...newExercise, name: v })}
            placeholder="Exercise name"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
          <View style={styles.inputRow}>
            <TextInput
              value={newExercise.sets ? String(newExercise.sets) : ''}
              onChangeText={(v) => onChangeNewExercise({ ...newExercise, sets: Number(v) || 0 })}
              placeholder="Sets"
              placeholderTextColor="#94A3B8"
              keyboardType="number-pad"
              style={[styles.input, styles.inputHalf]}
            />
            <TextInput
              value={newExercise.reps ? String(newExercise.reps) : ''}
              onChangeText={(v) => onChangeNewExercise({ ...newExercise, reps: Number(v) || 0 })}
              placeholder="Reps"
              placeholderTextColor="#94A3B8"
              keyboardType="number-pad"
              style={[styles.input, styles.inputHalf]}
            />
          </View>
          <Pressable onPress={onAddCustom}>
            <LinearGradient colors={['#06B6D4', '#2563EB']} style={styles.modalAddBtn}>
              <Text style={styles.modalAddText}>Add Custom Exercise</Text>
            </LinearGradient>
          </Pressable>

          <View style={styles.divider} />
          <Text style={styles.quickLabel}>Or Quick Add</Text>
          <ScrollView style={{ maxHeight: 220 }} showsVerticalScrollIndicator={false}>
            {quickExercises.map((exercise, index) => (
              <Pressable
                key={`${exercise.name}-${index}`}
                onPress={() => onQuickAdd(exercise)}
              >
                <LinearGradient colors={['#A855F7', '#EC4899']} style={styles.quickModalRow}>
                  <View>
                    <Text style={styles.quickModalTitle}>{exercise.name}</Text>
                    <Text style={styles.quickModalSub}>{exercise.sets} sets × {exercise.reps} reps</Text>
                  </View>
                  <Text style={styles.quickModalPlus}>＋</Text>
                </LinearGradient>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: '#00000088', alignItems: 'center', justifyContent: 'center', padding: 18 },
  modalCard: { width: '100%', maxWidth: 420, backgroundColor: '#fff', borderRadius: 22, padding: 16, maxHeight: '84%' },
  modalTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  modalTitle: { color: '#111827', fontSize: 22, fontWeight: '900' },
  modalClose: { width: 34, height: 34, borderRadius: 999, backgroundColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center' },
  modalCloseText: { color: '#111827', fontWeight: '900', fontSize: 16 },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 12,
    height: 46,
    paddingHorizontal: 12,
    color: '#111827',
    fontWeight: '600',
    marginBottom: 10,
  },
  inputRow: { flexDirection: 'row', gap: 10 },
  inputHalf: { flex: 1 },
  modalAddBtn: { height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  modalAddText: { color: '#fff', fontWeight: '800', fontSize: 15 },
  divider: { height: 1, backgroundColor: '#E5E7EB', marginVertical: 12 },
  quickLabel: { color: '#6B7280', fontWeight: '700', marginBottom: 8 },
  quickModalRow: { borderRadius: 12, padding: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  quickModalTitle: { color: '#fff', fontWeight: '800' },
  quickModalSub: { color: '#FFFFFFCC', fontSize: 12, marginTop: 3 },
  quickModalPlus: { color: '#fff', fontSize: 22, fontWeight: '900' },
});
