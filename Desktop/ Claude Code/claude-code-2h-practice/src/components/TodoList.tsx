import React, { useMemo, useState, useCallback } from 'react';
import { TodoItem } from './TodoItem';
import { useTodoContext } from './TodoContext';
import { filterTodos } from '../utils/todoUtils';

export const TodoList: React.FC = React.memo(() => {
  const { state, actions } = useTodoContext();
  const [editingId, setEditingId] = useState<string | null>(null);

  const filteredTodos = useMemo(() => {
    return filterTodos(state.todos, state.filter);
  }, [state.todos, state.filter]);

  const handleUpdate = useCallback((id: string, updates: Partial<any>) => {
    actions.updateTodo(id, updates);
  }, [actions]);

  const handleDelete = useCallback((id: string) => {
    actions.deleteTodo(id);
    if (editingId === id) {
      setEditingId(null);
    }
  }, [actions, editingId]);

  const handleEditStart = useCallback((id: string) => {
    setEditingId(id);
  }, []);

  const handleEditEnd = useCallback(() => {
    setEditingId(null);
  }, []);

  if (state.isLoading) {
    return (
      <div className="todo-list todo-list--loading">
        <div className="todo-list__spinner">Loading todos...</div>
      </div>
    );
  }

  if (state.error) {
    return (
      <div className="todo-list todo-list--error">
        <div className="todo-list__error-message">
          <h3>Error loading todos</h3>
          <p>{state.error}</p>
          <button 
            className="todo-list__retry-button"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (filteredTodos.length === 0) {
    const isEmpty = state.todos.length === 0;
    const isFiltered = state.todos.length > 0 && filteredTodos.length === 0;

    return (
      <div className="todo-list todo-list--empty">
        <div className="todo-list__empty-state">
          {isEmpty ? (
            <>
              <h3>No todos yet</h3>
              <p>Create your first todo to get started!</p>
            </>
          ) : isFiltered ? (
            <>
              <h3>No todos match your filters</h3>
              <p>Try adjusting your filter settings to see more todos.</p>
            </>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <div className="todo-list__header">
        <h2 className="todo-list__title">
          {filteredTodos.length} {filteredTodos.length === 1 ? 'todo' : 'todos'}
        </h2>
      </div>

      <div className="todo-list__items">
        {filteredTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            isEditing={editingId === todo.id}
            onEditStart={() => handleEditStart(todo.id)}
            onEditEnd={handleEditEnd}
          />
        ))}
      </div>
    </div>
  );
});