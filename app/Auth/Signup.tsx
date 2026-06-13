import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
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
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ColorContext';

const Signup = () => {
  const { theme } = useTheme();
  const router = useRouter();
  
  // State for all form fields
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState(''); // 'Male', 'Female', or 'Trans'
  
  const [isLoading, setIsLoading] = useState(false);

  // Use primary color for highlights
  const highlightColor = theme.primary;
  const styles = createStyles(theme, highlightColor);

  const handleSignup = () => {
    // Basic validation
    if (!name || !mobile || !email || !password || !gender) {
      const errorMsg = 'Please fill in all fields and select a gender.';
      Platform.OS === 'web' ? window.alert(errorMsg) : Alert.alert('Error', errorMsg);
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      const successMsg = `Account created for ${name}!`;
      
      Platform.OS === 'web' 
        ? window.alert(successMsg) 
        : Alert.alert('Signup Success', successMsg);
        
      // Navigate to Login
      router.push('/Auth/Login'); 
    }, 800);
  };

  // Helper for rendering gender options
  const renderGenderOption = (option: string) => {
    const isSelected = gender === option;
    return (
      <TouchableOpacity
        key={option}
        style={[
          styles.genderPill,
          { 
            backgroundColor: isSelected ? highlightColor : theme.card,
            borderColor: isSelected ? highlightColor : theme.border 
          }
        ]}
        onPress={() => setGender(option)}
        activeOpacity={0.7}
      >
        <Text style={[
          styles.genderText, 
          { color: isSelected ? '#ffffff' : theme.text }
        ]}>
          {option}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent} 
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            
            {/* Header Typography - Animated */}
            <Animated.View entering={FadeInDown.duration(600).springify()}>
              <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                <Ionicons name="arrow-back" size={24} color={theme.text} />
              </TouchableOpacity>
              
              <Text style={[styles.heroText, { color: theme.text }]}>Join the Feast 🍔</Text>
              <Text style={[styles.subText, { color: theme.textSecondary }]}>
                Create an account to get your favorite food delivered fast.
              </Text>
            </Animated.View>

            {/* Form Fields - Animated */}
            <Animated.View entering={FadeInDown.delay(200).duration(600).springify()} style={styles.formContainer}>
              <TextInput
                style={[styles.input, { backgroundColor: theme.mode === 'dark' ? '#1E1E1E' : '#ffffff', color: theme.text, borderColor: theme.border }]}
                placeholder="Full Name"
                placeholderTextColor={theme.textSecondary}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
              
              <TextInput
                style={[styles.input, { backgroundColor: theme.mode === 'dark' ? '#1E1E1E' : '#ffffff', color: theme.text, borderColor: theme.border }]}
                placeholder="Mobile Number"
                placeholderTextColor={theme.textSecondary}
                value={mobile}
                onChangeText={setMobile}
                keyboardType="phone-pad"
              />

              <TextInput
                style={[styles.input, { backgroundColor: theme.mode === 'dark' ? '#1E1E1E' : '#ffffff', color: theme.text, borderColor: theme.border }]}
                placeholder="Email Address"
                placeholderTextColor={theme.textSecondary}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              
              <TextInput
                style={[styles.input, { backgroundColor: theme.mode === 'dark' ? '#1E1E1E' : '#ffffff', color: theme.text, borderColor: theme.border }]}
                placeholder="Password (min 6 characters)"
                placeholderTextColor={theme.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              {/* Modern Gender Selector */}
              <Text style={[styles.label, { color: theme.text }]}>Gender</Text>
              <View style={styles.genderContainer}>
                {['Male', 'Female', 'Trans'].map(renderGenderOption)}
              </View>
            </Animated.View>

            {/* Action Buttons - Animated */}
            <Animated.View entering={FadeInUp.delay(400).duration(600).springify()} style={styles.buttonContainer}>
              <TouchableOpacity
                style={[
                  styles.richButton, 
                  { backgroundColor: highlightColor, opacity: isLoading ? 0.7 : 1 }
                ]}
                onPress={handleSignup}
                disabled={isLoading}
                activeOpacity={0.8}
              >
                <Text style={styles.buttonEmoji}>🎉</Text>
                <View style={styles.buttonTextContent}>
                  <Text style={[styles.buttonTitle, { color: '#ffffff' }]}>
                    {isLoading ? 'Creating Account...' : 'Sign Up Now'}
                  </Text>
                  <Text style={[styles.buttonSubtitle, { color: 'rgba(255,255,255,0.8)' }]}>
                    Free · Takes only 30 seconds
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#ffffff" />
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.switchContainer}
                onPress={() => router.push('/Auth/Login')} 
                activeOpacity={0.6}
              >
                <Text style={[styles.switchText, { color: theme.textSecondary }]}>
                  Already have an account? <Text style={[styles.linkText, { color: highlightColor }]}>Log In</Text>
                </Text>
              </TouchableOpacity>
            </Animated.View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

// --- DYNAMIC STYLES CREATION ---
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
    paddingTop: Platform.OS === 'ios' ? 20 : 40,
  },
  container: {
    flex: 1,
    maxWidth: 450,
    alignSelf: 'center',
    width: '100%',
  },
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
  heroText: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -1,
    marginBottom: 10,
  },
  subText: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    marginBottom: 30,
  },
  formContainer: {
    marginBottom: 10,
  },
  input: {
    height: 60,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 20,
    marginBottom: 16,
    fontSize: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 10,
    marginLeft: 4,
  },
  genderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
    gap: 12,
  },
  genderPill: {
    flex: 1,
    height: 50,
    borderWidth: 1,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  genderText: {
    fontSize: 15,
    fontWeight: '700',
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
    fontSize: 28,
    marginRight: 16,
  },
  buttonTextContent: {
    flex: 1,
    justifyContent: 'center',
  },
  buttonTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 4,
  },
  buttonSubtitle: {
    fontSize: 13,
    fontWeight: '500',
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

export default Signup;