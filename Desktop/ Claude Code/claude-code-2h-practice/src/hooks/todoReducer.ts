import { Todo, TodoAppState, FilterOptions } from '../types/todo';

export interface TodoActionTypes {
  SET_TODOS: { payload: Todo[] };
  ADD_TODO: { payload: Todo };
  UPDATE_TODO: { payload: { id: string; updates: Partial<Todo> } };
  DELETE_TODO: { payload: string };
  SET_FILTER: { payload: Partial<FilterOptions> };
  SET_LOADING: { payload: boolean };
  SET_ERROR: { payload: string | null };
  CLEAR_COMPLETED: object;
  BULK_UPDATE: { payload: { ids: string[]; updates: Partial<Todo> } };
}

export type TodoAction = {
  [K in keyof TodoActionTypes]: { type: K } & TodoActionTypes[K];
}[keyof TodoActionTypes];

export const initialTodoState: TodoAppState = {
  todos: [],
  filter: {
    status: 'all',
    sortBy: 'createdAt',
    sortOrder: 'desc'
  },
  isLoading: false,
  error: null
};

export const todoReducer = (state: TodoAppState, action: TodoAction): TodoAppState => {
  switch (action.type) {
    case 'SET_TODOS':
      return {
        ...state,
        todos: action.payload,
        isLoading: false,
        error: null
      };

    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, action.payload],
        error: null
      };

    case 'UPDATE_TODO': {
      const { id, updates } = action.payload;
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === id
            ? { ...todo, ...updates, updatedAt: new Date() }
            : todo
        ),
        error: null
      };
    }

    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload),
        error: null
      };

    case 'SET_FILTER':
      return {
        ...state,
        filter: { ...state.filter, ...action.payload }
      };

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };

    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false
      };

    case 'CLEAR_COMPLETED':
      return {
        ...state,
        todos: state.todos.filter(todo => !todo.completed),
        error: null
      };

    case 'BULK_UPDATE': {
      const { ids, updates } = action.payload;
      return {
        ...state,
        todos: state.todos.map(todo =>
          ids.includes(todo.id)
            ? { ...todo, ...updates, updatedAt: new Date() }
            : todo
        ),
        error: null
      };
    }

    default:
      return state;
  }
};

export const todoActionCreators = {
  setTodos: (todos: Todo[]): TodoAction => ({
    type: 'SET_TODOS',
    payload: todos
  }),

  addTodo: (todo: Todo): TodoAction => ({
    type: 'ADD_TODO',
    payload: todo
  }),

  updateTodo: (id: string, updates: Partial<Todo>): TodoAction => ({
    type: 'UPDATE_TODO',
    payload: { id, updates }
  }),

  deleteTodo: (id: string): TodoAction => ({
    type: 'DELETE_TODO',
    payload: id
  }),

  setFilter: (filter: Partial<FilterOptions>): TodoAction => ({
    type: 'SET_FILTER',
    payload: filter
  }),

  setLoading: (loading: boolean): TodoAction => ({
    type: 'SET_LOADING',
    payload: loading
  }),

  setError: (error: string | null): TodoAction => ({
    type: 'SET_ERROR',
    payload: error
  }),

  clearCompleted: (): TodoAction => ({
    type: 'CLEAR_COMPLETED'
  }),

  bulkUpdate: (ids: string[], updates: Partial<Todo>): TodoAction => ({
    type: 'BULK_UPDATE',
    payload: { ids, updates }
  })
};