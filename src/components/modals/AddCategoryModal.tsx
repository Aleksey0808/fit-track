import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  Image,
  type ImageSourcePropType,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

import type { WorkoutIconName } from '../../types/app';

type ColorKey =
  | 'redPink'
  | 'orangeRed'
  | 'yellowOrange'
  | 'greenTeal'
  | 'cyanBlue'
  | 'bluePurple'
  | 'purplePink'
  | 'indigoPurple';

type CategoryDraft = {
  name: string;
  icon: WorkoutIconName;
  color: ColorKey;
};

type Props = {
  visible: boolean;
  draft: CategoryDraft;
  iconOptions: { name: string; value: WorkoutIconName; symbol: ImageSourcePropType }[];
  colorOptions: { name: string; value: ColorKey; from: string; to: string }[];
  selectedColor: { name: string; value: ColorKey; from: string; to: string };
  getIconSymbol: (name: WorkoutIconName) => ImageSourcePropType;
  onChange: (next: CategoryDraft) => void;
  onClose: () => void;
  onAdd: () => void;
  onReset: () => void;
};

export default function AddCategoryModal({
  visible,
  draft,
  iconOptions,
  colorOptions,
  selectedColor,
  getIconSymbol,
  onChange,
  onClose,
  onAdd,
  onReset,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Add New Category</Text>

          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <Text style={styles.label}>Category Name</Text>
            <TextInput
              value={draft.name}
              onChangeText={(v) => onChange({ ...draft, name: v })}
              placeholder="e.g., Yoga, Running, Swimming"
              placeholderTextColor="#94A3B8"
              style={styles.input}
              autoFocus
            />

            <Text style={[styles.label, { marginTop: 14 }]}>Choose Icon</Text>
            <View style={styles.iconsGrid}>
              {iconOptions.map((i) => {
                const selected = draft.icon === i.value;
                return (
                  <Pressable
                    key={i.value}
                    onPress={() => onChange({ ...draft, icon: i.value })}
                    style={[styles.iconPick, selected && styles.iconPickSelected]}
                  >
                    <Image source={i.symbol} style={[styles.iconPickImage, selected && styles.iconPickImageSelected]} />
                  </Pressable>
                );
              })}
            </View>

            <Text style={[styles.label, { marginTop: 14 }]}>Choose Color</Text>
            <View style={styles.colorsGrid}>
              {colorOptions.map((c) => {
                const selected = draft.color === c.value;
                return (
                  <Pressable
                    key={c.value}
                    onPress={() => onChange({ ...draft, color: c.value })}
                    style={[styles.colorPick, selected && styles.colorPickSelected]}
                  >
                    <LinearGradient colors={[c.from, c.to]} style={styles.colorBar} />
                    <Text style={styles.colorName}>{c.name}</Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.previewBox}>
              <Text style={styles.previewLabel}>Preview:</Text>
              <View style={styles.previewRow}>
                <LinearGradient colors={[selectedColor.from, selectedColor.to]} style={styles.previewIcon}>
                  <Image source={getIconSymbol(draft.icon)} style={styles.previewIconImage} />
                </LinearGradient>
                <Text style={styles.previewName} numberOfLines={1}>
                  {draft.name.trim() ? draft.name : 'Category Name'}
                </Text>
              </View>
            </View>

            <View style={styles.modalBtns}>
              <Pressable
                onPress={() => {
                  onClose();
                  onReset();
                }}
                style={styles.cancelBtn}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>

              <Pressable
                onPress={onAdd}
                disabled={!draft.name.trim()}
                style={[styles.addBtn, !draft.name.trim() && { opacity: 0.5 }]}
              >
                <LinearGradient colors={['#F97316', '#EC4899']} style={styles.addBtnGrad}>
                  <Text style={styles.addText}>Add Category</Text>
                </LinearGradient>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000080',
    padding: 18,
    justifyContent: 'center',
  },
  modalCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 16,
    maxHeight: '82%',
  },
  modalTitle: { fontSize: 18, fontWeight: '900', color: '#111827', marginBottom: 12 },
  label: { fontSize: 12, fontWeight: '800', color: '#374151', marginBottom: 8 },
  input: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#111827',
    fontWeight: '700',
  },
  iconsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  iconPick: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPickSelected: {
    backgroundColor: '#F97316',
    transform: [{ scale: 1.02 }],
  },
  iconPickImage: { width: 24, height: 24, tintColor: '#111827' },
  iconPickImageSelected: { tintColor: '#fff' },
  colorsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  colorPick: {
    width: '48%',
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  colorPickSelected: {
    borderColor: '#F97316',
    borderWidth: 2,
  },
  colorBar: { width: '100%', height: 26, borderRadius: 10, marginBottom: 6 },
  colorName: { fontSize: 11, color: '#475569', fontWeight: '700' },
  previewBox: {
    marginTop: 14,
    backgroundColor: '#F8FAFC',
    borderRadius: 18,
    padding: 12,
  },
  previewLabel: { fontSize: 12, color: '#64748B', fontWeight: '800', marginBottom: 10 },
  previewRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  previewIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previewIconImage: { width: 24, height: 24, tintColor: '#fff' },
  previewName: { flex: 1, fontSize: 15, fontWeight: '900', color: '#111827' },
  modalBtns: { flexDirection: 'row', gap: 10, marginTop: 14, paddingBottom: 6 },
  cancelBtn: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelText: { color: '#374151', fontWeight: '900' },
  addBtn: { flex: 1, height: 48, borderRadius: 14, overflow: 'hidden' },
  addBtnGrad: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  addText: { color: '#fff', fontWeight: '900' },
});
