import React, { useState, useCallback } from 'react';
import { Todo } from '../types/todo';
import { useTodoContext } from './TodoContext';
import { validateTodoForm } from '../utils/todoUtils';

export interface TodoFormProps {
  initialValues?: Partial<Pick<Todo, 'title' | 'description' | 'priority' | 'dueDate'>>;
  isLoading?: boolean;
  onCancel?: () => void;
}

export const TodoForm: React.FC<TodoFormProps> = ({ 
  initialValues,
  isLoading = false,
  onCancel 
}) => {
  const { actions } = useTodoContext();
  
  const [formData, setFormData] = useState({
    title: initialValues?.title || '',
    description: initialValues?.description || '',
    priority: initialValues?.priority || 'medium' as Todo['priority'],
    dueDate: initialValues?.dueDate || undefined
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = useCallback((
    field: keyof typeof formData,
    value: string | Date | undefined
  ) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  }, [errors]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = validateTodoForm(formData);
    
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    
    try {
      await actions.addTodo({
        title: formData.title.trim(),
        description: formData.description?.trim() || '',
        priority: formData.priority,
        dueDate: formData.dueDate,
        completed: false
      });
      
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: undefined
      });
      setErrors({});
    } catch (error) {
      console.error('Failed to add todo:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, actions]);

  const handleCancel = useCallback(() => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: undefined
    });
    setErrors({});
    onCancel?.();
  }, [onCancel]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      handleCancel();
    }
  }, [handleCancel]);

  return (
    <form className="todo-form" onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
      <div className="todo-form__field">
        <label htmlFor="todo-title" className="todo-form__label">
          Title *
        </label>
        <input
          id="todo-title"
          type="text"
          className={`todo-form__input ${errors.title ? 'todo-form__input--error' : ''}`}
          value={formData.title}
          onChange={(e) => handleInputChange('title', e.target.value)}
          placeholder="Enter todo title..."
          disabled={isLoading || isSubmitting}
          maxLength={200}
          autoFocus
        />
        {errors.title && (
          <span className="todo-form__error">{errors.title}</span>
        )}
      </div>

      <div className="todo-form__field">
        <label htmlFor="todo-description" className="todo-form__label">
          Description
        </label>
        <textarea
          id="todo-description"
          className={`todo-form__textarea ${errors.description ? 'todo-form__textarea--error' : ''}`}
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Enter description (optional)..."
          disabled={isLoading || isSubmitting}
          maxLength={500}
          rows={3}
        />
        {errors.description && (
          <span className="todo-form__error">{errors.description}</span>
        )}
      </div>

      <div className="todo-form__row">
        <div className="todo-form__field">
          <label htmlFor="todo-priority" className="todo-form__label">
            Priority
          </label>
          <select
            id="todo-priority"
            className="todo-form__select"
            value={formData.priority}
            onChange={(e) => handleInputChange('priority', e.target.value as Todo['priority'])}
            disabled={isLoading || isSubmitting}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="todo-form__field">
          <label htmlFor="todo-due-date" className="todo-form__label">
            Due Date
          </label>
          <input
            id="todo-due-date"
            type="date"
            className="todo-form__input"
            value={formData.dueDate ? formData.dueDate.toISOString().split('T')[0] : ''}
            onChange={(e) => handleInputChange('dueDate', e.target.value ? new Date(e.target.value) : undefined)}
            disabled={isLoading || isSubmitting}
            min={new Date().toISOString().split('T')[0]}
          />
        </div>
      </div>

      <div className="todo-form__actions">
        <button
          type="submit"
          className="todo-form__submit-button"
          disabled={isLoading || isSubmitting || !formData.title.trim()}
        >
          {isSubmitting ? 'Adding...' : 'Add Todo'}
        </button>
        
        {onCancel && (
          <button
            type="button"
            className="todo-form__cancel-button"
            onClick={handleCancel}
            disabled={isLoading || isSubmitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};