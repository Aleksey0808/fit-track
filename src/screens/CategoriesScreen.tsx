import React, { useMemo, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
  Image,
  type ImageSourcePropType,
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import AddCategoryModal from '../components/modals/AddCategoryModal';
import { useAppContext } from '../context/AppContext';
import type { WorkoutIconName } from '../types/app';
import type { RootStackParamList } from '../types/navigation';
import { iconOptions } from '../utils/iconFor';

type Props = StackScreenProps<RootStackParamList, 'Categories'>;

type ColorKey =
  | 'redPink'
  | 'orangeRed'
  | 'yellowOrange'
  | 'greenTeal'
  | 'cyanBlue'
  | 'bluePurple'
  | 'purplePink'
  | 'indigoPurple';

const colorOptions: { name: string; value: ColorKey; from: string; to: string }[] = [
  { name: 'Red-Pink', value: 'redPink', from: '#F87171', to: '#EC4899' },
  { name: 'Orange-Red', value: 'orangeRed', from: '#FB923C', to: '#EF4444' },
  { name: 'Yellow-Orange', value: 'yellowOrange', from: '#FACC15', to: '#FB923C' },
  { name: 'Green-Teal', value: 'greenTeal', from: '#34D399', to: '#14B8A6' },
  { name: 'Cyan-Blue', value: 'cyanBlue', from: '#22D3EE', to: '#3B82F6' },
  { name: 'Blue-Purple', value: 'bluePurple', from: '#3B82F6', to: '#A855F7' },
  { name: 'Purple-Pink', value: 'purplePink', from: '#A855F7', to: '#EC4899' },
  { name: 'Indigo-Purple', value: 'indigoPurple', from: '#6366F1', to: '#7C3AED' },
];

const resolveGradient = (value?: string) => {
  const normalized = value?.trim().toLowerCase();
  if (!normalized) return colorOptions[0];

  const found = colorOptions.find((item) => item.value.toLowerCase() === normalized);
  if (found) return found;

  const legacyColorToGradient: Record<string, ColorKey> = {
    '#ef4444': 'redPink',
    '#f87171': 'redPink',
    '#f97316': 'orangeRed',
    '#fb923c': 'orangeRed',
    '#facc15': 'yellowOrange',
    '#22c55e': 'greenTeal',
    '#34d399': 'greenTeal',
    '#14b8a6': 'greenTeal',
    '#06b6d4': 'cyanBlue',
    '#22d3ee': 'cyanBlue',
    '#3b82f6': 'cyanBlue',
    '#8b5cf6': 'bluePurple',
    '#a855f7': 'bluePurple',
    '#ec4899': 'purplePink',
    '#6366f1': 'indigoPurple',
    '#7c3aed': 'indigoPurple',
  };

  const mappedKey = legacyColorToGradient[normalized];
  if (mappedKey) {
    const mapped = colorOptions.find((item) => item.value === mappedKey);
    if (mapped) return mapped;
  }

  if (normalized.includes('red')) return colorOptions[0];
  if (normalized.includes('orange')) return colorOptions[1];
  if (normalized.includes('yellow')) return colorOptions[2];
  if (normalized.includes('green') || normalized.includes('teal')) return colorOptions[3];
  if (normalized.includes('cyan')) return colorOptions[4];
  if (normalized.includes('blue') && normalized.includes('purple')) return colorOptions[5];
  if (normalized.includes('purple') && normalized.includes('pink')) return colorOptions[6];

  return colorOptions[0];
};

const getIconSymbol = (name: WorkoutIconName): ImageSourcePropType => {
  return iconOptions.find((item) => item.value === name)?.symbol ?? require('../../assets/icons/1.png');
};

const DEFAULT_CATEGORY = {
  name: '',
  icon: 'heart' as WorkoutIconName,
  color: 'redPink' as ColorKey,
};

export default function CategoriesScreen({ navigation }: Props) {
  const { userData, addWorkoutCategory, deleteWorkoutCategory } = useAppContext();

  const [showAddModal, setShowAddModal] = useState(false);
  const [newCategory, setNewCategory] = useState(DEFAULT_CATEGORY);

  const selectedColor = useMemo(() => resolveGradient(newCategory.color), [newCategory.color]);

  const handleAddCategory = () => {
    const name = newCategory.name.trim();
    if (!name) return;

    addWorkoutCategory({
      name,
      icon: newCategory.icon,
      color: newCategory.color,
    });

    setNewCategory(DEFAULT_CATEGORY);
    setShowAddModal(false);
  };

  const handleDeleteCategory = (id: string) => {
    Alert.alert('Delete category', 'Are you sure you want to delete this category?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteWorkoutCategory(id),
      },
    ]);
  };

  return (
    <View style={styles.root}>

      <LinearGradient colors={['#F97316', '#EC4899']} style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>‹</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Workout Categories</Text>
        </View>

        <Pressable onPress={() => setShowAddModal(true)} style={styles.addMainBtn}>
          <Text style={styles.addMainIcon}>+</Text>
          <Text style={styles.addMainText}>Add New Category</Text>
        </Pressable>
      </LinearGradient>
      <SafeAreaView style={styles.safe}>
        <View style={styles.listWrap}>
          {userData.workoutCategories.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>No categories yet. Add your first category!</Text>
            </View>
          ) : (
            <FlatList
              data={userData.workoutCategories}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.list}
              renderItem={({ item }) => {
                const grad = resolveGradient(item.color);
                return (
                  <View style={styles.card}>
                    <View style={[styles.iconBox, { backgroundColor: grad.to }]}>
                      <Image style={styles.iconSymbol} source={getIconSymbol(item.icon)} />
                    </View>

                    <View style={styles.cardText}>
                      <Text style={styles.cardTitle} numberOfLines={1}>{item.name}</Text>
                      <Text style={styles.cardSub}>{item.icon}</Text>
                    </View>

                    <Pressable onPress={() => handleDeleteCategory(item.id)} style={styles.trashBtn}>
                      <Image source={require('../../assets/icons/delete.png')} />
                    </Pressable>
                  </View>
                );
              }}
            />
          )}
        </View>

        <AddCategoryModal
          visible={showAddModal}
          draft={newCategory}
          iconOptions={iconOptions}
          colorOptions={colorOptions}
          selectedColor={selectedColor}
          getIconSymbol={getIconSymbol}
          onChange={setNewCategory}
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddCategory}
          onReset={() => setNewCategory(DEFAULT_CATEGORY)}
        />
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#F8FAFC' },
  safe: { flex: 1 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 18,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 999,
    backgroundColor: '#FFFFFF2A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: { color: '#fff', fontSize: 28, fontWeight: '900', lineHeight: 30 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '900', marginTop: 100 },
  addMainBtn: {
    height: 52,
    borderRadius: 18,
    backgroundColor: '#FFFFFFF2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  addMainIcon: { color: '#F97316', fontSize: 22, fontWeight: '800', lineHeight: 24 },
  addMainText: { color: '#F97316', fontSize: 15, fontWeight: '800' },
  listWrap: { flex: 1, paddingHorizontal: 16, marginTop: -40 },
  list: { paddingBottom: 20, gap: 10 },
  empty: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 18,
    alignItems: 'center',
  },
  emptyText: { color: '#64748B', fontWeight: '700' },
  card: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSymbol: { tintColor: '#fff' },
  cardText: { flex: 1, minWidth: 0 },
  cardTitle: { fontSize: 16, fontWeight: '900', color: '#111827' },
  cardSub: { marginTop: 2, fontSize: 12, color: '#6B7280', fontWeight: '700' },
  trashBtn: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: '#FEE2E2',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
