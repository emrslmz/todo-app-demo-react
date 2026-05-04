import React, { createContext, useContext, useMemo, useCallback } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { Todo, TodoActions } from "../types";

type TodoContextValue = TodoActions & {
  todos: Todo[];
};

const TodoContext = createContext<TodoContextValue | null>(null);

function createTodo(title: string) {
  return {
    id: crypto?.randomUUID ? crypto.randomUUID() : Math.random().toString(36).substring(2, 15),
    title,
    completed: false,
    createdAt: Date.now(),
  };
}

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const { value: todos, setValue: setTodos } = useLocalStorage<Todo[]>("todos-context", []);

  const addTodo = useCallback((title: string) => {
    try {
      const clean = title.trim();
      if (!clean) return;

      setTodos((prev) => [createTodo(clean), ...prev]);
    } catch (err) {
      console.error(err);
    }
  }, [setTodos]);

  const removeTodo = useCallback((id: string) => {
    try {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
    } catch (err) {
      console.error(err);
    }
  }, [setTodos]);

  const toggleTodo = useCallback((id: string) => {
    try {
      setTodos((prev) =>
        prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
      );
    } catch (err) {
      console.error(err);
    }
  }, [setTodos]);

  const updateTodo = useCallback((id: string, title: string) => {
    try {
      const clean = title.trim();
      if (!clean) return;

      setTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, title: clean } : todo)));
    } catch (err) {
      console.error(err);
    }
  }, [setTodos]);

  const actions = useMemo(
    () => ({ addTodo, removeTodo, toggleTodo, updateTodo }),
    [addTodo, removeTodo, toggleTodo, updateTodo],
  );

  const value = useMemo(() => ({ todos, ...actions }), [todos, actions]);

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
}

export function useTodoContext() {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodoContext must be used inside TodoProvider");
  }

  return context;
}

export default TodoContext;
