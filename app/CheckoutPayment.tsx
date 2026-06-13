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
import { useTheme } from '../context/ColorContext';

// Exported so we can share the same data with the OrderPreview screen
export const SAVED_METHODS = [
  { id: 'apple_pay', title: 'Apple Pay', subtitle: 'Default', icon: 'logo-apple', color: '#000000' },
  { id: 'card_1', title: 'Visa', subtitle: '**** **** **** 4242', icon: 'card', color: '#1A1F71' },
  { id: 'cod', title: 'Cash on Delivery', subtitle: 'Pay at your doorstep', icon: 'cash', color: '#4CAF50' },
];

const CheckoutPayment = () => {
  const { theme } = useTheme();
  const router = useRouter();
  
  const [selectedMethod, setSelectedMethod] = useState('apple_pay');
  const [isAddingCard, setIsAddingCard] = useState(false);
  
  // New Card State
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');

  const highlightColor = theme.primary;
  const styles = createStyles(theme, highlightColor);

  const handleConfirm = () => {
    if (isAddingCard) {
      if (!cardNumber || !expiry || !cvv || !cardName) {
        const errorMsg = 'Please fill in all card details.';
        Platform.OS === 'web' ? window.alert(errorMsg) : Alert.alert('Error', errorMsg);
        return;
      }
      // Logic to save the card would go here...
    }

    // 🚀 NEW: Navigate back to OrderPreview and pass the selected method as a parameter!
    router.navigate({
        pathname: '/OrderPreview',
        params: { paymentMethod: selectedMethod }
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          
          {/* Modal Header & Drag Handle */}
          <View style={styles.modalHeader}>
            <View style={styles.dragHandle} />
            <View style={styles.titleRow}>
              <Text style={[styles.headerTitle, { color: theme.text }]}>Payment Method</Text>
              <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
                <Ionicons name="close-circle" size={28} color={theme.textSecondary} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Saved Payment Methods */}
          <Animated.View entering={FadeInDown.duration(400)}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Saved Methods</Text>
            
            <View style={styles.methodsContainer}>
              {SAVED_METHODS.map((method) => {
                const isSelected = selectedMethod === method.id && !isAddingCard;
                
                return (
                  <TouchableOpacity
                    key={method.id}
                    style={[
                      styles.methodCard,
                      { backgroundColor: theme.card, borderColor: isSelected ? highlightColor : theme.border },
                      isSelected && styles.methodCardSelected
                    ]}
                    onPress={() => {
                      setSelectedMethod(method.id);
                      setIsAddingCard(false);
                    }}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.iconBox, { backgroundColor: theme.mode === 'dark' && method.id === 'apple_pay' ? '#333' : method.color }]}>
                      <Ionicons name={method.icon as any} size={20} color="#fff" />
                    </View>
                    
                    <View style={styles.textContainer}>
                      <Text style={[styles.methodTitle, { color: theme.text }]}>{method.title}</Text>
                      <Text style={[styles.methodSubtitle, { color: theme.textSecondary }]}>{method.subtitle}</Text>
                    </View>

                    {/* Custom Radio Button / Checkmark */}
                    <View style={[styles.radioCircle, { borderColor: isSelected ? highlightColor : theme.border }]}>
                      {isSelected && <View style={[styles.radioDot, { backgroundColor: highlightColor }]} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Animated.View>

          {/* Add New Card Section */}
          <Animated.View entering={FadeInDown.delay(150).duration(400)}>
            <TouchableOpacity 
              style={[
                styles.addCardToggle, 
                { backgroundColor: theme.card, borderColor: isAddingCard ? highlightColor : theme.border }
              ]}
              onPress={() => setIsAddingCard(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconBox, { backgroundColor: theme.background }]}>
                <Ionicons name="add" size={24} color={theme.text} />
              </View>
              <Text style={[styles.addCardText, { color: theme.text }]}>Add New Credit/Debit Card</Text>
            </TouchableOpacity>

            {/* Expanded Card Form */}
            {isAddingCard && (
              <Animated.View entering={FadeInDown.duration(300)} style={styles.newCardForm}>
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
              </Animated.View>
            )}
          </Animated.View>

        </ScrollView>
      </KeyboardAvoidingView>

      {/* Sticky Bottom Action Bar */}
      <Animated.View entering={FadeInUp.delay(300).duration(400)} style={[styles.stickyFooter, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
        <TouchableOpacity 
          style={[styles.confirmButton, { backgroundColor: highlightColor }]} 
          onPress={handleConfirm}
          activeOpacity={0.8}
        >
          <Text style={styles.confirmButtonText}>
            {isAddingCard ? 'Save & Use Card' : 'Confirm Payment Method'}
          </Text>
        </TouchableOpacity>
      </Animated.View>

    </SafeAreaView>
  );
};

// --- DYNAMIC STYLES ---
const createStyles = (theme: any, highlightColor: string) => StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  modalHeader: {
    alignItems: 'center',
    marginBottom: 24,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
  },
  dragHandle: {
    width: 40,
    height: 5,
    borderRadius: 3,
    backgroundColor: theme.border,
    marginBottom: 16,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  closeBtn: {
    padding: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
    marginLeft: 4,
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
    borderWidth: 2,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6 },
      android: { elevation: 2 },
      web: { boxShadow: '0px 2px 8px rgba(0,0,0,0.03)' }
    }),
  },
  methodCardSelected: {
    ...Platform.select({
      ios: { shadowColor: highlightColor, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 8 },
      android: { elevation: 4 },
      web: { boxShadow: `0px 4px 12px ${highlightColor}30` }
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
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  addCardToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    marginBottom: 16,
  },
  addCardText: {
    fontSize: 16,
    fontWeight: '700',
  },
  newCardForm: {
    marginBottom: 20,
  },
  input: {
    height: 60,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 20,
    marginBottom: 12,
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
    height: 60,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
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

export default CheckoutPayment;