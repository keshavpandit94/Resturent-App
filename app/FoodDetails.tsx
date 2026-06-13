import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router'; // 🚀 IMPORTED STACK
import React, { useState } from 'react';
import {
    Alert,
    Dimensions,
    Image,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useCart } from '../context/CartContext'; // Adjust path as needed
import { useTheme } from '../context/ColorContext'; // Adjust path as needed

const { width, height } = Dimensions.get('window');

const FoodDetails = () => {
  const { theme } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addToCart } = useCart();

  // 🚀 Read the item data passed from the MenuCard
  const params = useLocalSearchParams();
  const id = params.id as string;
  const name = params.name as string || 'Delicious Food';
  const price = parseFloat(params.price as string) || 9.99;
  const description = params.description as string || 'A wonderful meal prepared with the freshest ingredients.';
  const imageUri = params.imageUri as string || 'https://via.placeholder.com/400';

  // Local state for the quantity selector before adding to cart
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const highlightColor = theme.primary;
  const styles = createStyles(theme, highlightColor, insets);

  const handleAddToCart = () => {
    // Construct the item object
    const itemToAdd = { id, name, price, description, imageUri, quantity };
    
    // Add to global cart context
    addToCart(itemToAdd);

    // Feedback & Navigate back
    if (Platform.OS === 'web') {
      window.alert(`${quantity}x ${name} added to cart!`);
    } else {
      Alert.alert('Added to Cart 🛒', `${quantity}x ${name} was added to your cart.`);
    }
    router.back();
  };

  return (
    <View style={styles.container}>
      
      {/* 🚀 THIS HIDES THE DEFAULT EXPO ROUTER HEADER */}
      <Stack.Screen options={{ headerShown: false }} />

      {/* Floating Header Buttons (Absolute Positioned over Image) */}
      <View style={styles.floatingHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconButton} activeOpacity={0.8}>
          <Ionicons name="arrow-back" size={24} color={theme.text} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)} style={styles.iconButton} activeOpacity={0.8}>
          <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={24} color={isFavorite ? theme.danger : theme.text} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Image */}
        <Animated.View entering={FadeInDown.duration(600)}>
          <Image 
            source={{ uri: imageUri.replace('4B371C', highlightColor.substring(1)) }} 
            style={styles.heroImage}
            resizeMode="cover"
          />
        </Animated.View>

        {/* Content Sheet (Overlaps the image) */}
        <Animated.View entering={FadeInDown.delay(150).duration(500).springify()} style={styles.contentSheet}>
          
          <View style={styles.titleRow}>
            <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>{name}</Text>
          </View>

          <View style={styles.metaRow}>
            <View style={styles.metaPill}>
              <Ionicons name="star" size={16} color="#FFC107" />
              <Text style={[styles.metaText, { color: theme.text }]}>4.8 (120+)</Text>
            </View>
            <View style={styles.metaPill}>
              <Ionicons name="time-outline" size={16} color={theme.primary} />
              <Text style={[styles.metaText, { color: theme.text }]}>20-30 min</Text>
            </View>
            <View style={styles.metaPill}>
              <Ionicons name="flame-outline" size={16} color={theme.danger} />
              <Text style={[styles.metaText, { color: theme.text }]}>450 kcal</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <Text style={[styles.sectionTitle, { color: theme.text }]}>Description</Text>
          <Text style={[styles.description, { color: theme.textSecondary }]}>
            {description} This signature dish is made from scratch daily, ensuring the highest quality and perfect taste in every single bite.
          </Text>

          {/* Spacer to ensure scrolling past the sticky footer */}
          <View style={{ height: 100 }} />

        </Animated.View>
      </ScrollView>

      {/* Sticky Bottom Footer */}
      <Animated.View entering={FadeInUp.delay(300).duration(400)} style={styles.stickyFooter}>
        
        {/* Quantity Selector */}
        <View style={[styles.quantityBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <TouchableOpacity 
            style={styles.qtyBtn} 
            onPress={() => setQuantity(Math.max(1, quantity - 1))}
          >
            <Ionicons name="remove" size={20} color={theme.text} />
          </TouchableOpacity>
          
          <Text style={[styles.qtyText, { color: theme.text }]}>{quantity}</Text>
          
          <TouchableOpacity 
            style={styles.qtyBtn} 
            onPress={() => setQuantity(quantity + 1)}
          >
            <Ionicons name="add" size={20} color={theme.text} />
          </TouchableOpacity>
        </View>

        {/* Add to Cart Button */}
        <TouchableOpacity 
          style={[styles.addToCartBtn, { backgroundColor: highlightColor }]}
          onPress={handleAddToCart}
          activeOpacity={0.8}
        >
          <Text style={styles.addToCartText}>Add to Cart</Text>
          <Text style={styles.totalPrice}>${(price * quantity).toFixed(2)}</Text>
        </TouchableOpacity>

      </Animated.View>
    </View>
  );
};

// --- DYNAMIC STYLES ---
const createStyles = (theme: any, highlightColor: string, insets: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  floatingHeader: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? Math.max(insets.top, 40) : 40,
    left: 20,
    right: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.card, // Floating pill background
    justifyContent: 'center',
    alignItems: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 6 },
      android: { elevation: 5 },
      web: { boxShadow: '0px 4px 12px rgba(0,0,0,0.1)' }
    }),
  },
  heroImage: {
    width: width,
    height: height * 0.45, // Takes up 45% of the screen
  },
  contentSheet: {
    backgroundColor: theme.background,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    marginTop: -32, // Overlaps the image seamlessly
    padding: 24,
    minHeight: height * 0.6,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    flex: 1,
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
    flexWrap: 'wrap',
  },
  metaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.card,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.border,
    gap: 6,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    width: '100%',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    fontWeight: '500',
  },
  stickyFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 20,
    paddingBottom: Platform.OS === 'ios' ? Math.max(insets.bottom, 20) : 24,
    backgroundColor: theme.background,
    borderTopWidth: 1,
    gap: 16,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.05, shadowRadius: 10 },
      android: { elevation: 15 },
      web: { boxShadow: '0px -4px 15px rgba(0,0,0,0.05)' }
    }),
  },
  quantityBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 8,
  },
  qtyBtn: {
    padding: 12,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: '800',
    minWidth: 24,
    textAlign: 'center',
  },
  addToCartBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    borderRadius: 16,
    ...Platform.select({
      ios: { shadowColor: highlightColor, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 6 },
      android: { elevation: 4 },
      web: { boxShadow: `0px 4px 12px ${highlightColor}50` }
    }),
  },
  addToCartText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '800',
  },
  totalPrice: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '900',
  }
});

export default FoodDetails;