import { Todo } from '../types/todo';

export interface TodoServiceInterface {
  getAllTodos(): Promise<Todo[]>;
  createTodo(todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>): Promise<Todo>;
  updateTodo(id: string, updates: Partial<Todo>): Promise<Todo>;
  deleteTodo(id: string): Promise<void>;
  batchUpdate(operations: Array<{ id: string; updates: Partial<Todo> }>): Promise<Todo[]>;
}

export class LocalStorageTodoService implements TodoServiceInterface {
  constructor(private readonly storageKey: string = 'todos') {}

  async getAllTodos(): Promise<Todo[]> {
    try {
      const data = localStorage.getItem(this.storageKey);
      if (!data) return [];
      
      const todos = JSON.parse(data);
      return todos.map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
        updatedAt: new Date(todo.updatedAt),
        dueDate: todo.dueDate ? new Date(todo.dueDate) : undefined
      }));
    } catch (error) {
      console.error('Failed to load todos from localStorage:', error);
      return [];
    }
  }

  async createTodo(todoData: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>): Promise<Todo> {
    const todo: Todo = {
      ...todoData,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const todos = await this.getAllTodos();
    const updatedTodos = [...todos, todo];
    await this.saveTodos(updatedTodos);
    
    return todo;
  }

  async updateTodo(id: string, updates: Partial<Todo>): Promise<Todo> {
    const todos = await this.getAllTodos();
    const todoIndex = todos.findIndex(todo => todo.id === id);
    
    if (todoIndex === -1) {
      throw new Error(`Todo with id ${id} not found`);
    }

    const updatedTodo: Todo = {
      ...todos[todoIndex],
      ...updates,
      updatedAt: new Date()
    };

    todos[todoIndex] = updatedTodo;
    await this.saveTodos(todos);
    
    return updatedTodo;
  }

  async deleteTodo(id: string): Promise<void> {
    const todos = await this.getAllTodos();
    const filteredTodos = todos.filter(todo => todo.id !== id);
    await this.saveTodos(filteredTodos);
  }

  async batchUpdate(operations: Array<{ id: string; updates: Partial<Todo> }>): Promise<Todo[]> {
    const todos = await this.getAllTodos();
    const updateMap = new Map(operations.map(op => [op.id, op.updates]));

    const updatedTodos = todos.map(todo => {
      const updates = updateMap.get(todo.id);
      return updates 
        ? { ...todo, ...updates, updatedAt: new Date() }
        : todo;
    });

    await this.saveTodos(updatedTodos);
    return updatedTodos.filter(todo => updateMap.has(todo.id));
  }

  private async saveTodos(todos: Todo[]): Promise<void> {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(todos));
    } catch (error) {
      console.error('Failed to save todos to localStorage:', error);
      throw new Error('Failed to save todos');
    }
  }

  private generateId(): string {
    return `todo_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}