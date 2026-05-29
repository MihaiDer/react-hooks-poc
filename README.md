# React Hooks Proof of Concept — Productivity Dashboard

> **Course:** Frameworks & Design  
> **Type:** PoC App — Demonstrating React Hooks  
> **Date:** May 2026  
> **Tech Stack:** React 19 + Vite (zero external UI dependencies)

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Getting Started](#getting-started)
3. [Architecture](#architecture)
4. [Hooks Demonstrated](#hooks-demonstrated)
   - [Built-in Hooks](#built-in-hooks)
   - [Custom Hooks](#custom-hooks)
5. [Components](#components)
6. [Design Patterns](#design-patterns)
7. [Project Structure](#project-structure)

---

## 📖 Project Overview

This project is a **Proof of Concept (PoC)** application demonstrating how to effectively use **React Hooks** in a real-world application. Instead of isolated examples, all hooks are showcased within a cohesive **Productivity Dashboard** that includes:

- ✅ **Task Manager** — Full CRUD with filtering, sorting, and search
- ⏱️ **Pomodoro Timer** — Work/break countdown timer
- 💡 **Quote Widget** — Live API data fetching with fallback
- 🪝 **Hooks Reference** — Interactive documentation of all hooks used
- 🌓 **Theme System** — Dark/Light mode with persistence

### Why a Productivity Dashboard?

A productivity app naturally requires all major React patterns:
- Complex state management (tasks) → `useReducer`
- Persistent preferences (theme, tasks) → `useEffect` + `localStorage`
- Global state (theme) → `useContext`
- Performance optimization (filtered lists) → `useMemo` + `useCallback`
- DOM manipulation (input focus, timers) → `useRef`
- Side effects (API calls, intervals) → `useEffect`

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ 
- **npm** v8+

### Installation

```bash
# Clone or navigate to the project directory
cd react-hooks-poc

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│                   App.jsx                        │
│              (ThemeProvider wrapper)              │
├─────────────────────────────────────────────────┤
│                                                  │
│  ┌──────────────────┐  ┌──────────────────────┐ │
│  │   TaskManager     │  │      Timer           │ │
│  │                   │  │                      │ │
│  │ • useReducer      │  │ • useTimer (custom)  │ │
│  │ • useMemo         │  │ • useRef             │ │
│  │ • useCallback     │  │ • useCallback        │ │
│  │ • useRef          │  │ • useEffect          │ │
│  │ • useDebounce     │  │ • memo()             │ │
│  │ • useLocalStorage │  └──────────────────────┘ │
│  └──────────────────┘                            │
│                        ┌──────────────────────┐  │
│  ┌──────────────────┐  │   QuoteWidget        │  │
│  │ HooksReference   │  │                      │  │
│  │                  │  │ • useFetch (custom)   │  │
│  │ • useMemo        │  │ • useMemo            │  │
│  │ • useContext     │  │ • useState            │  │
│  └──────────────────┘  └──────────────────────┘  │
│                                                  │
│  ┌──────────────────────────────────────────────┐│
│  │           ThemeContext (useContext)           ││
│  │         useLocalStorage (persistence)        ││
│  └──────────────────────────────────────────────┘│
└─────────────────────────────────────────────────┘
```

---

## 🪝 Hooks Demonstrated

### Built-in Hooks

#### 1. `useState` — State Management

**What it does:** Adds local state to functional components.

**Where used:** TaskManager (form inputs), QuoteWidget (quote index), App (active tab)

```jsx
// Simple state for form input
const [newTaskText, setNewTaskText] = useState('');

// Lazy initialization — runs only on first render
const [storedValue, setStoredValue] = useState(() => {
  const item = localStorage.getItem(key);
  return item ? JSON.parse(item) : initialValue;
});
```

**Key concepts demonstrated:**
- Basic state updates with setter functions
- Lazy initialization for expensive computations
- Functional updates (`setState(prev => prev + 1)`)

---

#### 2. `useEffect` — Side Effects

**What it does:** Runs side effects after render — data fetching, subscriptions, timers, DOM manipulation.

**Where used:** Timer (interval management), QuoteWidget (auto-rotation), useLocalStorage (sync), useFetch (API calls)

```jsx
// Effect with cleanup — prevents memory leaks
useEffect(() => {
  const interval = setInterval(() => {
    setQuoteIndex(prev => prev + 1);
  }, 10000);

  // Cleanup function runs when component unmounts
  // or before the effect re-runs
  return () => clearInterval(interval);
}, []); // Empty deps = runs once on mount
```

**Key concepts demonstrated:**
- Dependency array (`[]` = mount only, `[dep]` = when dep changes)
- Cleanup functions for intervals and subscriptions
- AbortController for cancelling fetch requests

---

#### 3. `useContext` — Global State

**What it does:** Consumes values from React Context without prop drilling.

**Where used:** All components access the theme via `useTheme()` custom hook

```jsx
// Creating context
const ThemeContext = createContext();

// Providing values
<ThemeContext.Provider value={themeData}>
  {children}
</ThemeContext.Provider>

// Consuming in any child component
const { theme, toggleTheme, isDark } = useTheme();
```

**Key concepts demonstrated:**
- Context creation and Provider pattern
- Custom hook wrapper (`useTheme`) for cleaner API
- Error handling when used outside Provider

---

#### 4. `useReducer` — Complex State

**What it does:** Alternative to `useState` for complex state logic with multiple actions.

**Where used:** TaskManager — handles 7 different actions (ADD, DELETE, TOGGLE, EDIT, SET_PRIORITY, CLEAR_COMPLETED, LOAD_TASKS)

```jsx
// Reducer function — pure, predictable state transitions
const taskReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, { id: Date.now(), text: action.payload.text }];
    case 'DELETE_TASK':
      return state.filter(task => task.id !== action.payload.id);
    case 'TOGGLE_TASK':
      return state.map(task =>
        task.id === action.payload.id
          ? { ...task, completed: !task.completed }
          : task
      );
    default:
      return state;
  }
};

// Usage in component
const [tasks, dispatch] = useReducer(taskReducer, initialTasks);
dispatch({ type: 'ADD_TASK', payload: { text: 'New task' } });
```

**Why useReducer over useState:**
- Multiple actions that modify state differently
- Next state depends on previous state
- State logic is testable in isolation (pure function)
- Similar to Redux pattern but built into React

---

#### 5. `useMemo` — Computation Memoization

**What it does:** Memoizes the result of expensive computations. Only recalculates when dependencies change.

**Where used:** TaskManager (filtered & sorted task list, statistics), ThemeContext (context value), HooksReference (hooks data)

```jsx
// Only recalculates when tasks, search, filters, or sort change
const filteredAndSortedTasks = useMemo(() => {
  let result = [...tasks];

  // Filter by search
  if (debouncedSearch) {
    result = result.filter(task =>
      task.text.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }

  // Sort
  result.sort((a, b) => { /* sorting logic */ });

  return result;
}, [tasks, debouncedSearch, filterPriority, filterStatus, sortBy]);
```

**Key concepts demonstrated:**
- Expensive computation optimization
- Dependency tracking
- Preventing unnecessary re-renders of child components

---

#### 6. `useCallback` — Function Memoization

**What it does:** Memoizes callback functions to maintain referential equality between renders.

**Where used:** TaskManager (event handlers), Timer (control functions)

```jsx
// Without useCallback: new function created every render
// With useCallback: same function reference unless deps change
const handleToggleTask = useCallback((id) => {
  dispatch({ type: ACTIONS.TOGGLE_TASK, payload: { id } });
}, []); // No deps — dispatch is stable
```

**Why it matters:**
- Child components receiving callbacks as props won't re-render unnecessarily
- Works with `React.memo()` for optimized rendering
- Essential for performance in lists with many items

---

#### 7. `useRef` — Mutable References

**What it does:** Creates a mutable reference that persists across renders without causing re-renders.

**Where used:** Timer (stores interval ID), TaskManager (input focus), useFetch (mount tracking)

```jsx
// Store interval ID without re-rendering
const intervalRef = useRef(null);

useEffect(() => {
  intervalRef.current = setInterval(() => {
    setTimeLeft(prev => prev - 1);
  }, 1000);

  return () => clearInterval(intervalRef.current);
}, [isRunning]);

// DOM element reference for programmatic focus
const inputRef = useRef(null);
inputRef.current?.focus();
```

**Two use cases demonstrated:**
1. **Storing mutable values** (interval IDs, mount status) without re-renders
2. **DOM element access** (input focus after adding a task)

---

### Custom Hooks

Custom hooks are the mechanism for **extracting and reusing stateful logic** between components.

#### 8. `useLocalStorage` (custom)

**Purpose:** Syncs React state with the browser's localStorage API.

**Internal hooks used:** `useState` (with lazy initializer), `useEffect`

```jsx
const useLocalStorage = (key, initialValue) => {
  // Lazy initialization reads from localStorage only on first render
  const [storedValue, setStoredValue] = useState(() => {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  // Sync to localStorage whenever the value changes
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(storedValue));
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};
```

**Used in:** ThemeContext (theme persistence), TaskManager (task persistence)

---

#### 9. `useDebounce` (custom)

**Purpose:** Delays updating a value until the user stops changing it for a specified time.

**Internal hooks used:** `useState`, `useEffect` (with cleanup)

```jsx
const useDebounce = (value, delay = 300) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler); // Cleanup on change
  }, [value, delay]);

  return debouncedValue;
};
```

**Used in:** TaskManager search — prevents filtering the task list on every keystroke

---

#### 10. `useTimer` (custom)

**Purpose:** Implements a Pomodoro-style countdown timer with work/break modes.

**Internal hooks used:** `useState`, `useEffect`, `useRef`, `useCallback`

**Key design decisions:**
- `useRef` for interval ID — avoids re-renders when only the interval reference changes
- `useCallback` for control functions — prevents child component re-renders
- `useEffect` cleanup — prevents interval leaks on unmount

**Used in:** Timer component

---

#### 11. `useFetch` (custom)

**Purpose:** Generic data fetching hook with loading/error states and request cancellation.

**Internal hooks used:** `useState`, `useEffect`, `useRef`

**Key features:**
- AbortController for request cancellation
- Mount tracking to prevent state updates on unmounted components
- Automatic refetch capability

**Used in:** QuoteWidget — fetches quotes from an external API

---

## 🧩 Components

| Component | Description | Primary Hooks |
|-----------|-------------|---------------|
| `App` | Root component with theme provider and navigation | `useState`, `useContext` |
| `TaskManager` | CRUD task list with filtering and sorting | `useReducer`, `useMemo`, `useCallback`, `useRef` |
| `Timer` | Pomodoro countdown with work/break modes | `useTimer`, `memo()` |
| `QuoteWidget` | API-fetched quotes with fallback data | `useFetch`, `useMemo`, `useEffect` |
| `HooksReference` | Interactive documentation of all hooks | `useMemo`, `useContext` |

---

## 🎨 Design Patterns

### 1. Provider Pattern (Theme)
The `ThemeProvider` wraps the entire app, making theme data available to all descendants without prop drilling.

### 2. Reducer Pattern (Tasks)
Complex state is managed through a reducer with action types, following the Flux/Redux pattern built into React.

### 3. Custom Hook Extraction
Reusable logic is extracted into custom hooks (`useLocalStorage`, `useDebounce`, `useTimer`, `useFetch`), following the composition-over-inheritance principle.

### 4. Memoization Strategy
- `useMemo` for expensive derived data (filtered lists, statistics)
- `useCallback` for stable function references passed as props
- `React.memo()` HOC for preventing unnecessary component re-renders

### 5. Cleanup Pattern
All `useEffect` hooks that create subscriptions (intervals, fetch requests) return cleanup functions to prevent memory leaks.

---

## 📁 Project Structure

```
react-hooks-poc/
├── index.html                  # HTML entry point
├── package.json                # Dependencies and scripts
├── vite.config.js              # Vite configuration
├── README.md                   # This documentation
└── src/
    ├── main.jsx                # React DOM entry point
    ├── App.jsx                 # Root component
    ├── index.css               # Global styles
    ├── context/
    │   └── ThemeContext.jsx     # Theme context + useTheme hook
    ├── reducers/
    │   └── taskReducer.js      # Task reducer + action types
    ├── hooks/
    │   ├── useLocalStorage.js  # localStorage sync hook
    │   ├── useDebounce.js      # Value debouncing hook
    │   ├── useTimer.js         # Pomodoro timer hook
    │   └── useFetch.js         # Data fetching hook
    └── components/
        ├── TaskManager.jsx     # Task CRUD component
        ├── Timer.jsx           # Pomodoro timer component
        ├── QuoteWidget.jsx     # Quote display component
        └── HooksReference.jsx  # Hooks documentation component
```

---

## 📚 References

- [React Documentation — Hooks](https://react.dev/reference/react/hooks)
- [React Documentation — useState](https://react.dev/reference/react/useState)
- [React Documentation — useEffect](https://react.dev/reference/react/useEffect)
- [React Documentation — useContext](https://react.dev/reference/react/useContext)
- [React Documentation — useReducer](https://react.dev/reference/react/useReducer)
- [React Documentation — useMemo](https://react.dev/reference/react/useMemo)
- [React Documentation — useCallback](https://react.dev/reference/react/useCallback)
- [React Documentation — useRef](https://react.dev/reference/react/useRef)
- [Building Your Own Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks)
