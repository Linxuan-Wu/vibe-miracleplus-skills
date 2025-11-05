import React, { useState, useCallback, useRef, useEffect } from 'react';
import { TodoItemProps } from '../types/components';
import { Todo } from '../types/todo';
import { validateTodoForm } from '../utils/todoUtils';

export const TodoItem: React.FC<TodoItemProps> = React.memo(({
  todo,
  onUpdate,
  onDelete,
  isEditing = false,
  onEditStart,
  onEditEnd
}) => {
  const [localIsEditing, setLocalIsEditing] = useState(isEditing);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (localIsEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [localIsEditing]);

  const handleToggleComplete = useCallback(() => {
    onUpdate(todo.id, { completed: !todo.completed });
  }, [todo.id, todo.completed, onUpdate]);

  const handleDelete = useCallback(() => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo.id);
    }
  }, [todo.id, onDelete]);

  const handleStartEdit = useCallback(() => {
    setLocalIsEditing(true);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setErrors({});
    onEditStart?.();
  }, [todo.title, todo.description, onEditStart]);

  const handleCancelEdit = useCallback(() => {
    setLocalIsEditing(false);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setErrors({});
    onEditEnd?.();
  }, [todo.title, todo.description, onEditEnd]);

  const handleSaveEdit = useCallback(() => {
    const validation = validateTodoForm({
      title: editTitle,
      description: editDescription
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    onUpdate(todo.id, {
      title: editTitle.trim(),
      description: editDescription.trim() || ''
    });

    setLocalIsEditing(false);
    setErrors({});
    onEditEnd?.();
  }, [todo.id, editTitle, editDescription, onUpdate, onEditEnd]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      handleCancelEdit();
    }
  }, [handleSaveEdit, handleCancelEdit]);

  const handlePriorityChange = useCallback((priority: Todo['priority']) => {
    onUpdate(todo.id, { priority });
  }, [todo.id, onUpdate]);

  const getPriorityColor = (priority: Todo['priority']) => {
    switch (priority) {
      case 'high': return '#ff4757';
      case 'medium': return '#ffa726';
      case 'low': return '#66bb6a';
      default: return '#757575';
    }
  };

  const isOverdue = todo.dueDate && todo.dueDate < new Date() && !todo.completed;

  return (
    <div className={`todo-item ${todo.completed ? 'todo-item--completed' : ''} ${isOverdue ? 'todo-item--overdue' : ''}`}>
      <div className="todo-item__main">
        <input
          type="checkbox"
          className="todo-item__checkbox"
          checked={todo.completed}
          onChange={handleToggleComplete}
          aria-label={`Mark "${todo.title}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />

        <div className="todo-item__content">
          {localIsEditing ? (
            <div className="todo-item__edit-form">
              <input
                ref={inputRef}
                type="text"
                className={`todo-item__edit-input ${errors.title ? 'todo-item__edit-input--error' : ''}`}
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                onKeyDown={handleKeyDown}
                maxLength={200}
              />
              {errors.title && (
                <span className="todo-item__error">{errors.title}</span>
              )}
              
              <textarea
                className={`todo-item__edit-textarea ${errors.description ? 'todo-item__edit-textarea--error' : ''}`}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Description (optional)..."
                maxLength={500}
                rows={2}
              />
              {errors.description && (
                <span className="todo-item__error">{errors.description}</span>
              )}
            </div>
          ) : (
            <div className="todo-item__display">
              <h3 className="todo-item__title" onDoubleClick={handleStartEdit}>
                {todo.title}
              </h3>
              {todo.description && (
                <p className="todo-item__description">{todo.description}</p>
              )}
              <div className="todo-item__metadata">
                <span 
                  className="todo-item__priority"
                  style={{ backgroundColor: getPriorityColor(todo.priority) }}
                >
                  {todo.priority}
                </span>
                {todo.dueDate && (
                  <span className="todo-item__due-date">
                    Due: {todo.dueDate.toLocaleDateString()}
                  </span>
                )}
                <span className="todo-item__dates">
                  Created: {todo.createdAt.toLocaleDateString()}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="todo-item__actions">
        {localIsEditing ? (
          <div className="todo-item__edit-actions">
            <button
              className="todo-item__save-button"
              onClick={handleSaveEdit}
              disabled={!editTitle.trim()}
              title="Save changes"
            >
              ✓
            </button>
            <button
              className="todo-item__cancel-button"
              onClick={handleCancelEdit}
              title="Cancel editing"
            >
              ✕
            </button>
          </div>
        ) : (
          <div className="todo-item__display-actions">
            <select
              className="todo-item__priority-select"
              value={todo.priority}
              onChange={(e) => handlePriorityChange(e.target.value as Todo['priority'])}
              title="Change priority"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            
            <button
              className="todo-item__edit-button"
              onClick={handleStartEdit}
              title="Edit todo"
            >
              ✏️
            </button>
            
            <button
              className="todo-item__delete-button"
              onClick={handleDelete}
              title="Delete todo"
            >
              🗑️
            </button>
          </div>
        )}
      </div>
    </div>
  );
});