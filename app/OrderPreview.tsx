import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'; // 🚀 IMPORTED STACK & SEARCH PARAMS
import React, { useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ColorContext';
import { useOrders } from '../context/OrderContext';
import { SAVED_METHODS } from './CheckoutPayment';

const OrderPreview = () => {
  const { theme } = useTheme();
  const router = useRouter();
  const { cartItems, cartTotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const [isProcessing, setIsProcessing] = useState(false);

  const params = useLocalSearchParams();
  const selectedPaymentId = params.paymentMethod || 'apple_pay';
  const activePaymentMethod = SAVED_METHODS.find(m => m.id === selectedPaymentId) || SAVED_METHODS[0];

  const highlightColor = theme.primary;
  const styles = createStyles(theme, highlightColor);

  const DELIVERY_FEE = 2.99;
  const PLATFORM_FEE = 1.00;
  const TAX_RATE = 0.05;
  const taxes = cartTotal * TAX_RATE;
  const grandTotal = cartTotal + DELIVERY_FEE + PLATFORM_FEE + taxes;

  const handlePlaceOrder = () => {
    if (cartItems.length === 0) {
        Alert.alert('Empty Cart', 'Your cart is empty!');
        return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      const itemsSummary = cartItems.map(item => `${item.quantity}x ${item.name}`).join(', ');

      addOrder({
          items: itemsSummary,
          total: grandTotal
      });

      clearCart();
      
      const successMsg = 'Your food is being prepared and will be on its way soon!';
      Platform.OS === 'web' 
        ? window.alert(successMsg) 
        : Alert.alert('Order Placed Successfully! 🎉', successMsg);
      
      router.dismissAll();
      router.replace('/(tabs)');
    }, 1500);
  };

  const handleChangeAddress = () => {
      // Assuming you named your new file SavedAddresses.tsx
      router.push('/SavedAddresses'); 
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      
      {/* 🚀 THIS HIDES THE DEFAULT EXPO ROUTER HEADER */}
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView 
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        
        {/* 1. Delivery Details */}
        <Animated.View entering={FadeInDown.duration(400)} style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary, marginBottom: 0 }]}>Delivery Details</Text>
            <TouchableOpacity onPress={handleChangeAddress}>
              <Text style={[styles.linkText, { color: highlightColor }]}>Change</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            activeOpacity={0.7} 
            onPress={handleChangeAddress}
            style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}
          >
            <View style={styles.row}>
              <View style={[styles.iconBox, { backgroundColor: highlightColor + '15' }]}>
                <Ionicons name="location" size={22} color={highlightColor} />
              </View>
              <View style={styles.textContainer}>
                <Text style={[styles.primaryText, { color: theme.text }]}>123 FeastFlow Ave</Text>
                <Text style={[styles.secondaryText, { color: theme.textSecondary }]}>Lucknow, UP, India</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />
            </View>
            
            <View style={[styles.divider, { borderBottomColor: theme.border }]} />
            
            <View style={styles.row}>
              <View style={[styles.iconBox, { backgroundColor: theme.secondary + '15' }]}>
                <Ionicons name="time" size={22} color={theme.secondary} />
              </View>
              <View style={styles.textContainer}>
                <Text style={[styles.primaryText, { color: theme.text }]}>Delivery in 25-30 min</Text>
                <Text style={[styles.secondaryText, { color: theme.textSecondary }]}>Standard Delivery</Text>
              </View>
            </View>
          </TouchableOpacity>
        </Animated.View>

        {/* 2. Order Summary */}
        <Animated.View entering={FadeInDown.delay(100).duration(400)} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Order Summary</Text>
          
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border, padding: 0 }]}>
            {cartItems.map((item, index) => (
              <View 
                key={item.id} 
                style={[
                  styles.orderItem, 
                  index !== cartItems.length - 1 && { borderBottomWidth: 1, borderBottomColor: theme.border }
                ]}
              >
                <View style={styles.itemQtyBadge}>
                  <Text style={styles.itemQtyText}>{item.quantity}x</Text>
                </View>
                <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={[styles.itemPrice, { color: theme.text }]}>
                  ${(item.price * item.quantity).toFixed(2)}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* 3. Payment Method Section */}
        <Animated.View entering={FadeInDown.delay(200).duration(400)} style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <Text style={[styles.sectionTitle, { color: theme.textSecondary, marginBottom: 0 }]}>Payment Method</Text>
            <TouchableOpacity onPress={() => router.push('/CheckoutPayment')}>
              <Text style={[styles.linkText, { color: highlightColor }]}>Change</Text>
            </TouchableOpacity>
          </View>
          
          <TouchableOpacity 
            activeOpacity={0.7}
            onPress={() => router.push('/CheckoutPayment')}
            style={[styles.card, styles.row, { backgroundColor: theme.card, borderColor: theme.border }]}
          >
            <View style={[styles.iconBox, { backgroundColor: theme.mode === 'dark' && activePaymentMethod.id === 'apple_pay' ? '#333' : activePaymentMethod.color }]}>
              <Ionicons name={activePaymentMethod.icon as any} size={20} color="#FFFFFF" />
            </View>
            <View style={styles.textContainer}>
              <Text style={[styles.primaryText, { color: theme.text }]}>{activePaymentMethod.title}</Text>
              <Text style={[styles.secondaryText, { color: theme.textSecondary }]}>{activePaymentMethod.subtitle}</Text>
            </View>
            <Ionicons name="checkmark-circle" size={24} color={theme.success} />
          </TouchableOpacity>
        </Animated.View>

        {/* 4. Receipt Breakdown */}
        <Animated.View entering={FadeInDown.delay(300).duration(400)} style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>Receipt</Text>
          
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={styles.receiptRow}>
              <Text style={[styles.receiptLabel, { color: theme.textSecondary }]}>Subtotal</Text>
              <Text style={[styles.receiptValue, { color: theme.text }]}>${cartTotal.toFixed(2)}</Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={[styles.receiptLabel, { color: theme.textSecondary }]}>Delivery Fee</Text>
              <Text style={[styles.receiptValue, { color: theme.text }]}>${DELIVERY_FEE.toFixed(2)}</Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={[styles.receiptLabel, { color: theme.textSecondary }]}>Platform Fee</Text>
              <Text style={[styles.receiptValue, { color: theme.text }]}>${PLATFORM_FEE.toFixed(2)}</Text>
            </View>
            <View style={styles.receiptRow}>
              <Text style={[styles.receiptLabel, { color: theme.textSecondary }]}>Taxes & Fees (5%)</Text>
              <Text style={[styles.receiptValue, { color: theme.text }]}>${taxes.toFixed(2)}</Text>
            </View>
            
            <View style={[styles.receiptDivider, { borderBottomColor: theme.border }]} />
            
            <View style={styles.receiptRow}>
              <Text style={[styles.receiptLabel, { color: theme.text, fontWeight: '800' }]}>Total</Text>
              <Text style={[styles.receiptValue, { color: theme.text, fontWeight: '800' }]}>${grandTotal.toFixed(2)}</Text>
            </View>
          </View>
        </Animated.View>

      </ScrollView>

      {/* Sticky Bottom Action Bar */}
      <Animated.View entering={FadeInUp.delay(500).duration(400)} style={[styles.stickyFooter, { backgroundColor: theme.background, borderTopColor: theme.border }]}>
        <View style={styles.grandTotalRow}>
          <Text style={[styles.grandTotalLabel, { color: theme.text }]}>Total to Pay</Text>
          <Text style={[styles.grandTotalAmount, { color: highlightColor }]}>${grandTotal.toFixed(2)}</Text>
        </View>

        <TouchableOpacity 
          style={[styles.placeOrderButton, { backgroundColor: highlightColor, opacity: isProcessing ? 0.7 : 1 }]} 
          onPress={handlePlaceOrder}
          disabled={isProcessing}
          activeOpacity={0.8}
        >
          <Text style={styles.placeOrderText}>
            {isProcessing ? 'Processing Order...' : 'Place Order'}
          </Text>
          {!isProcessing && <Ionicons name="arrow-forward" size={20} color="#ffffff" />}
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
    paddingTop: Platform.OS === 'ios' ? 10 : 30, // Added slight padding at top since we hid the header
    paddingBottom: 120, 
  },
  section: {
    marginBottom: 24,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingRight: 4,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginLeft: 4,
  },
  linkText: {
    fontSize: 14,
    fontWeight: '700',
  },
  card: {
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6 },
      android: { elevation: 2 },
      web: { boxShadow: '0px 2px 8px rgba(0,0,0,0.03)' }
    }),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  textContainer: {
    flex: 1,
  },
  primaryText: {
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 2,
  },
  secondaryText: {
    fontSize: 13,
    fontWeight: '500',
  },
  divider: {
    borderBottomWidth: 1,
    marginVertical: 16,
    marginLeft: 58, 
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  itemQtyBadge: {
    backgroundColor: theme.border,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 12,
  },
  itemQtyText: {
    fontSize: 13,
    fontWeight: '800',
    color: theme.text,
  },
  itemName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    paddingRight: 10,
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: '700',
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  receiptLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  receiptValue: {
    fontSize: 14,
    fontWeight: '700',
  },
  receiptDivider: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    marginVertical: 12,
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
  grandTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  grandTotalLabel: {
    fontSize: 18,
    fontWeight: '800',
  },
  grandTotalAmount: {
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.5,
  },
  placeOrderButton: {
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
  placeOrderText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '800',
  }
});

export default OrderPreview;