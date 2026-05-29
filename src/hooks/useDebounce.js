import { useState, useEffect } from 'react';

/**
 * Custom hook that debounces a rapidly changing value.
 * Useful for search inputs to avoid excessive filtering/API calls.
 * Demonstrates: useState, useEffect (with cleanup)
 * 
 * @param {*} value - The value to debounce
 * @param {number} delay - The debounce delay in milliseconds
 * @returns {*} - The debounced value
 */
const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: cancel the timeout if value or delay changes
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export default useDebounce;
