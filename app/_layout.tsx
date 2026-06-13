import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { AppProviders } from '../providers/app-providers';

// ⬅️ CRITICAL FIX: Explicitly tells Expo Router to start at the new Main landing page
export const unstable_settings = {
  initialRouteName: 'Auth/Main', 
};

export default function RootLayout() {
  return (
    // 1. Wrap the entire application structure with AppProviders
    <AppProviders>
      
      {/* 2. Configure the main navigation stack & define the start screen */}
      <Stack initialRouteName="Auth/Main">

        {/* --- LANDING PAGE --- */}
        <Stack.Screen
          name="Auth/Main"
          options={{ headerShown: false }}
        />

        {/* --- AUTHENTICATION SCREENS --- */}
        <Stack.Screen
          name="Auth/Login"
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Auth/Signup"
          options={{ 
            headerShown: false, 
            presentation: 'modal' // Signup slides up from the bottom
          }}
        />

        {/* --- MAIN TABS (Home, Menu, Cart, etc.) --- */}
        <Stack.Screen
          name="(tabs)"
          options={{ headerShown: false }}
        />

        {/* --- CHECKOUT FLOW SCREENS --- */}
        {/* These screens are mounted over the existing navigation stack */}
        <Stack.Screen
          name="OrderPreview"
          options={{ 
            presentation: 'modal', 
            title: 'Confirm Order',
            headerBackTitle: 'Back'
          }}
        />
        <Stack.Screen
          name="CheckoutPayment"
          options={{ 
            presentation: 'modal', 
            title: 'Payment',
            headerBackTitle: 'Back'
          }}
        />

      </Stack> 

      {/* 3. Ensure the status bar matches the device theme (Light/Dark) */}
      <StatusBar style="auto" />
    </AppProviders>
  );
}