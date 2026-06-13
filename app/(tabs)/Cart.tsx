import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, FlatList, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ColorContext';

const CartItemRow: React.FC<{ item: any; styles: any }> = ({ item, styles }) => {
    const { updateQuantity, removeFromCart } = useCart();
    const { theme } = useTheme(); 

    const handleRemove = () => {
        const msg = `Are you sure you want to remove ${item.name}?`;
        
        if (Platform.OS === 'web') {
            const confirmed = window.confirm(msg);
            if (confirmed) removeFromCart(item.id);
        } else {
            Alert.alert(
                "Remove Item",
                msg,
                [
                    { text: "Cancel", style: "cancel" },
                    { text: "Yes, Remove", style: 'destructive', onPress: () => removeFromCart(item.id) }
                ]
            );
        }
    }

    return (
        <View style={[styles.cartRow, { backgroundColor: theme.card }]}>
            <Text style={[styles.itemName, { color: theme.text }]} numberOfLines={2}>
                {item.name}
            </Text>
            
            <View style={[styles.quantityControl, { borderColor: theme.border }]}>
                <TouchableOpacity onPress={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))} style={styles.qtyButton}>
                    <Ionicons name="remove" size={18} color={theme.primary} />
                </TouchableOpacity>
                <Text style={[styles.quantityText, { color: theme.text, borderColor: theme.border }]}>
                    {item.quantity}
                </Text>
                <TouchableOpacity onPress={() => updateQuantity(item.id, item.quantity + 1)} style={styles.qtyButton}>
                    <Ionicons name="add" size={18} color={theme.primary} />
                </TouchableOpacity>
            </View>
            
            <Text style={[styles.itemPrice, { color: theme.primary }]}>
                ${(item.price * item.quantity).toFixed(2)}
            </Text>
            
            <TouchableOpacity onPress={handleRemove} style={styles.removeButton}>
                <Ionicons name="trash-outline" size={22} color={theme.danger} />
            </TouchableOpacity>
        </View>
    );
};

const Cart = () => { 
    const { cartItems, cartTotal, clearCart } = useCart();
    const router = useRouter();
    const { theme } = useTheme(); 
    const styles = createStyles(theme); 

    // --- Mock Fees Calculation ---
    const DELIVERY_FEE = 2.99;
    const PLATFORM_FEE = 1.00;
    const TAX_RATE = 0.05; // 5% tax
    
    const taxes = cartTotal * TAX_RATE;
    const grandTotal = cartTotal + DELIVERY_FEE + PLATFORM_FEE + taxes;

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            const errorMsg = 'Please add items to your cart before proceeding.';
            Platform.OS === 'web' ? window.alert(errorMsg) : Alert.alert('Cart Empty', errorMsg);
            return;
        }
        // Navigate to the Order Preview screen
        router.push('/OrderPreview');
    }

    const handleClearCart = () => {
        const msg = "Are you sure you want to empty your entire cart?";
        if (Platform.OS === 'web') {
            if (window.confirm(msg)) clearCart();
        } else {
            Alert.alert("Clear Cart", msg, [
                { text: "Cancel", style: "cancel" },
                { text: "Clear All", style: "destructive", onPress: clearCart }
            ]);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <View style={styles.container}>
                
                {/* Header & Delivery Address */}
                <Animated.View entering={FadeInDown.duration(400)}>
                    <Text style={[styles.header, { color: theme.text }]}>🛒 Your Order</Text>
                    
                    <View style={[styles.addressCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                        <View style={[styles.addressIconBox, { backgroundColor: theme.primary + '15' }]}>
                            <Ionicons name="location" size={24} color={theme.primary} />
                        </View>
                        <View style={styles.addressTextInfo}>
                            <Text style={[styles.addressLabel, { color: theme.textSecondary }]}>Delivering to</Text>
                            <Text style={[styles.addressValue, { color: theme.text }]} numberOfLines={1}>
                                123 FeastFlow Ave, Lucknow
                            </Text>
                        </View>
                        <TouchableOpacity>
                            <Text style={[styles.changeText, { color: theme.primary }]}>Change</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>

                {cartItems.length === 0 ? (
                    <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.emptyContainer}>
                        <Ionicons name="cart-outline" size={80} color={theme.border} />
                        <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
                            Your cart is empty. Start adding delicious items!
                        </Text>
                        <TouchableOpacity 
                            style={[styles.shopButton, { backgroundColor: theme.primary }]}
                            onPress={() => router.push('/Menu')}
                        >
                            <Text style={styles.shopButtonText}>Go to Menu</Text>
                        </TouchableOpacity>
                    </Animated.View>
                ) : (
                    <>
                        {/* Cart Items List */}
                        <Animated.View entering={FadeInDown.delay(200).duration(500)} style={{ flex: 1 }}>
                            <FlatList
                                data={cartItems}
                                keyExtractor={(item) => item.id.toString()}
                                renderItem={({ item }) => <CartItemRow item={item} styles={styles} />} 
                                contentContainerStyle={styles.listContent}
                                showsVerticalScrollIndicator={false}
                            />
                        </Animated.View>

                        {/* Bill Breakdown & Checkout Footer */}
                        <Animated.View entering={FadeInUp.delay(300).duration(500)} style={[styles.footer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
                            
                            {/* Receipt Breakdown */}
                            <View style={styles.receiptContainer}>
                                <View style={styles.billRow}>
                                    <Text style={[styles.billLabel, { color: theme.textSecondary }]}>Subtotal</Text>
                                    <Text style={[styles.billValue, { color: theme.text }]}>${cartTotal.toFixed(2)}</Text>
                                </View>
                                <View style={styles.billRow}>
                                    <Text style={[styles.billLabel, { color: theme.textSecondary }]}>Delivery Fee</Text>
                                    <Text style={[styles.billValue, { color: theme.text }]}>${DELIVERY_FEE.toFixed(2)}</Text>
                                </View>
                                <View style={styles.billRow}>
                                    <Text style={[styles.billLabel, { color: theme.textSecondary }]}>Platform Fee</Text>
                                    <Text style={[styles.billValue, { color: theme.text }]}>${PLATFORM_FEE.toFixed(2)}</Text>
                                </View>
                                <View style={styles.billRow}>
                                    <Text style={[styles.billLabel, { color: theme.textSecondary }]}>Taxes</Text>
                                    <Text style={[styles.billValue, { color: theme.text }]}>${taxes.toFixed(2)}</Text>
                                </View>
                            </View>

                            <View style={[styles.divider, { borderBottomColor: theme.border }]} />

                            {/* Grand Total Row */}
                            <View style={styles.totalRow}>
                                <Text style={[styles.totalLabel, { color: theme.text }]}>Grand Total</Text>
                                <Text style={[styles.totalAmount, { color: theme.primary }]}>${grandTotal.toFixed(2)}</Text>
                            </View>

                            {/* Actions */}
                            <TouchableOpacity style={[styles.checkoutButton, { backgroundColor: theme.primary }]} onPress={handleCheckout}>
                                <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
                            </TouchableOpacity>

                            <TouchableOpacity onPress={handleClearCart} style={styles.clearCartButton}>
                                <Text style={styles.clearText}>Clear Cart</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    </>
                )}
            </View>
        </SafeAreaView>
    );
};

// --- DYNAMIC STYLES CREATION ---
const createStyles = (theme: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.background, 
    },
    container: {
        flex: 1,
    },
    header: {
        fontSize: 28,
        fontWeight: '900',
        paddingHorizontal: 20,
        marginTop: 10,
        marginBottom: 16,
        letterSpacing: -0.5,
    },
    // 🚀 NEW: Delivery Address Styles
    addressCard: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 15,
        marginBottom: 20,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
            android: { elevation: 2 },
            web: { boxShadow: '0px 2px 8px rgba(0,0,0,0.04)' }
        }),
    },
    addressIconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    addressTextInfo: {
        flex: 1,
    },
    addressLabel: {
        fontSize: 12,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    addressValue: {
        fontSize: 16,
        fontWeight: '800',
    },
    changeText: {
        fontSize: 14,
        fontWeight: '700',
        marginLeft: 10,
    },
    // List Styles
    listContent: {
        paddingHorizontal: 15,
        paddingBottom: 20,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
    },
    emptyText: {
        fontSize: 16,
        marginTop: 20,
        marginBottom: 30,
        textAlign: 'center',
        lineHeight: 24,
    },
    shopButton: {
        paddingVertical: 14,
        paddingHorizontal: 30,
        borderRadius: 16, // Smoother radius
    },
    shopButtonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '800', // FeastFlow typography
    },
    cartRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        marginBottom: 12,
        borderRadius: 16,
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
            android: { elevation: 2 },
            web: { boxShadow: '0px 2px 8px rgba(0,0,0,0.04)' }
        }),
    },
    itemName: {
        flex: 1,
        fontSize: 15,
        fontWeight: '700',
        paddingRight: 10,
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
    },
    qtyButton: {
        padding: 6,
    },
    quantityText: {
        fontSize: 15,
        fontWeight: '700',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderLeftWidth: 1,
        borderRightWidth: 1,
        textAlign: 'center',
        minWidth: 35,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: '800',
        width: 70,
        textAlign: 'right',
    },
    removeButton: {
        paddingLeft: 12,
    },
    // --- Footer & Receipt Styles ---
    footer: {
        padding: 20,
        paddingBottom: Platform.OS === 'ios' ? 110 : 95, 
        borderTopWidth: 1,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: -6 }, shadowOpacity: 0.08, shadowRadius: 12 },
            android: { elevation: 15 },
            web: { boxShadow: '0px -4px 20px rgba(0,0,0,0.05)' }
        }),
    },
    receiptContainer: {
        gap: 8,
        marginBottom: 16,
    },
    billRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    billLabel: {
        fontSize: 14,
        fontWeight: '500',
    },
    billValue: {
        fontSize: 14,
        fontWeight: '600',
    },
    divider: {
        borderBottomWidth: 1,
        borderStyle: 'dashed', // Gives it a "receipt" look
        marginBottom: 16,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    totalLabel: {
        fontSize: 20,
        fontWeight: '800',
    },
    totalAmount: {
        fontSize: 26,
        fontWeight: '900', // Heavy bold for grand total
        letterSpacing: -0.5,
    },
    checkoutButton: {
        height: 60,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        ...Platform.select({
            ios: { shadowColor: theme.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6 },
            android: { elevation: 6 },
            web: { boxShadow: `0px 4px 12px ${theme.primary}50` }
        }),
    },
    checkoutButtonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '800',
    },
    clearCartButton: {
        alignItems: 'center',
        padding: 10,
    },
    clearText: {
        color: '#999',
        fontSize: 15,
        fontWeight: '600',
    }
});

export default Cart;