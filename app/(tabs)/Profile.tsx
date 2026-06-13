import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router'; // 🚀 IMPORTED STACK
import React from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ColorContext';

const DUMMY_USER = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    phone: "+1 555 123 4567",
};

// --- Reusable Profile Option Component ---
const ProfileOption: React.FC<{ 
    theme: any, 
    icon: string, 
    label: string, 
    onPress?: () => void, 
    showBorder?: boolean,
    rightElement?: React.ReactNode 
}> = ({ theme, icon, label, onPress, showBorder = true, rightElement }) => {
    const styles = createStyles(theme); 
    return (
        <TouchableOpacity 
            style={[styles.optionRow, showBorder && { borderBottomWidth: 1, borderBottomColor: theme.border }]} 
            onPress={onPress}
            disabled={!onPress}
        >
            <View style={[styles.iconWrapper, { backgroundColor: theme.primary + '15' }]}>
                <Ionicons name={icon as never} size={20} color={theme.primary} />
            </View>
            <Text style={[styles.optionLabel, { color: theme.text }]}>{label}</Text>
            
            {/* Render a custom right element (like a Switch) or default to the arrow */}
            {rightElement ? rightElement : <Ionicons name="chevron-forward" size={20} color={theme.textSecondary} />}
        </TouchableOpacity>
    );
};

const ProfileScreen = () => { 
    const router = useRouter(); 
    const { theme, setThemeOverride, activeOverride } = useTheme(); 
    const styles = createStyles(theme); 

    const handleLogout = () => {
        const msg = "Are you sure you want to log out?";
        if (Platform.OS === 'web') {
            if (window.confirm(msg)) router.replace('/Auth/Main');
        } else {
            Alert.alert("Log Out", msg, [
                { text: "Cancel", style: "cancel" },
                { text: "Log Out", style: "destructive", onPress: () => router.replace('/') }
            ]);
        }
    }

    const handleMockNavigation = (screenName: string) => {
        const msg = `Maps to ${screenName} screen`;
        Platform.OS === 'web' ? window.alert(msg) : Alert.alert('Navigate', msg);
    };

    // Determine the current toggle state for the Dark Mode switch
    const isDarkMode = activeOverride === 'dark' || (activeOverride === 'system' && theme.mode === 'dark');

    const toggleTheme = (value: boolean) => {
        setThemeOverride(value ? 'dark' : 'light');
    };

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            
            {/* 🚀 THIS HIDES THE DEFAULT EXPO ROUTER HEADER */}
            <Stack.Screen options={{ headerShown: false }} />

            <ScrollView style={styles.container} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                
                {/* --- Header/User Info --- */}
                <Animated.View entering={FadeInDown.duration(500)} style={styles.header}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person-circle" size={100} color={theme.primary} />
                        <TouchableOpacity 
                            style={[styles.editAvatarBtn, { backgroundColor: theme.card, borderColor: theme.border }]}
                            onPress={() => router.push('/EditProfile')}
                        >
                            <Ionicons name="camera" size={16} color={theme.text} />
                        </TouchableOpacity>
                    </View>
                    <Text style={[styles.userName, { color: theme.text }]}>{DUMMY_USER.name}</Text>
                    <Text style={[styles.userEmail, { color: theme.textSecondary }]}>{DUMMY_USER.email}</Text>
                </Animated.View>

                {/* --- Account Section --- */}
                <Animated.View entering={FadeInDown.delay(100).duration(500)} style={styles.sectionContainer}>
                    <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>Account</Text>
                    <View style={[styles.cardGroup, { backgroundColor: theme.card }]}>
                        
                        <ProfileOption 
                            theme={theme} icon="person-outline" label="Edit Profile" 
                            onPress={() => router.push('/EditProfile')} 
                        />
                        
                        {/* 🚀 ROUTED TO SAVED ADDRESSES */}
                        <ProfileOption 
                            theme={theme} icon="location-outline" label="Saved Addresses" 
                            onPress={() => router.push('/SavedAddresses')} 
                        />
                        {/* 🚀 ROUTED TO PAYMENT METHODS */}
                        <ProfileOption 
                            theme={theme} icon="card-outline" label="Payment Methods" 
                            onPress={() => router.push('/PaymentMethods')} 
                            showBorder={false} // Last item hides border
                        />
                    </View>
                </Animated.View>

                {/* --- Preferences Section --- */}
                <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.sectionContainer}>
                    <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>Preferences</Text>
                    <View style={[styles.cardGroup, { backgroundColor: theme.card }]}>
                        <ProfileOption 
                            theme={theme} icon="notifications-outline" label="Notifications" 
                            onPress={() => handleMockNavigation('Notifications')} 
                        />
                        {/* 🔥 Interactive Theme Toggle */}
                        <ProfileOption 
                            theme={theme} icon="moon-outline" label="Dark Mode" 
                            showBorder={false}
                            rightElement={
                                <Switch 
                                    value={isDarkMode} 
                                    onValueChange={toggleTheme}
                                    trackColor={{ false: theme.border, true: theme.primary }}
                                    thumbColor="#ffffff"
                                />
                            }
                        />
                    </View>
                </Animated.View>

                {/* --- Support Section --- */}
                <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.sectionContainer}>
                    <Text style={[styles.sectionHeader, { color: theme.textSecondary }]}>Support</Text>
                    <View style={[styles.cardGroup, { backgroundColor: theme.card }]}>
                        <ProfileOption 
                            theme={theme} icon="help-buoy-outline" label="Help & Support" 
                            onPress={() => handleMockNavigation('Help')} 
                        />
                        <ProfileOption 
                            theme={theme} icon="shield-checkmark-outline" label="Privacy Policy" 
                            onPress={() => handleMockNavigation('Policy')} 
                            showBorder={false}
                        />
                    </View>
                </Animated.View>

                {/* --- Logout Button --- */}
                <Animated.View entering={FadeInDown.delay(400).duration(500)}>
                    <TouchableOpacity style={[styles.logoutButton, { backgroundColor: theme.danger + '10' }]} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={22} color={theme.danger} />
                        <Text style={[styles.logoutText, { color: theme.danger }]}>Log Out</Text>
                    </TouchableOpacity>
                </Animated.View>

            </ScrollView>
        </SafeAreaView>
    );
};

// --- DYNAMIC STYLES ---
const createStyles = (theme: any) => StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: theme.background, 
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: Platform.OS === 'ios' ? 120 : 100, // Clears the floating tab bar
    },
    header: {
        alignItems: 'center',
        paddingVertical: 30,
        marginBottom: 10,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 15,
    },
    editAvatarBtn: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    userName: {
        fontSize: 26,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    userEmail: {
        fontSize: 15,
        marginTop: 4,
    },
    sectionContainer: {
        marginBottom: 24,
        paddingHorizontal: 20,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 8,
        marginLeft: 4,
    },
    cardGroup: {
        borderRadius: 16,
        overflow: 'hidden',
        ...Platform.select({
            ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 },
            android: { elevation: 2 },
            web: { boxShadow: '0px 2px 8px rgba(0,0,0,0.04)' }
        }),
    },
    optionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    iconWrapper: {
        width: 36,
        height: 36,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    optionLabel: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
    },
    logoutButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
        marginTop: 10,
        marginHorizontal: 20,
        borderRadius: 16,
        gap: 8,
    },
    logoutText: {
        fontSize: 18,
        fontWeight: 'bold',
    }
});

export default ProfileScreen;