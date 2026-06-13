import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router'; // 🚀 IMPORTED STACK
import React, { useState } from 'react';
import {
    Alert,
    Image,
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
import { useTheme } from '../context/ColorContext';

const EditProfile = () => {
  const { theme } = useTheme();
  const router = useRouter();
  const highlightColor = theme.primary;
  const styles = createStyles(theme, highlightColor);

  // --- Mock User State ---
  const [name, setName] = useState('Kunal');
  const [email, setEmail] = useState('kunal@example.com');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [address, setAddress] = useState('123 FeastFlow Ave, Lucknow, UP');
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    if (!name || !email || !phone) {
      Alert.alert('Missing Fields', 'Please fill out all required personal information.');
      return;
    }

    setIsSaving(true);

    setTimeout(() => {
      setIsSaving(false);
      const successMsg = 'Your profile has been updated successfully!';
      Platform.OS === 'web' ? window.alert(successMsg) : Alert.alert('Profile Updated', successMsg);
      router.back();
    }, 1000);
  };

  const handleChangePhoto = () => {
    const msg = 'Open Image Picker / Camera';
    Platform.OS === 'web' ? window.alert(msg) : Alert.alert('Change Photo', msg);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      
      {/* 🚀 THIS HIDES THE DEFAULT EXPO ROUTER HEADER */}
      <Stack.Screen options={{ headerShown: false }} />

      <KeyboardAvoidingView 
        style={styles.keyboardView} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        
        {/* Custom Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Edit Profile</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* 1. Profile Picture Section */}
          <Animated.View entering={FadeInDown.duration(400).springify()} style={styles.avatarSection}>
            <View style={styles.avatarContainer}>
              <Image 
                source={{ uri: 'https://via.placeholder.com/150/FF6B35/ffffff?text=K' }} 
                style={styles.avatarImage} 
              />
              <TouchableOpacity 
                style={[styles.editBadge, { backgroundColor: highlightColor, borderColor: theme.background }]}
                onPress={handleChangePhoto}
                activeOpacity={0.8}
              >
                <Ionicons name="camera" size={18} color="#ffffff" />
              </TouchableOpacity>
            </View>
            <Text style={[styles.avatarHint, { color: theme.textSecondary }]}>Tap camera to change</Text>
          </Animated.View>

          {/* 2. Personal Information */}
          <Animated.View entering={FadeInDown.delay(100).duration(400).springify()} style={styles.formSection}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Personal Info</Text>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Full Name</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                value={name}
                onChangeText={setName}
                placeholder="Enter your name"
                placeholderTextColor={theme.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Email Address</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor={theme.textSecondary}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Phone Number</Text>
              <TextInput
                style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                value={phone}
                onChangeText={setPhone}
                placeholder="Enter your phone number"
                placeholderTextColor={theme.textSecondary}
                keyboardType="phone-pad"
              />
            </View>
          </Animated.View>

          {/* 3. Delivery Details */}
          <Animated.View entering={FadeInDown.delay(200).duration(400).springify()} style={styles.formSection}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Delivery Details</Text>
            
            <View style={styles.inputGroup}>
              <Text style={[styles.label, { color: theme.text }]}>Default Address</Text>
              <TextInput
                style={[styles.input, styles.textArea, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                value={address}
                onChangeText={setAddress}
                placeholder="Enter your full delivery address"
                placeholderTextColor={theme.textSecondary}
                multiline
                numberOfLines={3}
                textAlignVertical="top"
              />
            </View>
          </Animated.View>

        </ScrollView>

        {/* Sticky Save Button */}
        <Animated.View entering={FadeInUp.delay(300).duration(400)} style={[styles.stickyFooter, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
          <TouchableOpacity 
            style={[styles.saveButton, { backgroundColor: highlightColor, opacity: isSaving ? 0.7 : 1 }]} 
            onPress={handleSave}
            disabled={isSaving}
            activeOpacity={0.8}
          >
            <Text style={styles.saveButtonText}>
              {isSaving ? 'Saving Changes...' : 'Save Changes'}
            </Text>
            {!isSaving && <Ionicons name="checkmark-circle" size={20} color="#ffffff" />}
          </TouchableOpacity>
        </Animated.View>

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: theme.border,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.card,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.border,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  headerPlaceholder: {
    width: 40, 
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120, 
  },
  avatarSection: {
    alignItems: 'center',
    marginVertical: 24,
  },
  avatarContainer: {
    position: 'relative',
    ...Platform.select({
      ios: { shadowColor: highlightColor, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 10 },
      android: { elevation: 8 },
    }),
  },
  avatarImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: theme.card,
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 4,
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarHint: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '500',
  },
  formSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 16,
    marginLeft: 4,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 8,
    marginLeft: 4,
  },
  input: {
    minHeight: 60,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 16,
    fontWeight: '500',
  },
  textArea: {
    paddingTop: 16,
    minHeight: 100,
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    borderTopWidth: 1,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 10 },
      android: { elevation: 15 },
      web: { boxShadow: '0px -4px 15px rgba(0,0,0,0.04)' }
    }),
  },
  saveButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 60,
    borderRadius: 16,
    gap: 8,
    ...Platform.select({
      ios: { shadowColor: highlightColor, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6 },
      android: { elevation: 4 },
      web: { boxShadow: `0px 4px 12px ${highlightColor}50` }
    }),
  },
  saveButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  },
});

export default EditProfile;