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

// Exported mock data so you can easily reference it elsewhere
export const SAVED_ADDRESSES = [
  { id: 'home_1', label: 'Home', address: '123 FeastFlow Ave, App. 4B, Lucknow, UP', icon: 'home' },
  { id: 'work_1', label: 'Work', address: 'Cyber Tower, 9th Floor, Gomti Nagar, Lucknow, UP', icon: 'briefcase' },
  { id: 'other_1', label: "Rahul's House", address: '45 Lotus Villa, Indira Nagar, Lucknow, UP', icon: 'location' },
];

const SavedAddresses = () => {
  const { theme } = useTheme();
  const router = useRouter();
  
  const [selectedAddress, setSelectedAddress] = useState('home_1');
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  
  // New Address Form State
  const [addressLabel, setAddressLabel] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [apartment, setApartment] = useState('');
  const [cityDetails, setCityDetails] = useState('');

  const highlightColor = theme.primary;
  const styles = createStyles(theme, highlightColor);

  const handleConfirm = () => {
    if (isAddingAddress) {
      if (!addressLabel || !streetAddress || !cityDetails) {
        const errorMsg = 'Please fill in the Label, Street, and City fields.';
        Platform.OS === 'web' ? window.alert(errorMsg) : Alert.alert('Missing Info', errorMsg);
        return;
      }
      // Logic to actually save the new address to your backend/context goes here
    }

    // Pass the selected address ID back to the OrderPreview screen (if accessed from checkout)
    // Or just go back to the Profile screen
    if (router.canGoBack()) {
      router.navigate({
        pathname: '/OrderPreview',
        params: { addressId: selectedAddress }
      });
    } else {
      router.replace('/(tabs)');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      
      {/* Hide the default Expo Router header */}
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
          <Text style={[styles.headerTitle, { color: theme.text }]}>Delivery Address</Text>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          
          {/* Saved Addresses List */}
          <Animated.View entering={FadeInDown.duration(400)}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Saved Addresses</Text>
            
            <View style={styles.addressContainer}>
              {SAVED_ADDRESSES.map((item) => {
                const isSelected = selectedAddress === item.id && !isAddingAddress;
                
                return (
                  <TouchableOpacity
                    key={item.id}
                    style={[
                      styles.addressCard,
                      { backgroundColor: theme.card, borderColor: isSelected ? highlightColor : theme.border },
                      isSelected && styles.addressCardSelected
                    ]}
                    onPress={() => {
                      setSelectedAddress(item.id);
                      setIsAddingAddress(false);
                    }}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.iconBox, { backgroundColor: isSelected ? highlightColor : theme.background }]}>
                      <Ionicons 
                        name={item.icon as any} 
                        size={20} 
                        color={isSelected ? '#fff' : theme.textSecondary} 
                      />
                    </View>
                    
                    <View style={styles.textContainer}>
                      <Text style={[styles.addressLabel, { color: theme.text }]}>{item.label}</Text>
                      <Text style={[styles.addressText, { color: theme.textSecondary }]} numberOfLines={2}>
                        {item.address}
                      </Text>
                    </View>

                    {/* Custom Radio Button */}
                    <View style={[styles.radioCircle, { borderColor: isSelected ? highlightColor : theme.border }]}>
                      {isSelected && <View style={[styles.radioDot, { backgroundColor: highlightColor }]} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </Animated.View>

          {/* Add New Address Section */}
          <Animated.View entering={FadeInDown.delay(150).duration(400)}>
            <TouchableOpacity 
              style={[
                styles.addAddressToggle, 
                { backgroundColor: theme.card, borderColor: isAddingAddress ? highlightColor : theme.border }
              ]}
              onPress={() => setIsAddingAddress(true)}
              activeOpacity={0.7}
            >
              <View style={[styles.iconBox, { backgroundColor: theme.background }]}>
                <Ionicons name="add" size={24} color={theme.text} />
              </View>
              <Text style={[styles.addAddressText, { color: theme.text }]}>Add New Address</Text>
            </TouchableOpacity>

            {/* Expanded Address Form */}
            {isAddingAddress && (
              <Animated.View entering={FadeInDown.duration(300)} style={styles.newAddressForm}>
                <TextInput
                  style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                  placeholder="Address Label (e.g. Gym, Boyfriend's House)"
                  placeholderTextColor={theme.textSecondary}
                  value={addressLabel}
                  onChangeText={setAddressLabel}
                  autoCapitalize="words"
                />
                <TextInput
                  style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                  placeholder="Street Address"
                  placeholderTextColor={theme.textSecondary}
                  value={streetAddress}
                  onChangeText={setStreetAddress}
                  autoCapitalize="words"
                />
                <TextInput
                  style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                  placeholder="Apartment, Suite, Floor (Optional)"
                  placeholderTextColor={theme.textSecondary}
                  value={apartment}
                  onChangeText={setApartment}
                  autoCapitalize="words"
                />
                <TextInput
                  style={[styles.input, { backgroundColor: theme.card, color: theme.text, borderColor: theme.border }]}
                  placeholder="City, State, Zip Code"
                  placeholderTextColor={theme.textSecondary}
                  value={cityDetails}
                  onChangeText={setCityDetails}
                  autoCapitalize="words"
                />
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
            {isAddingAddress ? 'Save & Use Address' : 'Confirm Delivery Address'}
          </Text>
          {!isAddingAddress && <Ionicons name="checkmark-circle" size={20} color="#ffffff" />}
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
    paddingBottom: 120, // Extra space to clear the sticky footer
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
  addressContainer: {
    gap: 12,
    marginBottom: 24,
  },
  addressCard: {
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
  addressCardSelected: {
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
    paddingRight: 10,
  },
  addressLabel: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 4,
  },
  addressText: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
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
  addAddressToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderStyle: 'dashed',
    marginBottom: 16,
  },
  addAddressText: {
    fontSize: 16,
    fontWeight: '700',
  },
  newAddressForm: {
    marginBottom: 20,
    gap: 12, // Modern flex gap for spacing inputs
  },
  input: {
    height: 60,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 20,
    fontSize: 16,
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

export default SavedAddresses;