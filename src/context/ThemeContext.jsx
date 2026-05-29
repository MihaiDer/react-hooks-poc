import { createContext, useContext, useMemo } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

/**
 * Theme Context - Demonstrates the useContext hook pattern.
 * 
 * useContext provides a way to pass data through the component tree
 * without having to pass props down manually at every level.
 * 
 * Combined with useLocalStorage custom hook, the theme preference
 * persists across browser sessions.
 */

const ThemeContext = createContext();

// Theme definitions
const themes = {
  dark: {
    name: 'dark',
    colors: {
      bg: '#0a0a0f',
      bgSecondary: '#12121a',
      bgCard: '#1a1a2e',
      bgCardHover: '#22223a',
      bgInput: '#16162a',
      text: '#e8e8f0',
      textSecondary: '#8888a8',
      textMuted: '#555570',
      primary: '#7c5bf5',
      primaryLight: '#9b7ff7',
      primaryDark: '#5a3ad4',
      accent: '#f55b9a',
      accentLight: '#ff7eb3',
      success: '#4ade80',
      warning: '#fbbf24',
      danger: '#f87171',
      border: '#2a2a40',
      shadow: 'rgba(0, 0, 0, 0.3)',
      gradient: 'linear-gradient(135deg, #7c5bf5 0%, #f55b9a 100%)',
      gradientSubtle: 'linear-gradient(135deg, rgba(124,91,245,0.1) 0%, rgba(245,91,154,0.1) 100%)',
    },
  },
  light: {
    name: 'light',
    colors: {
      bg: '#f5f5fa',
      bgSecondary: '#eeeef5',
      bgCard: '#ffffff',
      bgCardHover: '#f8f8ff',
      bgInput: '#f0f0f8',
      text: '#1a1a2e',
      textSecondary: '#555570',
      textMuted: '#8888a8',
      primary: '#7c5bf5',
      primaryLight: '#9b7ff7',
      primaryDark: '#5a3ad4',
      accent: '#f55b9a',
      accentLight: '#ff7eb3',
      success: '#16a34a',
      warning: '#d97706',
      danger: '#dc2626',
      border: '#e0e0ea',
      shadow: 'rgba(0, 0, 0, 0.08)',
      gradient: 'linear-gradient(135deg, #7c5bf5 0%, #f55b9a 100%)',
      gradientSubtle: 'linear-gradient(135deg, rgba(124,91,245,0.08) 0%, rgba(245,91,154,0.08) 100%)',
    },
  },
};

export const ThemeProvider = ({ children }) => {
  // useLocalStorage persists theme choice across sessions
  const [themeName, setThemeName] = useLocalStorage('theme', 'dark');

  const theme = themes[themeName] || themes.dark;

  // useMemo prevents unnecessary re-computation of the context value
  const value = useMemo(
    () => ({
      theme,
      themeName,
      toggleTheme: () => setThemeName(prev => (prev === 'dark' ? 'light' : 'dark')),
      isDark: themeName === 'dark',
    }),
    [theme, themeName, setThemeName]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

/**
 * Custom hook to consume the ThemeContext.
 * This abstracts away the useContext call and adds error handling.
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
