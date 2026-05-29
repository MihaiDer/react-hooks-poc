import { memo } from 'react';
import { useTheme } from '../context/ThemeContext';
import useTimer from '../hooks/useTimer';

/**
 * Timer Component - Pomodoro Timer
 * 
 * Demonstrates:
 * - useTimer (custom hook) which internally uses useState, useEffect, useRef, useCallback
 * - memo() HOC for preventing unnecessary re-renders
 * - useTheme (custom context hook) for theming
 * 
 * The timer alternates between work (25 min) and break (5 min) sessions.
 */

const Timer = memo(() => {
  const { theme } = useTheme();
  const {
    minutes,
    seconds,
    isRunning,
    mode,
    start,
    pause,
    reset,
    toggleMode,
    timeLeft,
    totalTime,
  } = useTimer(25);

  // Calculate progress percentage for the circular indicator
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="timer-card" style={{
      background: theme.colors.bgCard,
      border: `1px solid ${theme.colors.border}`,
    }}>
      <div className="timer-header">
        <h2 style={{ color: theme.colors.text }}>
          ⏱️ Pomodoro Timer
        </h2>
        <span className="hook-badge" style={{
          background: theme.colors.gradientSubtle,
          color: theme.colors.primary,
          border: `1px solid ${theme.colors.primary}30`,
        }}>
          useRef + useCallback
        </span>
      </div>

      <div className="timer-mode-toggle">
        <button
          className={`mode-btn ${mode === 'work' ? 'active' : ''}`}
          onClick={toggleMode}
          style={{
            background: mode === 'work' ? theme.colors.primary : 'transparent',
            color: mode === 'work' ? '#fff' : theme.colors.textSecondary,
            border: `1px solid ${mode === 'work' ? theme.colors.primary : theme.colors.border}`,
          }}
        >
          🎯 Work
        </button>
        <button
          className={`mode-btn ${mode === 'break' ? 'active' : ''}`}
          onClick={toggleMode}
          style={{
            background: mode === 'break' ? theme.colors.success : 'transparent',
            color: mode === 'break' ? '#fff' : theme.colors.textSecondary,
            border: `1px solid ${mode === 'break' ? theme.colors.success : theme.colors.border}`,
          }}
        >
          ☕ Break
        </button>
      </div>

      <div className="timer-display">
        <svg className="timer-svg" viewBox="0 0 260 260">
          {/* Background circle */}
          <circle
            cx="130"
            cy="130"
            r="120"
            fill="none"
            stroke={theme.colors.border}
            strokeWidth="6"
          />
          {/* Progress circle */}
          <circle
            cx="130"
            cy="130"
            r="120"
            fill="none"
            stroke={mode === 'work' ? theme.colors.primary : theme.colors.success}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            transform="rotate(-90 130 130)"
            style={{ transition: 'stroke-dashoffset 0.5s ease' }}
          />
        </svg>
        <div className="timer-text">
          <span className="timer-digits" style={{ color: theme.colors.text }}>
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
          <span className="timer-label" style={{ color: theme.colors.textSecondary }}>
            {mode === 'work' ? 'Focus Time' : 'Break Time'}
          </span>
        </div>
      </div>

      <div className="timer-controls">
        {!isRunning ? (
          <button
            className="timer-btn primary"
            onClick={start}
            style={{
              background: theme.colors.gradient,
              color: '#fff',
            }}
          >
            ▶ Start
          </button>
        ) : (
          <button
            className="timer-btn"
            onClick={pause}
            style={{
              background: theme.colors.warning + '20',
              color: theme.colors.warning,
              border: `1px solid ${theme.colors.warning}40`,
            }}
          >
            ⏸ Pause
          </button>
        )}
        <button
          className="timer-btn"
          onClick={reset}
          style={{
            background: theme.colors.danger + '20',
            color: theme.colors.danger,
            border: `1px solid ${theme.colors.danger}40`,
          }}
        >
          ↺ Reset
        </button>
      </div>

      <div className="timer-info" style={{
        color: theme.colors.textMuted,
        borderTop: `1px solid ${theme.colors.border}`,
      }}>
        <small>
          <strong>Hooks used:</strong> useRef stores the interval ID without re-renders.
          useCallback memoizes start/pause/reset functions. useEffect manages the interval lifecycle.
        </small>
      </div>
    </div>
  );
});

Timer.displayName = 'Timer';

export default Timer;
