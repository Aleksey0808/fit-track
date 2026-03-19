import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View, Image } from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import LinearGradient from 'react-native-linear-gradient';

import { useAppContext } from '../context/AppContext';
import type { RootStackParamList } from '../types/navigation';

type Props = StackScreenProps<RootStackParamList, 'Onboarding'>;

const steps = [
  {
    title: 'Track Your Workouts',
    description: 'Log every workout with ease.',
    icon: require('../../assets/welcome/img2.png'),
    colors: ['#22D3EE', '#3B82F6'],
  },
  {
    title: 'Personalized Goals',
    description: 'Set goals, track progress, and stay motivated.',
    icon: require('../../assets/welcome/img3.png'),
    colors: ['#3B82F6', '#A855F7'],
  },
  {
    title: 'See Your Progress',
    description: 'Visualize your progress and crush your goals.',
    icon: require('../../assets/welcome/img4.png'),
    colors: ['#A855F7', '#34D399'],
  },
] as const;

export default function OnboardingScreen({ navigation }: Props) {
  const [index, setIndex] = useState(0);
  const [userName, setUserName] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);
  const { updateProfile, completeOnboarding } = useAppContext();

  const current = useMemo(() => steps[index], [index]);

  const handleComplete = () => {
    if (userName.trim()) {
      updateProfile({ name: userName.trim() });
    }
    completeOnboarding();
    navigation.replace('Dashboard');
  };

  if (showNameInput) {
    return (
      <LinearGradient colors={['#34D399', '#14B8A6']} style={styles.full}>
        <View style={styles.centerWrap}>
          <View style={styles.nameCard}>
            <Text style={styles.nameTitle}>What's your name?</Text>
            <Text style={styles.nameSubtitle}>Let's personalize your experience</Text>
            <TextInput
              value={userName}
              onChangeText={setUserName}
              placeholder="Enter your name"
              placeholderTextColor="#94A3B8"
              style={styles.nameInput}
              autoFocus
            />
            <Pressable
              onPress={handleComplete}
              disabled={!userName.trim()}
              style={[styles.mainButton, !userName.trim() && styles.mainButtonDisabled]}
            >
              <Text style={styles.mainButtonText}>Get Started</Text>
            </Pressable>
          </View>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={current.colors as unknown as string[]} style={styles.full}>
      <View style={styles.container}>
        <Pressable style={styles.skipBtn} onPress={handleComplete}>
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>

        <View style={styles.contentWrap}>
          <View style={styles.outerCircle}>
            <View style={styles.innerCircle}>
              <Image style={styles.heroIcon} source={current.icon} />
            </View>
          </View>

          <View style={styles.textWrap}>
            <Text style={styles.title}>{current.title}</Text>
            <Text style={styles.description}>{current.description}</Text>
          </View>
        </View>

        <View style={styles.bottomWrap}>
          <View style={styles.indicators}>
            {steps.map((_, stepIndex) => (
              <View
                key={stepIndex}
                style={[styles.indicator, index === stepIndex && styles.indicatorActive]}
              />
            ))}
          </View>

          <Pressable
            onPress={() => {
              if (index < steps.length - 1) {
                setIndex((prev) => prev + 1);
              } else {
                setShowNameInput(true);
              }
            }}
            style={styles.nextButton}
          >
            <Text style={styles.nextButtonText}>{index === steps.length - 1 ? 'Get Started' : 'Next'}</Text>
            <Text style={styles.nextArrow}>›</Text>
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  full: { flex: 1 },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 54,
    paddingBottom: 32,
    justifyContent: 'space-between',
  },
  skipBtn: {
    alignSelf: 'flex-end',
    paddingHorizontal: 4,
    paddingVertical: 6,
  },
  skipText: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 14,
    fontWeight: '700',
  },
  contentWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 28,
  },
  outerCircle: {

  },
  innerCircle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIcon: {},
  textWrap: { alignItems: 'center' },
  title: {
    color: '#fff',
    fontSize: 33,
    fontWeight: '900',
    textAlign: 'center',
  },
  description: {
    marginTop: 12,
    color: 'rgba(255,255,255,0.92)',
    fontSize: 18,
    lineHeight: 25,
    textAlign: 'center',
  },
  bottomWrap: { gap: 18 },
  indicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  indicatorActive: {
    width: 32,
    backgroundColor: '#fff',
  },
  nextButton: {
    height: 56,
    borderRadius: 18,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 4,
    marginBottom: 40
  },
  nextButtonText: {
    color: '#0EA5E9',
    fontSize: 18,
    fontWeight: '800',
  },
  nextArrow: {
    color: '#0EA5E9',
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 24,
  },
  centerWrap: {
    flex: 1,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nameCard: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 24,
    padding: 24,
  },
  nameTitle: {
    color: '#1F2937',
    fontSize: 28,
    fontWeight: '900',
    textAlign: 'center',
  },
  nameSubtitle: {
    marginTop: 6,
    color: '#6B7280',
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 16,
  },
  nameInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 14,
    height: 52,
    paddingHorizontal: 14,
    color: '#111827',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  mainButton: {
    height: 52,
    borderRadius: 16,
    backgroundColor: '#14B8A6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mainButtonDisabled: {
    opacity: 0.45,
  },
  mainButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '900',
  },
});
