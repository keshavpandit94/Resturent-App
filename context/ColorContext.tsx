import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

// --- Attractive Color Palettes ---

const LIGHT_COLORS = {
  primary: '#FF6B35',      // Vibrant FeastFlow Orange
  primaryLight: '#FFD8C9', // For soft backgrounds
  secondary: '#7209B7',    // Deep Purple (for a premium contrast)
  success: '#00C896',      // Modern Mint Green
  danger: '#FF4D6D',       // Soft Watermelon Red
  warning: '#FFB800',      // Vivid Yellow
  
  text: '#121212',         // Deep Onyx
  textSecondary: '#666666',
  textMuted: '#999999',

  background: '#FDFCFB',   // Softest Off-white
  surface: '#FFFFFF',      // Cards
  surfaceSubtle: '#F5F5F5',// Input fields/Backgrounds
  
  border: '#EEEEEE',
  glass: 'rgba(255, 255, 255, 0.7)', // Glassmorphism support
  shadow: '#000000',
};

const DARK_COLORS = {
  primary: '#FF6B35',      // Vibrant Orange
  primaryLight: '#3D2218', // Deep burnt orange tint
  secondary: '#B5179E',    // Neon Purple
  success: '#06D6A0',      // Neon Mint
  danger: '#FF4D6D',       // Bright Rose
  warning: '#FFD166',
  
  text: '#FFFFFF',         // Crisp White
  textSecondary: '#A0A0A0',
  textMuted: '#666666',

  background: '#0B0A0A',   // Pitch Black (True OLED)
  surface: '#161616',      // Elevated Layer 1 (Cards)
  surfaceSubtle: '#1E1E1E',// Elevated Layer 2 (Search bars)
  
  border: '#2A2A2A',
  glass: 'rgba(22, 22, 22, 0.8)',
  shadow: '#000000',
};

// --- Define Types ---
type ThemeMode = 'light' | 'dark';
type OverrideMode = 'light' | 'dark' | 'system';

// Expanded Theme Interface for a more "Modern" UI
interface Theme {
  mode: ThemeMode;
  primary: string;
  primaryLight: string;
  secondary: string;
  success: string;
  danger: string;
  warning: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  background: string;
  surface: string;
  surfaceSubtle: string;
  border: string;
  glass: string;
  shadow: string;
}

interface ColorContextType {
  theme: Theme;
  toggleTheme: () => void; 
  setThemeOverride: (mode: OverrideMode) => void;
  activeOverride: OverrideMode;
}

const ColorContext = createContext<ColorContextType | undefined>(undefined);

export const ColorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const deviceColorScheme = useColorScheme(); 
  const defaultDeviceMode: ThemeMode = deviceColorScheme === 'dark' ? 'dark' : 'light';
  const [activeOverride, setActiveOverride] = useState<OverrideMode>('system');

  const currentMode: ThemeMode = activeOverride === 'system' ? defaultDeviceMode : activeOverride;

  const toggleTheme = () => {
    setActiveOverride((prev) => {
      if (prev === 'system') return defaultDeviceMode === 'light' ? 'dark' : 'light';
      return prev === 'light' ? 'dark' : 'light';
    });
  };

  const setThemeOverride = (mode: OverrideMode) => setActiveOverride(mode);

  const theme = useMemo<Theme>(() => {
    const colors = currentMode === 'dark' ? DARK_COLORS : LIGHT_COLORS;
    return {
      mode: currentMode,
      ...colors,
    };
  }, [currentMode]);

  return (
    <ColorContext.Provider value={{ theme, toggleTheme, setThemeOverride, activeOverride }}>
      {children}
    </ColorContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ColorContext);
  if (context === undefined) throw new Error('useTheme must be used within a ColorProvider');
  return context;
};