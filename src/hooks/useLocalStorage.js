import { useState, useEffect } from 'react';

/**
 * Custom hook that persists state in localStorage.
 * Demonstrates: useState, useEffect
 * 
 * @param {string} key - The localStorage key
 * @param {*} initialValue - The initial value if nothing is stored
 * @returns {[*, Function]} - The stored value and a setter function
 */
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};

export default useLocalStorage;
