import { useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * HooksReference Component
 * 
 * An interactive reference card that shows all React hooks used in this PoC.
 * 
 * Demonstrates:
 * - useMemo for memoizing the hooks data array
 * - useTheme (useContext) for theming
 */

const HooksReference = () => {
  const { theme } = useTheme();

  // === useMemo: Memoize the hooks reference data ===
  const hooks = useMemo(() => [
    {
      name: 'useState',
      emoji: '📦',
      category: 'Built-in',
      description: 'Manages simple state values like form inputs, toggles, and counters.',
      usedIn: 'TaskManager, QuoteWidget',
      example: 'const [value, setValue] = useState(initial)',
    },
    {
      name: 'useEffect',
      emoji: '⚡',
      category: 'Built-in',
      description: 'Handles side effects: API calls, subscriptions, timers, and DOM updates.',
      usedIn: 'Timer, QuoteWidget, useLocalStorage',
      example: 'useEffect(() => { /* effect */ return cleanup; }, [deps])',
    },
    {
      name: 'useContext',
      emoji: '🌐',
      category: 'Built-in',
      description: 'Consumes context values without prop drilling. Powers the theme system.',
      usedIn: 'All components via useTheme',
      example: 'const value = useContext(MyContext)',
    },
    {
      name: 'useReducer',
      emoji: '🔄',
      category: 'Built-in',
      description: 'Manages complex state with actions/dispatch pattern, like mini-Redux.',
      usedIn: 'TaskManager (CRUD operations)',
      example: 'const [state, dispatch] = useReducer(reducer, init)',
    },
    {
      name: 'useMemo',
      emoji: '🧠',
      category: 'Built-in',
      description: 'Memoizes expensive computations. Only recalculates when dependencies change.',
      usedIn: 'TaskManager (filtered list), HooksReference',
      example: 'const value = useMemo(() => compute(a, b), [a, b])',
    },
    {
      name: 'useCallback',
      emoji: '📌',
      category: 'Built-in',
      description: 'Memoizes functions to prevent unnecessary re-renders of children.',
      usedIn: 'TaskManager (handlers), Timer (controls)',
      example: 'const fn = useCallback(() => { ... }, [deps])',
    },
    {
      name: 'useRef',
      emoji: '🎯',
      category: 'Built-in',
      description: 'Stores mutable values without re-renders. Access DOM elements directly.',
      usedIn: 'Timer (interval ID), TaskManager (input focus)',
      example: 'const ref = useRef(initialValue)',
    },
    {
      name: 'useLocalStorage',
      emoji: '💾',
      category: 'Custom',
      description: 'Persists state in localStorage. Syncs across tabs.',
      usedIn: 'ThemeContext, TaskManager',
      example: 'const [val, setVal] = useLocalStorage(key, default)',
    },
    {
      name: 'useDebounce',
      emoji: '⏳',
      category: 'Custom',
      description: 'Debounces rapidly changing values. Perfect for search inputs.',
      usedIn: 'TaskManager (search)',
      example: 'const debounced = useDebounce(value, 300)',
    },
    {
      name: 'useTimer',
      emoji: '⏱️',
      category: 'Custom',
      description: 'Pomodoro timer with start/pause/reset. Combines multiple hooks.',
      usedIn: 'Timer component',
      example: 'const { minutes, seconds, start } = useTimer(25)',
    },
    {
      name: 'useFetch',
      emoji: '🌐',
      category: 'Custom',
      description: 'Fetches data with loading/error states and AbortController.',
      usedIn: 'QuoteWidget',
      example: 'const { data, loading } = useFetch(url)',
    },
  ], []);

  const builtIn = hooks.filter(h => h.category === 'Built-in');
  const custom = hooks.filter(h => h.category === 'Custom');

  return (
    <div className="hooks-reference" style={{
      background: theme.colors.bgCard,
      border: `1px solid ${theme.colors.border}`,
    }}>
      <div className="hooks-ref-header">
        <h2 style={{ color: theme.colors.text }}>🪝 Hooks Reference</h2>
        <span className="hook-badge" style={{
          background: theme.colors.gradientSubtle,
          color: theme.colors.primary,
          border: `1px solid ${theme.colors.primary}30`,
        }}>
          {hooks.length} hooks used
        </span>
      </div>

      <div className="hooks-section">
        <h3 style={{ color: theme.colors.primary }}>Built-in Hooks ({builtIn.length})</h3>
        <div className="hooks-grid">
          {builtIn.map(hook => (
            <div
              key={hook.name}
              className="hook-card"
              style={{
                background: theme.colors.bgSecondary,
                border: `1px solid ${theme.colors.border}`,
              }}
            >
              <div className="hook-card-header">
                <span className="hook-emoji">{hook.emoji}</span>
                <span className="hook-name" style={{ color: theme.colors.primary }}>
                  {hook.name}
                </span>
              </div>
              <p className="hook-desc" style={{ color: theme.colors.textSecondary }}>
                {hook.description}
              </p>
              <code className="hook-example" style={{
                background: theme.colors.bgInput,
                color: theme.colors.accent,
              }}>
                {hook.example}
              </code>
              <div className="hook-used-in" style={{ color: theme.colors.textMuted }}>
                📍 {hook.usedIn}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="hooks-section">
        <h3 style={{ color: theme.colors.accent }}>Custom Hooks ({custom.length})</h3>
        <div className="hooks-grid">
          {custom.map(hook => (
            <div
              key={hook.name}
              className="hook-card custom"
              style={{
                background: theme.colors.bgSecondary,
                border: `1px solid ${theme.colors.accent}25`,
              }}
            >
              <div className="hook-card-header">
                <span className="hook-emoji">{hook.emoji}</span>
                <span className="hook-name" style={{ color: theme.colors.accent }}>
                  {hook.name}
                </span>
              </div>
              <p className="hook-desc" style={{ color: theme.colors.textSecondary }}>
                {hook.description}
              </p>
              <code className="hook-example" style={{
                background: theme.colors.bgInput,
                color: theme.colors.accent,
              }}>
                {hook.example}
              </code>
              <div className="hook-used-in" style={{ color: theme.colors.textMuted }}>
                📍 {hook.usedIn}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HooksReference;
