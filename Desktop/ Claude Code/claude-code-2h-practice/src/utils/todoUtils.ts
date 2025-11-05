import { Todo, FilterOptions } from '../types/todo';

export const filterTodos = (todos: readonly Todo[], filter: FilterOptions): Todo[] => {
  let filtered = [...todos];

  switch (filter.status) {
    case 'active':
      filtered = filtered.filter(todo => !todo.completed);
      break;
    case 'completed':
      filtered = filtered.filter(todo => todo.completed);
      break;
    default:
      break;
  }

  if (filter.priority) {
    filtered = filtered.filter(todo => todo.priority === filter.priority);
  }

  return sortTodos(filtered, filter.sortBy, filter.sortOrder);
};

export const sortTodos = (todos: Todo[], sortBy: FilterOptions['sortBy'], sortOrder: FilterOptions['sortOrder']): Todo[] => {
  const sortedTodos = [...todos];

  sortedTodos.sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'alphabetical':
        comparison = a.title.localeCompare(b.title);
        break;
      case 'priority':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        comparison = priorityOrder[b.priority] - priorityOrder[a.priority];
        break;
      case 'createdAt':
        comparison = a.createdAt.getTime() - b.createdAt.getTime();
        break;
      case 'updatedAt':
        comparison = a.updatedAt.getTime() - b.updatedAt.getTime();
        break;
      default:
        break;
    }

    return sortOrder === 'desc' ? -comparison : comparison;
  });

  return sortedTodos;
};

export const validateTodoForm = (data: { title: string; description?: string }): { isValid: boolean; errors: Record<string, string> } => {
  const errors: Record<string, string> = {};

  if (!data.title.trim()) {
    errors.title = 'Title is required';
  } else if (data.title.length > 200) {
    errors.title = 'Title must be less than 200 characters';
  }

  if (data.description && data.description.length > 500) {
    errors.description = 'Description must be less than 500 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export const getTodoStats = (todos: readonly Todo[]) => {
  const totalCount = todos.length;
  const completedCount = todos.filter(todo => todo.completed).length;
  const activeCount = totalCount - completedCount;
  
  const priorityStats = todos.reduce((acc, todo) => {
    acc[todo.priority] = (acc[todo.priority] || 0) + 1;
    return acc;
  }, {} as Record<Todo['priority'], number>);

  return {
    totalCount,
    completedCount,
    activeCount,
    completionRate: totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0,
    priorityStats
  };
};

export const debounce = <T extends (...args: any[]) => void>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};