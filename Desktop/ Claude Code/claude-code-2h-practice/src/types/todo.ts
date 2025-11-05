export interface Todo {
  readonly id: string;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  readonly createdAt: Date;
  updatedAt: Date;
  description?: string;
  dueDate?: Date;
}

export interface FilterOptions {
  status: 'all' | 'active' | 'completed';
  priority?: 'low' | 'medium' | 'high' | undefined;
  sortBy: 'createdAt' | 'updatedAt' | 'priority' | 'alphabetical';
  sortOrder: 'asc' | 'desc';
}

export interface TodoAppState {
  readonly todos: readonly Todo[];
  readonly filter: FilterOptions;
  readonly isLoading: boolean;
  readonly error: string | null;
}

export interface TodoActions {
  addTodo: (todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTodo: (id: string, updates: Partial<Pick<Todo, 'title' | 'completed' | 'priority' | 'description' | 'dueDate'>>) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  setFilter: (filter: Partial<FilterOptions>) => void;
  clearCompleted: () => Promise<void>;
  bulkUpdate: (ids: string[], updates: Partial<Pick<Todo, 'completed' | 'priority'>>) => Promise<void>;
}

export interface TodoFormData {
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
}

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export interface TodoContextValue {
  state: TodoAppState;
  actions: TodoActions;
}

export interface UseErrorHandlerResult {
  error: Error | null;
  setError: (error: Error | null) => void;
  clearError: () => void;
  retry: () => void;
}