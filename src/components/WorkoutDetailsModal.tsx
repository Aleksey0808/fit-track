import React from 'react';
import { Pressable, StyleSheet, Text, View, Image } from 'react-native';

import type { Workout } from '../types/app';
import { formatDateTime } from '../utils/date';
import { colors } from '../utils/colors';
import AppModal from './AppModal';
import Card from './Card';
import PrimaryButton from './PrimaryButton';
import { iconFor, colorFor } from '../utils/iconFor';

type Props = {
  workout: Workout | null;
  onClose: () => void;
  onDelete?: (id: string) => void;
};

export default function WorkoutDetailsModal({ workout, onClose, onDelete }: Props) {
  console.log(workout)
  if (!workout) {
    return null;
  }

  return (
    <AppModal visible={Boolean(workout)} onClose={onClose}>
      <Text style={styles.title}>Workout details</Text>

      <Card style={[styles.infoCard, { backgroundColor: colorFor(workout.type) }]}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 20 }}>
          <Image style={{ tintColor: '#fff' }} source={iconFor(workout.type)} />
          <View>
            <Text style={styles.type}>Workout type</Text>
            <Text style={[styles.type, { fontSize: 20, fontWeight: 900 }]}>{workout.type}</Text>
          </View>
        </View>
      </Card>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, justifyContent: 'space-between' }}>
        <View style={styles.card}>
          <Image source={require('../../assets/icons/fire.png')} />
          <Text style={[styles.meta, { fontSize: 20, fontWeight: 900 }]}>{workout.calories}</Text>
          <Text style={styles.meta}>Calories Burned</Text>
        </View>
        <View style={styles.card}>
          <Image source={require('../../assets/icons/time.png')} />
          <Text style={[styles.meta, { fontSize: 20, fontWeight: 900 }]}>{workout.duration}</Text>
          <Text style={styles.meta}>Minutes</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Completed on</Text>
      <View style={styles.exerciseRow}>
        <Text style={styles.exerciseName}>{formatDateTime(workout.date)}</Text>
      </View>


      <View style={styles.actions}>
        {onDelete ? (
          <Pressable onPress={() => onDelete(workout.id)}>
            <Text style={styles.delete}>Delete workout</Text>
          </Pressable>
        ) : null}
        <PrimaryButton label="Close" onPress={onClose} />
      </View>
    </AppModal>
  );
}

const styles = StyleSheet.create({
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 12,
  },
  infoCard: {
    marginBottom: 10,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    padding: 10,
    flex: 2,
    // width: '100%'
  },
  type: {
    color: colors.textWhite,
    fontWeight: '700',
    fontSize: 14,
  },
  meta: {
    marginTop: 4,
    color: colors.textMuted,
    fontSize: 13,
  },
  sectionTitle: {
    color: colors.text,
    fontWeight: '700',
    marginTop: 8,
    marginBottom: 8,
  },
  exerciseRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  exerciseName: {
    color: colors.text,
    flex: 1,
    paddingRight: 8,
  },
  exerciseMeta: {
    color: colors.textMuted,
    fontWeight: '600',
  },
  empty: {
    color: colors.textMuted,
    marginBottom: 8,
  },
  actions: {
    marginTop: 12,
    gap: 8,
  },
  delete: {
    color: colors.danger,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 6,
  },
});
