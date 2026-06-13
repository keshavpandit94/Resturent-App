import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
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
import { useTheme } from '../context/ColorContext'; // Adjust path if needed

// Mock Data for profile management
const INITIAL_METHODS = [
  { id: 'apple_pay', title: 'Apple Pay', subtitle: 'Connected', icon: 'logo-apple', color: '#000000', isDeletable: false },
  { id: 'card_1', title: 'Visa', subtitle: '**** **** **** 4242', icon: 'card', color: '#1A1F71', isDeletable: true },
  { id: 'card_2', title: 'Mastercard', subtitle: '**** **** **** 5565', icon: 'card', color: '#EB001B', isDeletable: true },
];

const PaymentMethods = () => {
  const { theme } = useTheme();
  const router = useRouter();
  
  const [savedMethods, setSavedMethods] = useState(INITIAL_METHODS);
  const [isAddingCard, setIsAddingCard] = useState(false);
  
  // New Card State
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const highlightColor = theme.primary;
  const styles = createStyles(theme, highlightColor);

  const handleRemoveMethod = (id: string, title: string) => {
    const msg = `Are you sure you want to remove this ${title}?`;
    if (Platform.OS === 'web') {
      if (window.confirm(msg)) {
        setSavedMethods(prev => prev.filter(m => m.id !== id));
      }
    } else {
      Alert.alert('Remove Card', msg, [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Remove', style: 'destructive', onPress: () => setSavedMethods(prev => prev.filter(m => m.id !== id)) }
      ]);
    }
  };

  const handleSaveCard = () => {
    if (!cardNumber || !expiry || !cvv || !cardName) {
      const errorMsg = 'Please fill in all card details.';
      Platform.OS === 'web' ? window.alert(errorMsg) : Alert.alert('Error', errorMsg);
      return;
    }

    // Simulate saving the card
    Alert.alert('Success', 'Your new card has been added securely!');
    setIsAddingCard(false);
    
    // Clear form
    setCardNumber('');
    setExpiry('');
    setCvv('');
    setCardName('');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      
      {/* Hide default header */}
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
          <Text style={[styles.headerTitle, { color: theme.text }]}>Payment Methods</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Saved Methods List */}
          <Animated.View entering={FadeInDown.duration(400)}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Your Saved Cards</Text>
            
            <View style={styles.methodsContainer}>
              {savedMethods.map((method) => (
                <View
                  key={method.id}
                  style={[styles.methodCard, { backgroundColor: theme.card, borderColor: theme.border }]}
                >
                  <View style={[styles.iconBox, { backgroundColor: theme.mode === 'dark' && method.id === 'apple_pay' ? '#333' : method.color }]}>
                    <Ionicons name={method.icon as any} size={20} color="#fff" />
                  </View>
                  
                  <View style={styles.textContainer}>
                    <Text style={[styles.methodTitle, { color: theme.text }]}>{method.title}</Text>
                    <Text style={[styles.methodSubtitle, { color: theme.textSecondary }]}>{method.subtitle}</Text>
                  </View>

                  {/* Delete Button (Only for deletable cards) */}
                  {method.isDeletable && (
                    <TouchableOpacity 
                      style={styles.deleteButton}
                      onPress={() => handleRemoveMethod(method.id, method.title)}
                    >
                      <Ionicons name="trash-outline" size={20} color={theme.danger} />
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Add New Card Section */}
          <Animated.View entering={FadeInDown.delay(150).duration(400)}>
            {!isAddingCard ? (
              <TouchableOpacity 
                style={[styles.addCardToggle, { backgroundColor: theme.card, borderColor: theme.border }]}
                onPress={() => setIsAddingCard(true)}
                activeOpacity={0.7}
              >
                <View style={[styles.addIconBox, { backgroundColor: theme.background }]}>
                  <Ionicons name="add" size={24} color={theme.text} />
                </View>
                <Text style={[styles.addCardText, { color: theme.text }]}>Add New Credit/Debit Card</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.newCardForm}>
                <View style={styles.formHeader}>
                  <Text style={[styles.sectionTitle, { color: theme.textSecondary, marginTop: 0 }]}>New Card Details</Text>
                  <TouchableOpacity onPress={() => setIsAddingCard(false)}>
                    <Text style={[styles.cancelText, { color: theme.danger }]}>Cancel</Text>
                  </TouchableOpacity>
                </View>

                <TextInput
                  style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                  placeholder="Cardholder Name"
                  placeholderTextColor={theme.textSecondary}
                  value={cardName}
                  onChangeText={setCardName}
                  autoCapitalize="words"
                />
                <TextInput
                  style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                  placeholder="Card Number"
                  placeholderTextColor={theme.textSecondary}
                  value={cardNumber}
                  onChangeText={setCardNumber}
                  keyboardType="numeric"
                  maxLength={19}
                />
                <View style={styles.rowInputs}>
                  <TextInput
                    style={[styles.input, styles.flexInput, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border, marginRight: 12 }]}
                    placeholder="MM/YY"
                    placeholderTextColor={theme.textSecondary}
                    value={expiry}
                    onChangeText={setExpiry}
                    keyboardType="numeric"
                    maxLength={5}
                  />
                  <TextInput
                    style={[styles.input, styles.flexInput, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                    placeholder="CVV"
                    placeholderTextColor={theme.textSecondary}
                    value={cvv}
                    onChangeText={setCvv}
                    keyboardType="numeric"
                    maxLength={4}
                    secureTextEntry
                  />
                </View>
              </View>
            )}
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Sticky Bottom Action Bar - Only shows when adding a card */}
      {isAddingCard && (
        <Animated.View entering={FadeInUp.duration(300)} style={[styles.stickyFooter, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
          <TouchableOpacity 
            style={[styles.confirmButton, { backgroundColor: highlightColor }]} 
            onPress={handleSaveCard}
            activeOpacity={0.8}
          >
            <Text style={styles.confirmButtonText}>Save Payment Method</Text>
            <Ionicons name="checkmark-circle" size={20} color="#ffffff" />
          </TouchableOpacity>
        </Animated.View>
      )}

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
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    marginLeft: 4,
    marginTop: 10,
  },
  methodsContainer: {
    gap: 12,
    marginBottom: 24,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6 },
      android: { elevation: 2 },
      web: { boxShadow: '0px 2px 8px rgba(0,0,0,0.03)' }
    }),
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  methodTitle: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  methodSubtitle: {
    fontSize: 13,
    fontWeight: '500',
  },
  deleteButton: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: theme.danger + '15', // Slight tint of danger color
  },
  addCardToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  addIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  addCardText: {
    fontSize: 16,
    fontWeight: '700',
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cancelText: {
    fontSize: 14,
    fontWeight: '700',
  },
  newCardForm: {
    marginBottom: 20,
    gap: 12,
  },
  input: {
    height: 60,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 16,
  },
  rowInputs: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexInput: {
    flex: 1,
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
  confirmButton: {
    flexDirection: 'row',
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    ...Platform.select({
      ios: { shadowColor: highlightColor, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6 },
      android: { elevation: 4 },
      web: { boxShadow: `0px 4px 12px ${highlightColor}50` }
    }),
  },
  confirmButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  }
});

export default PaymentMethods;