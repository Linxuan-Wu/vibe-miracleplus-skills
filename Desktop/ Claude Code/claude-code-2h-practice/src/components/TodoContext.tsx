import React, { createContext, useContext, useReducer, useCallback, useEffect, useMemo } from 'react';
import { TodoContextValue, Todo, FilterOptions } from '../types/todo';
import { TodoAppProps } from '../types/components';
import { todoReducer, initialTodoState, todoActionCreators } from '../hooks/todoReducer';
import { LocalStorageTodoService } from '../services/todoService';
import { useErrorHandler } from '../hooks/useErrorHandler';

const TodoContext = createContext<TodoContextValue | null>(null);

export const useTodoContext = (): TodoContextValue => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodoContext must be used within a TodoProvider');
  }
  return context;
};

export const TodoProvider: React.FC<React.PropsWithChildren<Pick<TodoAppProps, 'storageKey'>>> = ({ 
  children, 
  storageKey = 'todos' 
}) => {
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);
  const { setError } = useErrorHandler();
  
  const todoService = useMemo(() => new LocalStorageTodoService(storageKey), [storageKey]);

  const loadTodos = useCallback(async () => {
    try {
      dispatch(todoActionCreators.setLoading(true));
      const todos = await todoService.getAllTodos();
      dispatch(todoActionCreators.setTodos(todos));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load todos';
      dispatch(todoActionCreators.setError(errorMessage));
      setError(error instanceof Error ? error : new Error(errorMessage));
    }
  }, [todoService, setError]);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const actions = useMemo(() => ({
    addTodo: async (todoData: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => {
      try {
        dispatch(todoActionCreators.setLoading(true));
        const newTodo = await todoService.createTodo(todoData);
        dispatch(todoActionCreators.addTodo(newTodo));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to add todo';
        dispatch(todoActionCreators.setError(errorMessage));
        setError(error instanceof Error ? error : new Error(errorMessage));
      }
    },

    updateTodo: async (id: string, updates: Partial<Pick<Todo, 'title' | 'completed' | 'priority' | 'description' | 'dueDate'>>) => {
      try {
        await todoService.updateTodo(id, updates);
        dispatch(todoActionCreators.updateTodo(id, updates));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to update todo';
        dispatch(todoActionCreators.setError(errorMessage));
        setError(error instanceof Error ? error : new Error(errorMessage));
      }
    },

    deleteTodo: async (id: string) => {
      try {
        await todoService.deleteTodo(id);
        dispatch(todoActionCreators.deleteTodo(id));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to delete todo';
        dispatch(todoActionCreators.setError(errorMessage));
        setError(error instanceof Error ? error : new Error(errorMessage));
      }
    },

    setFilter: (filter: Partial<FilterOptions>) => {
      dispatch(todoActionCreators.setFilter(filter));
    },

    clearCompleted: async () => {
      try {
        const completedIds = state.todos
          .filter(todo => todo.completed)
          .map(todo => todo.id);
        
        await Promise.all(completedIds.map(id => todoService.deleteTodo(id)));
        dispatch(todoActionCreators.clearCompleted());
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to clear completed todos';
        dispatch(todoActionCreators.setError(errorMessage));
        setError(error instanceof Error ? error : new Error(errorMessage));
      }
    },

    bulkUpdate: async (ids: string[], updates: Partial<Pick<Todo, 'completed' | 'priority'>>) => {
      try {
        const operations = ids.map(id => ({ id, updates }));
        await todoService.batchUpdate(operations);
        dispatch(todoActionCreators.bulkUpdate(ids, updates));
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Failed to bulk update todos';
        dispatch(todoActionCreators.setError(errorMessage));
        setError(error instanceof Error ? error : new Error(errorMessage));
      }
    }
  }), [todoService, state.todos, setError]);

  const contextValue: TodoContextValue = useMemo(() => ({
    state,
    actions
  }), [state, actions]);

  return (
    <TodoContext.Provider value={contextValue}>
      {children}
    </TodoContext.Provider>
  );
};