import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withSpring,
    withTiming
} from 'react-native-reanimated';
import { useTheme } from '../context/ColorContext';

interface FeaturedCardProps {
    title: string;
    accentColor?: string;
    onPress?: () => void;
    cardWidth: number;
}

const FeaturedCard: React.FC<FeaturedCardProps> = ({ title, accentColor, onPress, cardWidth }) => {
    const { theme } = useTheme();
    const backgroundColor = accentColor || theme.primary;

    // --- Animation Shared Values ---
    const scale = useSharedValue(1);
    const rotateX = useSharedValue(0);
    const watermarkRotate = useSharedValue(-10);

    // --- Floating Watermark Animation ---
    useEffect(() => {
        watermarkRotate.value = withRepeat(
            withSequence(
                withTiming(-5, { duration: 2500 }),
                withTiming(-15, { duration: 2500 })
            ),
            -1,
            true
        );
    }, []);

    // --- Interaction Handlers ---
    const onPressIn = () => {
        scale.value = withSpring(0.94); // "Squeeze" into the screen
        rotateX.value = withSpring(12); // Perspective tilt
    };

    const onPressOut = () => {
        scale.value = withSpring(1);
        rotateX.value = withSpring(0);
    };

    const onHoverIn = () => {
        if (Platform.OS === 'web') {
            scale.value = withSpring(1.03); // Lift up
        }
    };

    // --- Animated Styles ---
    const animatedCardStyle = useAnimatedStyle(() => ({
        transform: [
            { perspective: 800 },
            { scale: scale.value },
            { rotateX: `${rotateX.value}deg` }
        ],
    }));

    const animatedWatermarkStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${watermarkRotate.value}deg` }]
    }));

    const getWatermarkIcon = () => {
        const lowerTitle = title.toLowerCase();
        if (lowerTitle.includes('delivery')) return 'bicycle';
        if (lowerTitle.includes('burger')) return 'fast-food';
        if (lowerTitle.includes('drink')) return 'cafe';
        if (lowerTitle.includes('pizza')) return 'pizza';
        return 'flame';
    };

    const styles = createStyles(theme, cardWidth, backgroundColor);

    return (
        <Animated.View 
            style={[styles.wrapper, animatedCardStyle]}
            // @ts-ignore (Web hover)
            onMouseEnter={onHoverIn}
            onMouseLeave={onPressOut}
        >
            <TouchableOpacity
                style={styles.card}
                onPress={onPress}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                activeOpacity={1}
            >
                {/* 3D Animated Background Decoration */}
                <Animated.View style={[styles.watermarkContainer, animatedWatermarkStyle]}>
                    <Ionicons 
                        name={getWatermarkIcon()} 
                        size={100} 
                        color="rgba(255,255,255,0.18)" 
                    />
                </Animated.View>

                <View style={styles.textContainer}>
                    <View style={styles.glassBadge}>
                        <Text style={styles.badgeText}>SPECIAL</Text>
                    </View>
                    <Text style={styles.cardTitle} numberOfLines={2}>{title}</Text>
                    <Text style={styles.subtitle}>Limited time offer</Text>
                </View>
                
                <View style={styles.actionRow}>
                   <View style={styles.iconContainer}>
                        <Ionicons name="chevron-forward" size={20} color={backgroundColor} />
                    </View>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
};

const createStyles = (theme: any, cardWidth: number, bgColor: string) => StyleSheet.create({
    wrapper: {
        width: cardWidth,
        height: 140,
        borderRadius: 28,
        ...Platform.select({
            ios: {
                shadowColor: bgColor,
                shadowOffset: { width: 0, height: 12 },
                shadowOpacity: 0.4,
                shadowRadius: 12,
            },
            android: { elevation: 10 },
            web: { cursor: 'pointer' }
        }),
    },
    card: {
        flex: 1,
        backgroundColor: bgColor,
        borderRadius: 28,
        overflow: 'hidden',
        padding: 18,
        justifyContent: 'space-between',
    },
    watermarkContainer: {
        position: 'absolute',
        top: -20,
        right: -20,
        zIndex: 0,
    },
    textContainer: {
        zIndex: 2,
        flex: 1,
        justifyContent: 'flex-start',
    },
    glassBadge: {
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    badgeText: {
        color: '#FFF',
        fontSize: 10,
        fontWeight: '900',
    },
    cardTitle: {
        fontSize: 19, 
        fontWeight: '900',
        color: '#ffffff',
        letterSpacing: -0.6,
        lineHeight: 22,
    },
    subtitle: {
        fontSize: 12,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.85)',
        marginTop: 4,
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        zIndex: 2,
    },
    iconContainer: {
        width: 38,
        height: 38,
        borderRadius: 14, // Modern Squircle look
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 5 },
            android: { elevation: 4 },
        }),
    }
});

export default FeaturedCard;