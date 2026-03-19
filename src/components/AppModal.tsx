import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import Card from './Card';

type Props = {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export default function AppModal({ visible, onClose, children }: Props) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />
        <Card style={styles.content}>
          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        </Card>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(15, 23, 42, 0.45)',
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    width: '100%',
    maxWidth: 420,
    maxHeight: '85%',
    zIndex: 5,
    elevation: 5,
  },
});
