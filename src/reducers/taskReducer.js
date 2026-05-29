/**
 * Task Reducer - Used with the useReducer hook.
 * 
 * useReducer is preferred over useState when:
 * - State logic is complex (multiple sub-values)
 * - Next state depends on previous state
 * - Multiple actions can modify state in different ways
 * 
 * This reducer manages a task list with CRUD operations,
 * similar to how Redux reducers work but built into React.
 */

// Action types as constants prevent typos
export const ACTIONS = {
  ADD_TASK: 'ADD_TASK',
  DELETE_TASK: 'DELETE_TASK',
  TOGGLE_TASK: 'TOGGLE_TASK',
  EDIT_TASK: 'EDIT_TASK',
  SET_PRIORITY: 'SET_PRIORITY',
  CLEAR_COMPLETED: 'CLEAR_COMPLETED',
  LOAD_TASKS: 'LOAD_TASKS',
};

// Initial tasks for demo purposes
export const initialTasks = [
  {
    id: 1,
    text: 'Learn useState and useEffect hooks',
    completed: true,
    priority: 'high',
    createdAt: new Date('2026-05-25').toISOString(),
  },
  {
    id: 2,
    text: 'Build a custom useLocalStorage hook',
    completed: true,
    priority: 'high',
    createdAt: new Date('2026-05-26').toISOString(),
  },
  {
    id: 3,
    text: 'Implement useReducer for task management',
    completed: false,
    priority: 'medium',
    createdAt: new Date('2026-05-27').toISOString(),
  },
  {
    id: 4,
    text: 'Create ThemeContext with useContext',
    completed: false,
    priority: 'medium',
    createdAt: new Date('2026-05-27').toISOString(),
  },
  {
    id: 5,
    text: 'Add Pomodoro timer with useRef',
    completed: false,
    priority: 'low',
    createdAt: new Date('2026-05-28').toISOString(),
  },
  {
    id: 6,
    text: 'Write project documentation',
    completed: false,
    priority: 'high',
    createdAt: new Date('2026-05-28').toISOString(),
  },
];

/**
 * The reducer function - a pure function that takes the current state
 * and an action, and returns the new state.
 */
export const taskReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.ADD_TASK:
      return [
        ...state,
        {
          id: Date.now(),
          text: action.payload.text,
          completed: false,
          priority: action.payload.priority || 'medium',
          createdAt: new Date().toISOString(),
        },
      ];

    case ACTIONS.DELETE_TASK:
      return state.filter(task => task.id !== action.payload.id);

    case ACTIONS.TOGGLE_TASK:
      return state.map(task =>
        task.id === action.payload.id
          ? { ...task, completed: !task.completed }
          : task
      );

    case ACTIONS.EDIT_TASK:
      return state.map(task =>
        task.id === action.payload.id
          ? { ...task, text: action.payload.text }
          : task
      );

    case ACTIONS.SET_PRIORITY:
      return state.map(task =>
        task.id === action.payload.id
          ? { ...task, priority: action.payload.priority }
          : task
      );

    case ACTIONS.CLEAR_COMPLETED:
      return state.filter(task => !task.completed);

    case ACTIONS.LOAD_TASKS:
      return action.payload;

    default:
      return state;
  }
};
