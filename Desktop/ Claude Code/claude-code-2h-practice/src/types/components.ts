import { Todo, FilterOptions } from './todo';

export interface TodoAppProps {
  initialTodos?: Todo[];
  storageKey?: string;
  theme?: 'light' | 'dark';
}

export interface TodoItemProps {
  todo: Todo;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  isEditing?: boolean;
  onEditStart?: () => void;
  onEditEnd?: () => void;
}

export interface TodoListProps {
  todos: readonly Todo[];
  filter: FilterOptions;
  onUpdate: (id: string, updates: Partial<Todo>) => void;
  onDelete: (id: string) => void;
  onBulkUpdate?: (ids: string[], updates: Partial<Todo>) => void;
}

export interface TodoFiltersProps {
  filter: FilterOptions;
  onFilterChange: (filter: Partial<FilterOptions>) => void;
  todoCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export interface TodoStatsProps {
  totalCount: number;
  completedCount: number;
  activeCount: number;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; retry: () => void }>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

export interface BulkActionsProps {
  selectedIds: string[];
  onSelectAll: () => void;
  onDeselectAll: () => void;
  onBulkComplete: () => void;
  onBulkDelete: () => void;
  totalCount: number;
}