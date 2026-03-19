import React from 'react';
import { Modal, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

type ProfileState = {
  name: string;
  weight: number;
  height: number;
  age: number;
};

type Props = {
  visible: boolean;
  profileData: ProfileState;
  onChange: (next: ProfileState) => void;
  onClose: () => void;
  onSave: () => void;
};

export default function EditProfileModal({ visible, profileData, onChange, onClose, onSave }: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>Edit Profile</Text>
          <TextInput
            value={profileData.name}
            onChangeText={(v) => onChange({ ...profileData, name: v })}
            placeholder="Name"
            placeholderTextColor="#94A3B8"
            style={styles.input}
          />
          <TextInput
            value={profileData.weight ? String(profileData.weight) : ''}
            onChangeText={(v) => onChange({ ...profileData, weight: Number(v) || 0 })}
            placeholder="Weight (kg)"
            placeholderTextColor="#94A3B8"
            keyboardType="number-pad"
            style={styles.input}
          />
          <TextInput
            value={profileData.height ? String(profileData.height) : ''}
            onChangeText={(v) => onChange({ ...profileData, height: Number(v) || 0 })}
            placeholder="Height (cm)"
            placeholderTextColor="#94A3B8"
            keyboardType="number-pad"
            style={styles.input}
          />
          <TextInput
            value={profileData.age ? String(profileData.age) : ''}
            onChangeText={(v) => onChange({ ...profileData, age: Number(v) || 0 })}
            placeholder="Age"
            placeholderTextColor="#94A3B8"
            keyboardType="number-pad"
            style={styles.input}
          />

          <View style={styles.modalBtns}>
            <Pressable onPress={onClose} style={styles.cancelBtn}><Text style={styles.cancelText}>Cancel</Text></Pressable>
            <Pressable onPress={onSave} style={styles.saveBtn}><Text style={styles.saveText}>Save</Text></Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: { flex: 1, backgroundColor: '#00000088', alignItems: 'center', justifyContent: 'center', padding: 18 },
  modalCard: { width: '100%', maxWidth: 420, backgroundColor: '#fff', borderRadius: 22, padding: 16 },
  modalTitle: { color: '#111827', fontSize: 23, fontWeight: '900', marginBottom: 12 },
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
  modalBtns: { flexDirection: 'row', gap: 10, marginTop: 4 },
  cancelBtn: { flex: 1, height: 46, borderRadius: 12, borderWidth: 1, borderColor: '#D1D5DB', alignItems: 'center', justifyContent: 'center' },
  cancelText: { color: '#374151', fontWeight: '800' },
  saveBtn: { flex: 1, height: 46, borderRadius: 12, backgroundColor: '#6366F1', alignItems: 'center', justifyContent: 'center' },
  saveText: { color: '#fff', fontWeight: '900' },
});
