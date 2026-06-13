import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ColorContext';

// --- Animated Background Component ---
const FloatingFood = ({ emoji, top, left, right, delay, size = 40, opacity = 0.15 }: any) => {
  const translateY = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(
      delay,
      withRepeat(
        withSequence(
          withTiming(-15, { duration: 3000 }),
          withTiming(0, { duration: 3000 })
        ),
        -1, // Infinite loop
        true // Reverse
      )
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[{ position: 'absolute', top, left, right, opacity }, animatedStyle]}>
      <Text style={{ fontSize: size }}>{emoji}</Text>
    </Animated.View>
  );
};

const Login = () => {
  const { theme } = useTheme();
  const router = useRouter();
  
  // Pure Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const highlightColor = theme.primary;
  const styles = createStyles(theme, highlightColor);

  // --- Handlers ---
  const handleLogin = () => {
    if (!email || !password) {
      const errorMsg = 'Please enter both email and password.';
      Platform.OS === 'web' ? window.alert(errorMsg) : Alert.alert('Error', errorMsg);
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      router.replace('/(tabs)'); 
    }, 800);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      
      {/* Animated Floating Background Elements */}
      <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
        <FloatingFood emoji="🍕" top="15%" left="10%" delay={0} size={50} />
        <FloatingFood emoji="🍣" top="25%" right="15%" delay={1000} size={40} />
        <FloatingFood emoji="🍜" top="55%" left="5%" delay={500} size={60} />
        <FloatingFood emoji="🍰" top="45%" right="10%" delay={1500} size={45} />
        <FloatingFood emoji="🍔" top="75%" left="20%" delay={200} size={50} />
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={styles.container}>
            
            {/* 🚀 NEW: Back Button */}
            <Animated.View entering={FadeInDown.duration(600).springify()}>
              <TouchableOpacity onPress={() => router.replace("/Auth/Main")} style={styles.backButton}>
                <Ionicons name="arrow-back" size={24} color={theme.text} />
              </TouchableOpacity>
            </Animated.View>

            {/* Logo Row */}
            <Animated.View entering={FadeInDown.delay(100).duration(600).springify()} style={styles.logoRow}>
              <View style={[styles.logoIconContainer, { backgroundColor: highlightColor }]}>
                <Text style={styles.logoEmoji}>🍜</Text>
              </View>
              <Text style={[styles.logoText, { color: theme.text }]}>FeastFlow</Text>
            </Animated.View>

            {/* Status Pill */}
            <Animated.View entering={FadeInDown.delay(150).duration(600).springify()} style={styles.statusPill}>
              <View style={[styles.statusDot, { backgroundColor: highlightColor }]} />
              <Text style={[styles.statusText, { color: highlightColor }]}>Secure Login</Text>
            </Animated.View>

            {/* Hero Typography */}
            <Animated.View entering={FadeInDown.delay(200).duration(600).springify()} style={styles.heroTextContainer}>
              <Text style={[styles.heroText, { color: theme.text }]}>Welcome</Text>
              <Text style={[styles.heroTextItalic, { color: highlightColor }]}>back to,</Text>
              <Text style={[styles.heroTextItalic, { color: highlightColor }]}>FeastFlow.</Text>
            </Animated.View>

            {/* Login Form Fields */}
            <Animated.View entering={FadeInDown.delay(300).duration(600).springify()} style={styles.formContainer}>
              <TextInput
                style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                placeholder="Email Address"
                placeholderTextColor={theme.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
              <TextInput
                style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                placeholder="Password"
                placeholderTextColor={theme.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </Animated.View>

            {/* Action Buttons */}
            <Animated.View entering={FadeInDown.delay(400).duration(600).springify()} style={styles.buttonContainer}>
              
              {/* Primary Login Button */}
              <TouchableOpacity
                style={[styles.richButton, { backgroundColor: highlightColor, opacity: isLoading ? 0.7 : 1 }]}
                onPress={handleLogin}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonEmoji}>👋</Text>
                <View style={styles.buttonTextContent}>
                  <Text style={[styles.buttonTitle, { color: '#ffffff' }]}>
                    {isLoading ? 'Signing in...' : 'Sign In'}
                  </Text>
                  <Text style={[styles.buttonSubtitle, { color: 'rgba(255,255,255,0.8)' }]}>
                    Access your account
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#ffffff" />
              </TouchableOpacity>

              {/* Minimal Text Link for Signup */}
              <TouchableOpacity 
                style={styles.switchContainer}
                onPress={() => router.push('/Auth/Signup')} 
                activeOpacity={0.6}
              >
                <Text style={[styles.switchText, { color: theme.textSecondary }]}>
                  Don't have an account? <Text style={[styles.linkText, { color: highlightColor }]}>Sign Up</Text>
                </Text>
              </TouchableOpacity>

            </Animated.View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// --- DYNAMIC STYLES ---
const createStyles = (theme: any, highlightColor: string) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 24,
    paddingTop: 20, // Reduced slightly to accommodate the back button
    justifyContent: 'center', 
  },
  container: {
    flex: 1,
    maxWidth: 450,
    alignSelf: 'center',
    width: '100%',
  },
  // 🚀 NEW: Back Button Style
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.card,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: theme.border,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  logoEmoji: { fontSize: 24 },
  logoText: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: highlightColor + '40', 
    backgroundColor: highlightColor + '10', 
    marginBottom: 24,
  },
  statusDot: {
    width: 6, height: 6, borderRadius: 3, marginRight: 8,
  },
  statusText: {
    fontSize: 12, fontWeight: '700',
  },
  heroTextContainer: {
    marginBottom: 40,
  },
  heroText: {
    fontSize: 48, fontWeight: '900', letterSpacing: -1.5, lineHeight: 52,
  },
  heroTextItalic: {
    fontSize: 48, fontWeight: '900', fontStyle: 'italic', letterSpacing: -1.5, lineHeight: 52,
  },
  formContainer: {
    marginBottom: 16,
  },
  input: {
    height: 60, 
    borderWidth: 1, 
    borderRadius: 16, 
    paddingHorizontal: 20, 
    marginBottom: 16, 
    fontSize: 16,
  },
  buttonContainer: {
    gap: 16, 
    paddingBottom: 40,
  },
  richButton: {
    flexDirection: 'row', 
    alignItems: 'center', 
    padding: 16, 
    borderRadius: 20, 
    minHeight: 80,
    ...Platform.select({
      ios: { shadowColor: highlightColor, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 8 },
      android: { elevation: 6 },
    }),
  },
  buttonEmoji: {
    fontSize: 28, marginRight: 16,
  },
  buttonTextContent: {
    flex: 1, justifyContent: 'center',
  },
  buttonTitle: {
    fontSize: 18, fontWeight: '800', marginBottom: 4,
  },
  buttonSubtitle: {
    fontSize: 13, fontWeight: '500',
  },
  switchContainer: {
    paddingVertical: 16,
    alignItems: 'center',
  },
  switchText: {
    fontSize: 15,
    fontWeight: '500',
  },
  linkText: {
    fontWeight: '800',
  },
});

export default Login;