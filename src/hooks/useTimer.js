import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Custom hook for a Pomodoro-style countdown timer.
 * Demonstrates: useState, useEffect, useRef, useCallback
 * 
 * useRef is used to store the interval ID without causing re-renders.
 * useCallback memoizes the control functions to prevent unnecessary re-renders
 * of child components that receive these functions as props.
 * 
 * @param {number} initialMinutes - Starting time in minutes
 * @returns {Object} - Timer state and control functions
 */
const useTimer = (initialMinutes = 25) => {
  const [timeLeft, setTimeLeft] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('work'); // 'work' or 'break'
  const intervalRef = useRef(null);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Timer logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      // Switch modes when timer ends
      if (mode === 'work') {
        setMode('break');
        setTimeLeft(5 * 60); // 5 min break
      } else {
        setMode('work');
        setTimeLeft(initialMinutes * 60);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning, timeLeft, mode, initialMinutes]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const reset = useCallback(() => {
    setIsRunning(false);
    setTimeLeft(mode === 'work' ? initialMinutes * 60 : 5 * 60);
  }, [mode, initialMinutes]);

  const toggleMode = useCallback(() => {
    setIsRunning(false);
    if (mode === 'work') {
      setMode('break');
      setTimeLeft(5 * 60);
    } else {
      setMode('work');
      setTimeLeft(initialMinutes * 60);
    }
  }, [mode, initialMinutes]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return {
    minutes,
    seconds,
    isRunning,
    mode,
    start,
    pause,
    reset,
    toggleMode,
    timeLeft,
    totalTime: mode === 'work' ? initialMinutes * 60 : 5 * 60,
  };
};

export default useTimer;
