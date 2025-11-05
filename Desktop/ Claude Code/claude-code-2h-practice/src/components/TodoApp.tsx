import React from 'react';
import { TodoAppProps } from '../types/components';
import { TodoProvider } from './TodoContext';
import { ErrorBoundary } from './ErrorBoundary';
import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';
import { TodoFilters } from './TodoFilters';
import { TodoStats } from './TodoStats';
import '../styles/App.css';

const TodoApp: React.FC<TodoAppProps> = ({ 
  storageKey = 'todos',
  theme = 'light'
}) => {
  return (
    <ErrorBoundary>
      <TodoProvider storageKey={storageKey}>
        <div className={`todo-app todo-app--${theme}`}>
          <header className="todo-app__header">
            <h1 className="todo-app__title">Todo Application</h1>
            <TodoStats />
          </header>

          <main className="todo-app__main">
            <section className="todo-app__form-section">
              <TodoForm />
            </section>

            <section className="todo-app__filters-section">
              <TodoFilters />
            </section>

            <section className="todo-app__list-section">
              <TodoList />
            </section>
          </main>
        </div>
      </TodoProvider>
    </ErrorBoundary>
  );
};

export default TodoApp;