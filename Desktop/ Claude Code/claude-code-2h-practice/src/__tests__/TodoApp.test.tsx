import { render, screen } from '@testing-library/react';
import TodoApp from '../components/TodoApp';

test('renders todo application title', () => {
  render(<TodoApp />);
  const titleElement = screen.getByText(/Todo Application/i);
  expect(titleElement).toBeInTheDocument();
});

test('renders empty state message when no todos', () => {
  render(<TodoApp />);
  const emptyMessage = screen.getByText(/No todos yet/i);
  expect(emptyMessage).toBeInTheDocument();
});

test('renders todo form', () => {
  render(<TodoApp />);
  const titleInput = screen.getByPlaceholderText(/Enter todo title/i);
  expect(titleInput).toBeInTheDocument();
});