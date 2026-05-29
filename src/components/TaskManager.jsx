import { useState, useReducer, useMemo, useCallback, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import useDebounce from '../hooks/useDebounce';
import useLocalStorage from '../hooks/useLocalStorage';
import { taskReducer, initialTasks, ACTIONS } from '../reducers/taskReducer';

/**
 * TaskManager Component
 * 
 * This is the core component demonstrating multiple hooks working together:
 * 
 * - useReducer: Complex state management for task CRUD operations
 * - useState: Simple state for form inputs and UI toggles
 * - useMemo: Memoized computation of filtered/sorted task list
 * - useCallback: Memoized event handlers to prevent child re-renders
 * - useRef: Direct DOM manipulation (input focus)
 * - useDebounce: Custom hook for debounced search
 * - useLocalStorage: Custom hook for persistent task storage
 */

const TaskManager = () => {
  const { theme } = useTheme();

  // === useLocalStorage: Load saved tasks or use initial data ===
  const [savedTasks, setSavedTasks] = useLocalStorage('tasks', null);

  // === useReducer: Complex state management ===
  // useReducer is chosen over useState because task management involves
  // multiple actions (add, delete, toggle, edit, clear) that modify state
  const [tasks, dispatch] = useReducer(
    taskReducer,
    savedTasks || initialTasks
  );

  // === useState: Simple UI state ===
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskPriority, setNewTaskPriority] = useState('medium');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  // === useRef: DOM reference for input focus ===
  const inputRef = useRef(null);

  // === useDebounce: Debounced search value ===
  // Avoids re-filtering the list on every keystroke
  const debouncedSearch = useDebounce(searchQuery, 300);

  // === useEffect: Sync tasks to localStorage whenever they change ===
  useEffect(() => {
    setSavedTasks(tasks);
  }, [tasks, setSavedTasks]);

  // === useMemo: Expensive computation memoization ===
  // Only recalculates when tasks, filters, or sort criteria change
  const filteredAndSortedTasks = useMemo(() => {
    let result = [...tasks];

    // Filter by search query
    if (debouncedSearch) {
      result = result.filter(task =>
        task.text.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // Filter by priority
    if (filterPriority !== 'all') {
      result = result.filter(task => task.priority === filterPriority);
    }

    // Filter by status
    if (filterStatus === 'active') {
      result = result.filter(task => !task.completed);
    } else if (filterStatus === 'completed') {
      result = result.filter(task => task.completed);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'priority': {
          const priorityOrder = { high: 0, medium: 1, low: 2 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        case 'name':
          return a.text.localeCompare(b.text);
        case 'date':
        default:
          return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    return result;
  }, [tasks, debouncedSearch, filterPriority, filterStatus, sortBy]);

  // === useMemo: Task statistics ===
  const stats = useMemo(() => ({
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    active: tasks.filter(t => !t.completed).length,
    highPriority: tasks.filter(t => t.priority === 'high' && !t.completed).length,
  }), [tasks]);

  // === useCallback: Memoized handlers ===
  // Prevents unnecessary re-renders of child components receiving these as props
  const handleAddTask = useCallback((e) => {
    e.preventDefault();
    if (newTaskText.trim()) {
      dispatch({
        type: ACTIONS.ADD_TASK,
        payload: { text: newTaskText.trim(), priority: newTaskPriority },
      });
      setNewTaskText('');
      // useRef: programmatically focus the input after adding
      inputRef.current?.focus();
    }
  }, [newTaskText, newTaskPriority]);

  const handleToggleTask = useCallback((id) => {
    dispatch({ type: ACTIONS.TOGGLE_TASK, payload: { id } });
  }, []);

  const handleDeleteTask = useCallback((id) => {
    dispatch({ type: ACTIONS.DELETE_TASK, payload: { id } });
  }, []);

  const handleClearCompleted = useCallback(() => {
    dispatch({ type: ACTIONS.CLEAR_COMPLETED });
  }, []);

  const priorityColors = {
    high: theme.colors.danger,
    medium: theme.colors.warning,
    low: theme.colors.success,
  };

  const priorityEmojis = {
    high: '🔴',
    medium: '🟡',
    low: '🟢',
  };

  return (
    <div className="task-manager" style={{
      background: theme.colors.bgCard,
      border: `1px solid ${theme.colors.border}`,
    }}>
      {/* Header */}
      <div className="task-header">
        <div>
          <h2 style={{ color: theme.colors.text }}>📋 Task Manager</h2>
          <p style={{ color: theme.colors.textSecondary }}>
            Powered by useReducer + useMemo + useCallback
          </p>
        </div>
        <div className="task-stats">
          <div className="stat" style={{ background: theme.colors.primary + '20', color: theme.colors.primary }}>
            <span className="stat-number">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat" style={{ background: theme.colors.success + '20', color: theme.colors.success }}>
            <span className="stat-number">{stats.completed}</span>
            <span className="stat-label">Done</span>
          </div>
          <div className="stat" style={{ background: theme.colors.warning + '20', color: theme.colors.warning }}>
            <span className="stat-number">{stats.active}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat" style={{ background: theme.colors.danger + '20', color: theme.colors.danger }}>
            <span className="stat-number">{stats.highPriority}</span>
            <span className="stat-label">Urgent</span>
          </div>
        </div>
      </div>

      {/* Add Task Form */}
      <form className="task-form" onSubmit={handleAddTask}>
        <div className="task-input-group">
          <input
            ref={inputRef}
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Add a new task..."
            className="task-input"
            style={{
              background: theme.colors.bgInput,
              color: theme.colors.text,
              border: `1px solid ${theme.colors.border}`,
            }}
          />
          <select
            value={newTaskPriority}
            onChange={(e) => setNewTaskPriority(e.target.value)}
            className="priority-select"
            style={{
              background: theme.colors.bgInput,
              color: theme.colors.text,
              border: `1px solid ${theme.colors.border}`,
            }}
          >
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
          <button
            type="submit"
            className="add-btn"
            style={{ background: theme.colors.gradient }}
          >
            + Add
          </button>
        </div>
      </form>

      {/* Filters & Search */}
      <div className="task-filters">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tasks... (debounced)"
            className="search-input"
            style={{
              background: theme.colors.bgInput,
              color: theme.colors.text,
              border: `1px solid ${theme.colors.border}`,
            }}
          />
          {searchQuery && (
            <span className="debounce-indicator" style={{ color: theme.colors.textMuted }}>
              ⏳ debounced
            </span>
          )}
        </div>
        <div className="filter-group">
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="filter-select"
            style={{
              background: theme.colors.bgInput,
              color: theme.colors.text,
              border: `1px solid ${theme.colors.border}`,
            }}
          >
            <option value="all">All Priorities</option>
            <option value="high">🔴 High</option>
            <option value="medium">🟡 Medium</option>
            <option value="low">🟢 Low</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
            style={{
              background: theme.colors.bgInput,
              color: theme.colors.text,
              border: `1px solid ${theme.colors.border}`,
            }}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
            style={{
              background: theme.colors.bgInput,
              color: theme.colors.text,
              border: `1px solid ${theme.colors.border}`,
            }}
          >
            <option value="date">Sort: Date</option>
            <option value="priority">Sort: Priority</option>
            <option value="name">Sort: Name</option>
          </select>
        </div>
      </div>

      {/* Task List */}
      <div className="task-list">
        {filteredAndSortedTasks.length === 0 ? (
          <div className="empty-state" style={{ color: theme.colors.textMuted }}>
            <span className="empty-icon">📭</span>
            <p>No tasks found</p>
          </div>
        ) : (
          filteredAndSortedTasks.map(task => (
            <div
              key={task.id}
              className={`task-item ${task.completed ? 'completed' : ''}`}
              style={{
                background: task.completed
                  ? theme.colors.bgInput
                  : theme.colors.bgSecondary,
                border: `1px solid ${theme.colors.border}`,
                borderLeft: `4px solid ${priorityColors[task.priority]}`,
              }}
            >
              <button
                className="task-check"
                onClick={() => handleToggleTask(task.id)}
                style={{
                  background: task.completed ? theme.colors.success : 'transparent',
                  border: `2px solid ${task.completed ? theme.colors.success : theme.colors.border}`,
                  color: task.completed ? '#fff' : 'transparent',
                }}
              >
                ✓
              </button>
              <div className="task-content">
                <span
                  className="task-text"
                  style={{
                    color: task.completed ? theme.colors.textMuted : theme.colors.text,
                    textDecoration: task.completed ? 'line-through' : 'none',
                  }}
                >
                  {task.text}
                </span>
                <div className="task-meta">
                  <span className="priority-badge" style={{
                    color: priorityColors[task.priority],
                    background: priorityColors[task.priority] + '15',
                  }}>
                    {priorityEmojis[task.priority]} {task.priority}
                  </span>
                  <span style={{ color: theme.colors.textMuted, fontSize: '0.75rem' }}>
                    {new Date(task.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <button
                className="delete-btn"
                onClick={() => handleDeleteTask(task.id)}
                style={{ color: theme.colors.danger }}
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {stats.completed > 0 && (
        <div className="task-footer" style={{ borderTop: `1px solid ${theme.colors.border}` }}>
          <button
            className="clear-btn"
            onClick={handleClearCompleted}
            style={{ color: theme.colors.danger }}
          >
            🗑 Clear {stats.completed} completed task{stats.completed !== 1 ? 's' : ''}
          </button>
        </div>
      )}

      <div className="hooks-info" style={{
        color: theme.colors.textMuted,
        borderTop: `1px solid ${theme.colors.border}`,
      }}>
        <small>
          <strong>Hooks used:</strong> useReducer manages task CRUD • useMemo memoizes filtered list & stats •
          useCallback prevents handler re-creation • useRef focuses input after adding • useDebounce delays search filtering
        </small>
      </div>
    </div>
  );
};

export default TaskManager;
