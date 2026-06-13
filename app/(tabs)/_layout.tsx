import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import React from 'react';
import { Platform, View } from 'react-native';
import { useTheme } from '../../context/ColorContext';

export default function TabLayout() {
  const { theme } = useTheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.textSecondary,

        // 🔥 Modern Floating Tab Bar
        tabBarStyle: {
          position: 'absolute',
          bottom: Platform.OS === 'ios' ? 25 : 15,
          left: 15,
          right: 15,
          height: 65,
          borderRadius: 20,
          backgroundColor: theme.card,
          borderTopWidth: 0,
          paddingBottom: 0,
          ...Platform.select({
            ios: {
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 10,
            },
            android: {
              elevation: 10,
            },
            web: {
              boxShadow: '0px 4px 10px rgba(0,0,0,0.1)',
            }
          }),
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginBottom: 5,
          fontWeight: '600',
        },
      }}
    >
      {/* 1. MENU */}
      <Tabs.Screen
        name="Menu"
        options={{
          title: 'Menu',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                backgroundColor: focused ? theme.primary + '20' : 'transparent',
              }}
            >
              <Ionicons name="restaurant" size={22} color={color} />
            </View>
          ),
        }}
      />

      {/* 2. CART */}
      <Tabs.Screen
        name="Cart"
        options={{
          title: 'Cart',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                backgroundColor: focused ? theme.primary + '20' : 'transparent',
              }}
            >
              <Ionicons name="cart" size={24} color={color} />
            </View>
          ),
        }}
      />

      {/* 3. HOME (Floating Button with Label) */}
      <Tabs.Screen
        name="Home"
        options={{
          title: 'Home',
          // tabBarShowLabel: false, // ⬅️ REMOVED THIS LINE so the "Home" name shows
          tabBarIcon: ({ focused }) => (
            <View
              style={{
                position: 'absolute',
                bottom: 8, // ⬅️ Shifted up slightly to make room for the text label below
                width: 45,
                height: 45,
                borderRadius: 25,
                backgroundColor: theme.primary,
                justifyContent: 'center',
                alignItems: 'center',
                transform: [{ scale: focused ? 1.05 : 1 }],
                ...Platform.select({
                  ios: {
                    shadowColor: theme.primary,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 5,
                  },
                  android: {
                    elevation: 8,
                  },
                  web: {
                    boxShadow: `0px 4px 10px ${theme.primary}50`,
                  }
                }),
              }}
            >
              <Ionicons name="home" size={22} color="#ffffff" />
            </View>
          ),
        }}
      />

      {/* 4. ORDER */}
      <Tabs.Screen
        name="Order"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                backgroundColor: focused ? theme.primary + '20' : 'transparent',
              }}
            >
              <Ionicons name="receipt" size={22} color={color} />
            </View>
          ),
        }}
      />

      {/* 5. PROFILE */}
      <Tabs.Screen
        name="Profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <View
              style={{
                backgroundColor: focused ? theme.primary + '20' : 'transparent',
              }}
            >
              <Ionicons name="person" size={22} color={color} />
            </View>
          ),
        }}
      />

      {/* Hide the default index route so it doesn't show up as an extra tab */}
      <Tabs.Screen 
        name="index" 
        options={{ 
          href: null, 
        }} 
      />

    </Tabs>
  );
}