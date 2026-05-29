import { useState } from 'react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import TaskManager from './components/TaskManager';
import Timer from './components/Timer';
import QuoteWidget from './components/QuoteWidget';
import HooksReference from './components/HooksReference';

/**
 * Main Application Component
 * 
 * This PoC demonstrates React Hooks through a Productivity Dashboard.
 * 
 * Architecture:
 * - ThemeProvider wraps the entire app (useContext pattern)
 * - Each component showcases different hooks
 * - Custom hooks abstract reusable logic
 * 
 * Hooks demonstrated across the app:
 * ┌─────────────────┬──────────────────────────────────────┐
 * │ Hook            │ Where Used                           │
 * ├─────────────────┼──────────────────────────────────────┤
 * │ useState        │ TaskManager, QuoteWidget, App        │
 * │ useEffect       │ Timer, QuoteWidget, useFetch         │
 * │ useContext      │ All components (via useTheme)         │
 * │ useReducer      │ TaskManager                          │
 * │ useMemo         │ TaskManager, HooksReference, Theme   │
 * │ useCallback     │ TaskManager, Timer                   │
 * │ useRef          │ TaskManager, Timer, useFetch          │
 * │ useLocalStorage │ ThemeContext, TaskManager (custom)    │
 * │ useDebounce     │ TaskManager search (custom)           │
 * │ useTimer        │ Timer component (custom)              │
 * │ useFetch        │ QuoteWidget (custom)                  │
 * └─────────────────┴──────────────────────────────────────┘
 */

const AppContent = () => {
  const { theme, toggleTheme, isDark } = useTheme();
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="app" style={{
      background: theme.colors.bg,
      color: theme.colors.text,
      minHeight: '100vh',
    }}>
      {/* Navigation Header */}
      <header className="app-header" style={{
        background: theme.colors.bgSecondary,
        borderBottom: `1px solid ${theme.colors.border}`,
      }}>
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">⚛️</span>
            <div>
              <h1 className="logo-text" style={{ color: theme.colors.text }}>
                React Hooks PoC
              </h1>
              <p className="logo-subtitle" style={{ color: theme.colors.textSecondary }}>
                Productivity Dashboard — Demonstrating 11 hooks
              </p>
            </div>
          </div>

          <nav className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
              style={{
                color: activeTab === 'dashboard' ? theme.colors.primary : theme.colors.textSecondary,
                borderBottom: activeTab === 'dashboard' ? `2px solid ${theme.colors.primary}` : '2px solid transparent',
              }}
            >
              📊 Dashboard
            </button>
            <button
              className={`nav-tab ${activeTab === 'reference' ? 'active' : ''}`}
              onClick={() => setActiveTab('reference')}
              style={{
                color: activeTab === 'reference' ? theme.colors.primary : theme.colors.textSecondary,
                borderBottom: activeTab === 'reference' ? `2px solid ${theme.colors.primary}` : '2px solid transparent',
              }}
            >
              📖 Hooks Reference
            </button>
          </nav>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            style={{
              background: theme.colors.bgCard,
              border: `1px solid ${theme.colors.border}`,
              color: theme.colors.text,
            }}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? '☀️' : '🌙'} {isDark ? 'Light' : 'Dark'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {activeTab === 'dashboard' ? (
          <div className="dashboard-grid">
            <div className="grid-left">
              <TaskManager />
            </div>
            <div className="grid-right">
              <Timer />
              <QuoteWidget />
            </div>
          </div>
        ) : (
          <HooksReference />
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer" style={{
        background: theme.colors.bgSecondary,
        borderTop: `1px solid ${theme.colors.border}`,
        color: theme.colors.textMuted,
      }}>
        <p>
          🎓 React Hooks Proof of Concept — Frameworks & Design Course, 2026
        </p>
        <p>
          Built with React {/* React version */} + Vite • No external UI libraries
        </p>
      </footer>
    </div>
  );
};

/**
 * App wrapper with ThemeProvider
 * 
 * The ThemeProvider wraps the entire app, making theme data
 * available to all child components via useContext.
 */
const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
