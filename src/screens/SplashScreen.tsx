import React, { useEffect, useMemo, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Animated,
  Easing
} from "react-native";
import * as Updates from "expo-updates";
import LinearGradient from 'react-native-linear-gradient';
import LoadingDots from "react-native-loading-dots";

import { useAppContext } from '../context/AppContext';
import type { RootStackParamList } from '../types/navigation';
import type { StackScreenProps } from '@react-navigation/stack';

type Props = StackScreenProps<RootStackParamList, 'Splash'>;

type DataMap = Record<string, unknown>;

export default function SplashScreen({ navigation }: Props) {
  const { userData } = useAppContext();
  const pulse = useRef(new Animated.Value(1)).current;

  async function updatetext() {
    const res = await Updates.checkForUpdateAsync();
    if (res.isAvailable) {
      await Updates.fetchUpdateAsync();
      await Updates.reloadAsync();
    }
  }

  useEffect(() => {
    updatetext();
  }, []);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.08,
          duration: 900,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
          easing: Easing.inOut(Easing.ease),
        }),
      ]),
    ).start();

    const timer = setTimeout(() => {
      if (userData.hasCompletedOnboarding) navigation.navigate('Dashboard');
      else navigation.navigate('Onboarding');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation, pulse]);

  return (
    <LinearGradient colors={['#22D3EE', '#3B82F6', '#34D399']} style={styles.root}>
      <Animated.View style={[styles.logoWrap, { transform: [{ scale: pulse }] }]}>
        <Image style={styles.logo} source={require('../../assets/welcome/img1.png')} />
      </Animated.View>
      <Text style={styles.title}>FitTrack</Text>
      <Text style={styles.subtitle}>Track your fitness, elevate your life.</Text>

      <View style={styles.dots}>
        <LoadingDots
          dots={3}
          gap={10}
          colors={["#fff", "#ade1ff", "#9bc3ff"]}
          borderRadius={100}
        />
      </View>
    </LinearGradient>
  );
};


const styles = StyleSheet.create({
  root: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logoWrap: {

  },
  logo: {

  },
  title: { color: '#fff', fontSize: 52, fontWeight: '900' },
  subtitle: { marginTop: 8, color: 'rgba(255,255,255,0.92)', fontSize: 18, fontWeight: '600', textAlign: 'center' },
  dots: { position: 'absolute', bottom: 72, flexDirection: 'row', gap: 8 },
});
