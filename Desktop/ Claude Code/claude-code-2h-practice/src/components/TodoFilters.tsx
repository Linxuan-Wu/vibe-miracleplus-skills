import React, { useCallback } from 'react';
import { FilterOptions } from '../types/todo';
import { useTodoContext } from './TodoContext';
import { getTodoStats } from '../utils/todoUtils';

export const TodoFilters: React.FC = React.memo(() => {
  const { state, actions } = useTodoContext();
  const stats = getTodoStats(state.todos);

  const handleFilterChange = useCallback((updates: Partial<FilterOptions>) => {
    actions.setFilter(updates);
  }, [actions]);

  const handleClearCompleted = useCallback(() => {
    if (stats.completedCount > 0) {
      actions.clearCompleted();
    }
  }, [actions, stats.completedCount]);

  return (
    <div className="todo-filters">
      <div className="todo-filters__section">
        <h3 className="todo-filters__section-title">Filter by Status</h3>
        <div className="todo-filters__button-group">
          {(['all', 'active', 'completed'] as const).map((status) => (
            <button
              key={status}
              className={`todo-filters__button ${
                state.filter.status === status ? 'todo-filters__button--active' : ''
              }`}
              onClick={() => handleFilterChange({ status })}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status === 'all' && ` (${stats.totalCount})`}
              {status === 'active' && ` (${stats.activeCount})`}
              {status === 'completed' && ` (${stats.completedCount})`}
            </button>
          ))}
        </div>
      </div>

      <div className="todo-filters__section">
        <h3 className="todo-filters__section-title">Filter by Priority</h3>
        <div className="todo-filters__button-group">
          <button
            className={`todo-filters__button ${
              !state.filter.priority ? 'todo-filters__button--active' : ''
            }`}
            onClick={() => handleFilterChange({ priority: undefined })}
          >
            All Priorities
          </button>
          {(['high', 'medium', 'low'] as const).map((priority) => (
            <button
              key={priority}
              className={`todo-filters__button todo-filters__button--${priority} ${
                state.filter.priority === priority ? 'todo-filters__button--active' : ''
              }`}
              onClick={() => handleFilterChange({ priority })}
            >
              {priority.charAt(0).toUpperCase() + priority.slice(1)}
              {stats.priorityStats[priority] && ` (${stats.priorityStats[priority]})`}
            </button>
          ))}
        </div>
      </div>

      <div className="todo-filters__section">
        <h3 className="todo-filters__section-title">Sort</h3>
        <div className="todo-filters__controls">
          <select
            className="todo-filters__select"
            value={state.filter.sortBy}
            onChange={(e) => handleFilterChange({ 
              sortBy: e.target.value as FilterOptions['sortBy'] 
            })}
          >
            <option value="createdAt">Created Date</option>
            <option value="updatedAt">Updated Date</option>
            <option value="alphabetical">Alphabetical</option>
            <option value="priority">Priority</option>
          </select>

          <button
            className={`todo-filters__sort-order ${
              state.filter.sortOrder === 'desc' ? 'todo-filters__sort-order--desc' : ''
            }`}
            onClick={() => handleFilterChange({ 
              sortOrder: state.filter.sortOrder === 'asc' ? 'desc' : 'asc' 
            })}
            title={`Sort ${state.filter.sortOrder === 'asc' ? 'descending' : 'ascending'}`}
          >
            {state.filter.sortOrder === 'asc' ? '↑' : '↓'}
          </button>
        </div>
      </div>

      <div className="todo-filters__section">
        <h3 className="todo-filters__section-title">Actions</h3>
        <div className="todo-filters__actions">
          <button
            className="todo-filters__clear-button"
            onClick={handleClearCompleted}
            disabled={stats.completedCount === 0}
            title={`Clear ${stats.completedCount} completed todos`}
          >
            Clear Completed ({stats.completedCount})
          </button>
          
          <div className="todo-filters__stats">
            <span className="todo-filters__stat">
              Completion: {stats.completionRate}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
});