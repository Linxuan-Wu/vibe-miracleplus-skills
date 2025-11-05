import React from 'react';
import { useTodoContext } from './TodoContext';
import { getTodoStats } from '../utils/todoUtils';

export const TodoStats: React.FC = React.memo(() => {
  const { state } = useTodoContext();
  const stats = getTodoStats(state.todos);

  return (
    <div className="todo-stats">
      <div className="todo-stats__summary">
        <div className="todo-stats__item">
          <span className="todo-stats__value">{stats.totalCount}</span>
          <span className="todo-stats__label">Total</span>
        </div>
        
        <div className="todo-stats__item">
          <span className="todo-stats__value">{stats.activeCount}</span>
          <span className="todo-stats__label">Active</span>
        </div>
        
        <div className="todo-stats__item">
          <span className="todo-stats__value">{stats.completedCount}</span>
          <span className="todo-stats__label">Completed</span>
        </div>
        
        <div className="todo-stats__item">
          <span className="todo-stats__value">{stats.completionRate}%</span>
          <span className="todo-stats__label">Progress</span>
        </div>
      </div>

      {stats.totalCount > 0 && (
        <div className="todo-stats__progress-bar">
          <div 
            className="todo-stats__progress-fill"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
      )}

      <div className="todo-stats__priority-breakdown">
        {Object.entries(stats.priorityStats).map(([priority, count]) => (
          <div key={priority} className={`todo-stats__priority todo-stats__priority--${priority}`}>
            <span className="todo-stats__priority-count">{count}</span>
            <span className="todo-stats__priority-label">{priority}</span>
          </div>
        ))}
      </div>
    </div>
  );
});