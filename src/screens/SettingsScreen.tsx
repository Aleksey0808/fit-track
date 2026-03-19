import React, { useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';

import EditProfileModal from '../components/modals/EditProfileModal';
import { useAppContext } from '../context/AppContext';
import type { RootStackParamList } from '../types/navigation';

type Props = StackScreenProps<RootStackParamList, 'Settings'>;

type SettingsItem = {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  control?: React.ReactNode;
};

export default function SettingsScreen({ navigation }: Props) {
  const { userData, updateProfile, updateSettings, resetOnboarding } = useAppContext();
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState(userData.profile);

  const handleSaveProfile = () => {
    updateProfile(profileData);
    setEditingProfile(false);
  };

  const settingsSections: Array<{ title: string; items: SettingsItem[] }> = [
    {
      title: 'Account',
      items: [
        {
          icon: '👤',
          label: 'Personal Information',
          value: userData.profile.name || 'Not set',
          onPress: () => setEditingProfile(true),
        },
      ],
    },
    {
      title: 'Legal',
      items: [
        { icon: '🛡️', label: 'Privacy Policy', onPress: () => Linking.openURL('https://feed-app.xyz/caspianresource-policy') },
      ],
    },
  ];

  return (
    <View style={styles.root}>
      <LinearGradient colors={['#6366F1', '#7C3AED']} style={styles.header}>
        <View style={styles.headerTop}>
          <Pressable onPress={() => navigation.goBack()} style={styles.backBtn}><Text style={styles.backText}>‹</Text></Pressable>
          <Text style={styles.headerTitle}>Settings</Text>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {settingsSections.map((section) => (
          <View key={section.title} style={styles.sectionWrap}>
            <Text style={styles.sectionName}>{section.title}</Text>
            <View style={styles.card}>
              {section.items.map((item, idx) => (
                <Pressable
                  key={item.label}
                  style={[styles.row, idx < section.items.length - 1 && styles.rowBorder]}
                  onPress={item.onPress}
                  disabled={!item.onPress}
                >
                  <LinearGradient colors={['#818CF8', '#A855F7']} style={styles.rowIcon}><Text style={styles.rowIconText}>{item.icon}</Text></LinearGradient>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.rowTitle}>{item.label}</Text>
                    {item.value ? <Text style={styles.rowValue}>{item.value}</Text> : null}
                  </View>
                  {item.control ? item.control : <Text style={styles.rowArrow}>›</Text>}
                </Pressable>
              ))}
            </View>
          </View>
        ))}

        <Pressable
          onPress={() => {
            resetOnboarding();
            navigation.replace('Onboarding');
          }}
          style={styles.restartBtn}
        >
          <Text style={styles.restartText}>Restart Onboarding</Text>
        </Pressable>
      </ScrollView>

      <EditProfileModal
        visible={editingProfile}
        profileData={profileData}
        onChange={setProfileData}
        onClose={() => setEditingProfile(false)}
        onSave={handleSaveProfile}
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
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
  },
  headerTop: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  backBtn: { width: 40, height: 40, borderRadius: 999, backgroundColor: '#FFFFFF33', alignItems: 'center', justifyContent: 'center' },
  backText: { color: '#fff', fontSize: 28, fontWeight: '900', lineHeight: 30 },
  headerTitle: { color: '#fff', fontSize: 30, fontWeight: '900' },
  content: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 20 },
  sectionWrap: { marginBottom: 18 },
  sectionName: { color: '#64748B', fontWeight: '800', fontSize: 12, marginBottom: 8, textTransform: 'uppercase' },
  card: { backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 12 },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  rowIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowIconText: { fontSize: 18 },
  rowTitle: { color: '#111827', fontWeight: '800' },
  rowValue: { color: '#6B7280', fontSize: 12, marginTop: 2, fontWeight: '600' },
  rowArrow: { color: '#94A3B8', fontSize: 22, fontWeight: '900' },
  restartBtn: { marginTop: 2, alignSelf: 'center', paddingVertical: 10, paddingHorizontal: 12 },
  restartText: { color: '#6366F1', fontWeight: '800' },
});
