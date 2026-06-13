import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Image, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming
} from 'react-native-reanimated';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ColorContext';

interface MenuItem {
    id: string;
    name: string;
    price: number;
    description: string;
    imageUri: string;
}

const MenuCard: React.FC<{ item: MenuItem, style?: any }> = ({ item, style }) => { 
    const { theme } = useTheme(); 
    const { addToCart } = useCart();
    const router = useRouter(); 

    // --- Animation Shared Values ---
    const scale = useSharedValue(1);
    const rotateX = useSharedValue(0); // 3D Tilt Forward/Back
    const rotateY = useSharedValue(0); // 3D Tilt Left/Right
    const shadowOpacity = useSharedValue(0.1);
    const zIndex = useSharedValue(1);

    // --- Interaction Handlers ---
    
    // 1. Hover Effect (Desktop/Web)
    const onMouseEnter = () => {
        if (Platform.OS !== 'web') return;
        scale.value = withSpring(1.05); // Pop out slightly
        shadowOpacity.value = withTiming(0.2);
        zIndex.value = 10;
    };

    const onMouseLeave = () => {
        if (Platform.OS !== 'web') return;
        scale.value = withSpring(1);
        rotateX.value = withSpring(0);
        rotateY.value = withSpring(0);
        shadowOpacity.value = withTiming(0.1);
        zIndex.value = 1;
    };

    // 2. Click/Tap Effect (Physical Compression)
    const onPressIn = () => {
        scale.value = withSpring(0.92); // "Squeeze" effect
        rotateX.value = withSpring(10); // Tilt inward
    };

    const onPressOut = () => {
        scale.value = withSpring(1);
        rotateX.value = withSpring(0);
    };

    // --- Animated Styles ---
    const animatedStyle = useAnimatedStyle(() => ({
        zIndex: zIndex.value,
        shadowOpacity: shadowOpacity.value,
        transform: [
            { perspective: 1000 },
            { scale: scale.value },
            { rotateX: `${rotateX.value}deg` },
            { rotateY: `${rotateY.value}deg` },
        ],
    }));

    const handleAddToCart = () => {
        addToCart(item);
        if (Platform.OS === 'web') {
            window.alert(`${item.name} added!`);
        } else {
            Alert.alert('Success', `${item.name} added to cart!`);
        }
    };

    const styles = createStyles(theme);

    return (
        <Animated.View 
            style={[styles.wrapper, animatedStyle, style]}
            // @ts-ignore (Web-only props)
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <TouchableOpacity 
                activeOpacity={1}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                onPress={() => router.push({ pathname: '/FoodDetails', params: { ...item } })}
                style={styles.card}
            > 
                <View style={styles.imageContainer}>
                    <Image source={{ uri: item.imageUri }} style={styles.image} />
                    <View style={[styles.badge, { backgroundColor: theme.primary }]}>
                        <Text style={styles.badgeText}>BESTSELLER</Text>
                    </View>
                </View>
                
                <View style={styles.infoContainer}>
                    <Text style={[styles.name, { color: theme.text }]} numberOfLines={1}>
                        {item.name}
                    </Text>
                    <Text style={[styles.description, { color: theme.textSecondary }]} numberOfLines={2}>
                        {item.description}
                    </Text>
                    
                    <View style={styles.footer}>
                        <Text style={[styles.price, { color: theme.text }]}>
                            ${item.price.toFixed(2)}
                        </Text>
                        
                        <TouchableOpacity 
                            style={[styles.addButton, { backgroundColor: theme.primary }]} 
                            onPress={handleAddToCart}
                            activeOpacity={0.6}
                        >
                            <Ionicons name="cart-outline" size={20} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const createStyles = (theme: any) => StyleSheet.create({
    wrapper: {
        borderRadius: 24,
        backgroundColor: 'transparent',
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 10 },
                shadowRadius: 15,
            },
            android: { elevation: 10 },
            web: { cursor: 'pointer' }
        }),
    },
    card: {
        backgroundColor: theme.card,
        borderRadius: 24,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: theme.mode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
    },
    imageContainer: {
        width: '100%',
        height: 130,
        position: 'relative',
    },
    image: { width: '100%', height: '100%', resizeMode: 'cover' },
    badge: {
        position: 'absolute',
        bottom: 8,
        left: 8,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    badgeText: { color: '#FFF', fontSize: 9, fontWeight: '900' },
    infoContainer: { padding: 15 },
    name: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
    description: { fontSize: 12, fontWeight: '500', marginBottom: 15, height: 32 },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: { fontSize: 18, fontWeight: '900' },
    addButton: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: theme.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    }
});

export default MenuCard;