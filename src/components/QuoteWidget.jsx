import { useState, useEffect, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
import useFetch from '../hooks/useFetch';

/**
 * QuoteWidget Component
 * 
 * Demonstrates:
 * - useFetch (custom hook) for API data fetching
 * - useState for managing local UI state
 * - useEffect for side effects
 * - useMemo for derived data
 * 
 * Fetches random quotes from a free API to demonstrate
 * real-world data fetching patterns with hooks.
 */

// Fallback quotes in case the API is unreachable
const FALLBACK_QUOTES = [
  { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
  { content: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { content: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { content: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { content: "Experience is the name everyone gives to their mistakes.", author: "Oscar Wilde" },
  { content: "In order to be irreplaceable one must always be different.", author: "Coco Chanel" },
  { content: "Java is to JavaScript what car is to carpet.", author: "Chris Heilmann" },
  { content: "Knowledge is power.", author: "Francis Bacon" },
  { content: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
];

const QuoteWidget = () => {
  const { theme } = useTheme();
  const [quoteIndex, setQuoteIndex] = useState(0);

  // === useFetch: Custom hook for data fetching ===
  const { data, loading, error, refetch } = useFetch(
    'https://dummyjson.com/quotes?limit=10'
  );

  // === useMemo: Derive the list of quotes from API data or fallback ===
  const quotes = useMemo(() => {
    if (data && data.quotes && data.quotes.length > 0) {
      return data.quotes.map(q => ({ content: q.quote, author: q.author }));
    }
    return FALLBACK_QUOTES;
  }, [data]);

  // === useMemo: Get current quote ===
  const currentQuote = useMemo(() => {
    return quotes[quoteIndex % quotes.length];
  }, [quotes, quoteIndex]);

  // Auto-rotate quotes every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIndex(prev => prev + 1);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleNextQuote = () => {
    setQuoteIndex(prev => prev + 1);
  };

  return (
    <div className="quote-card" style={{
      background: theme.colors.gradient,
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div className="quote-overlay">
        <div className="quote-header">
          <h2 style={{ color: '#fff' }}>💡 Inspiration</h2>
          <span className="hook-badge" style={{
            background: 'rgba(255,255,255,0.15)',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.25)',
          }}>
            useFetch + useMemo
          </span>
        </div>

        {loading ? (
          <div className="quote-loading">
            <div className="loading-spinner"></div>
            <p style={{ color: 'rgba(255,255,255,0.8)' }}>Fetching quotes...</p>
          </div>
        ) : (
          <div className="quote-content">
            <blockquote className="quote-text">
              "{currentQuote.content}"
            </blockquote>
            <cite className="quote-author">— {currentQuote.author}</cite>
          </div>
        )}

        <div className="quote-actions">
          <button className="quote-btn" onClick={handleNextQuote}>
            Next Quote →
          </button>
          <button className="quote-btn" onClick={refetch}>
            ↻ Refresh
          </button>
        </div>

        {error && (
          <p className="quote-error">
            ⚠ Using offline quotes ({error})
          </p>
        )}

        <div className="quote-info">
          <small style={{ color: 'rgba(255,255,255,0.5)' }}>
            <strong>Hooks used:</strong> useFetch custom hook wraps useEffect + useState + useRef for data fetching with AbortController.
            useMemo derives quote list and current quote.
          </small>
        </div>
      </div>
    </div>
  );
};

export default QuoteWidget;
