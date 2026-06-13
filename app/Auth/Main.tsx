import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Animated, {
  FadeInDown,
  FadeInRight,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ColorContext';

const { width } = Dimensions.get('window');

// --- 3D Animated Floating Background Component ---
const FloatingIcon = ({ emoji, top, left, right, delay, size = 40, opacity = 0.08 }: any) => {
  const translateY = useSharedValue(0);
  const rotate = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(delay, withRepeat(
      withSequence(withTiming(-20, { duration: 3000 }), withTiming(0, { duration: 3000 })),
      -1, true
    ));
    rotate.value = withDelay(delay, withRepeat(
      withSequence(withTiming(10, { duration: 2500 }), withTiming(-10, { duration: 2500 })),
      -1, true
    ));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { rotate: `${rotate.value}deg` }
    ],
  }));

  return (
    <Animated.View style={[{ position: 'absolute', top, left, right, opacity }, animatedStyle]}>
      <Text style={{ fontSize: size }}>{emoji}</Text>
    </Animated.View>
  );
};

// --- Modern 3D Interactive Card ---
const ModernCard = ({ children, style }: any) => {
  const scale = useSharedValue(1);
  const rotateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { scale: scale.value },
      { rotateX: `${rotateX.value}deg` }
    ],
  }));

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={() => {
        scale.value = withSpring(0.96);
        rotateX.value = withSpring(5);
      }}
      onPressOut={() => {
        scale.value = withSpring(1);
        rotateX.value = withSpring(0);
      }}
    >
      <Animated.View style={[style, animatedStyle]}>
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};

export default function Main() {
  const router = useRouter();
  const { theme } = useTheme();
  const isDark = theme.mode === 'dark';

  const glassStyle = {
    backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.7)',
    borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.05)',
    borderWidth: 1,
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]}>
      
      {/* Background Decor */}
      <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
        <FloatingIcon emoji="🍕" top="10%" left="10%" delay={0} size={60} opacity={0.1} />
        <FloatingIcon emoji="🍣" top="40%" right="5%" delay={800} size={50} opacity={0.1} />
        <FloatingIcon emoji="🍔" top="70%" left="15%" delay={1500} size={55} opacity={0.1} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.container}>
          
          {/* Header */}
          <Animated.View entering={FadeInDown.springify()} style={styles.header}>
            <View style={[styles.logoBox, { backgroundColor: theme.primary }]}>
              <Text style={styles.logoEmoji}>🍜</Text>
            </View>
            <Text style={[styles.logoText, { color: theme.text }]}>FeastFlow</Text>
          </Animated.View>

          {/* Hero Typography */}
          <Animated.View entering={FadeInDown.delay(200).springify()}>
            <Text style={[styles.heroText, { color: theme.text }]}>The future of{'\n'}
              <Text style={{ color: theme.primary, fontStyle: 'italic' }}>fast food.</Text>
            </Text>
          </Animated.View>

          {/* Featured Cards (3D Effect) */}
          <Animated.View entering={FadeInRight.delay(400)} style={styles.cardRow}>
            <ModernCard style={[styles.glassCard, glassStyle]}>
              <Text style={styles.cardEmoji}>🚀</Text>
              <Text style={[styles.cardTitle, { color: theme.text }]}>Fastest</Text>
              <Text style={[styles.cardSub, { color: theme.textSecondary }]}>Sub 20m</Text>
            </ModernCard>

            <ModernCard style={[styles.glassCard, glassStyle]}>
              <Text style={styles.cardEmoji}>💎</Text>
              <Text style={[styles.cardTitle, { color: theme.text }]}>Premium</Text>
              <Text style={[styles.cardSub, { color: theme.textSecondary }]}>Top Rated</Text>
            </ModernCard>
          </Animated.View>

          {/* Social Proof */}
          <View style={styles.socialContainer}>
             <Text style={[styles.socialText, { color: theme.textSecondary }]}>Joined by 2M+ users</Text>
             <View style={styles.avatarStack}>
                {['#FF6B35', '#FFB800', '#4895EF', '#4CC9F0'].map((color, i) => (
                  <View key={i} style={[styles.miniAvatar, { backgroundColor: color, marginLeft: i === 0 ? 0 : -12 }]} />
                ))}
             </View>
          </View>

          {/* Modern Action Buttons */}
          <View style={styles.footer}>
            <TouchableOpacity 
              activeOpacity={0.9}
              onPress={() => router.push('/Auth/Signup')}
              style={[styles.primaryButton, { backgroundColor: theme.primary }]}
            >
              <Text style={styles.buttonText}>Get Started</Text>
              <Ionicons name="arrow-forward" size={20} color="#FFF" />
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => router.push('/Auth/Login')}
              style={[styles.secondaryButton, { borderColor: theme.primary }]}
            >
              <Text style={[styles.secondaryButtonText, { color: theme.text }]}>Sign In</Text>
            </TouchableOpacity>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { padding: 24 },
  container: { flex: 1, paddingTop: 20 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 40 },
  logoBox: {
    width: 50, height: 50, borderRadius: 15,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2, shadowRadius: 10, elevation: 5
  },
  logoEmoji: { fontSize: 26 },
  logoText: { fontSize: 24, fontWeight: '900', marginLeft: 12 },
  heroText: { fontSize: 48, fontWeight: '900', lineHeight: 52, marginBottom: 30 },
  cardRow: { flexDirection: 'row', gap: 15, marginBottom: 40 },
  glassCard: {
    flex: 1,
    padding: 20,
    borderRadius: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.1,
    shadowRadius: 30,
    elevation: 10,
  },
  cardEmoji: { fontSize: 32, marginBottom: 10 },
  cardTitle: { fontSize: 16, fontWeight: '800' },
  cardSub: { fontSize: 12, fontWeight: '600' },
  socialContainer: { alignItems: 'center', marginBottom: 40 },
  socialText: { fontSize: 14, fontWeight: '600', marginBottom: 10 },
  avatarStack: { flexDirection: 'row' },
  miniAvatar: { width: 30, height: 30, borderRadius: 15, borderWidth: 2, borderColor: '#FFF' },
  footer: { gap: 15 },
  primaryButton: {
    flexDirection: 'row', height: 65, borderRadius: 20,
    justifyContent: 'center', alignItems: 'center', gap: 10,
    shadowColor: '#FF6B35', shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3, shadowRadius: 20,
  },
  buttonText: { color: '#FFF', fontSize: 18, fontWeight: '800' },
  secondaryButton: {
    height: 65, borderRadius: 20, justifyContent: 'center',
    alignItems: 'center', borderWidth: 1,
  },
  secondaryButtonText: { fontSize: 16, fontWeight: '700' }
});