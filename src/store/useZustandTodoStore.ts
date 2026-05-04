import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { TodoStoreState } from "../types";

function createTodo(title: string) {
  return {
    id: Math.random().toString(36).substring(2, 15),
    title,
    completed: false,
    createdAt: Date.now(),
  };
}

export const useZustandTodoStore = create<TodoStoreState>()(
  persist(
    (set) => ({
      todos: [],
      status: { loading: false, success: false, error: false },
      addTodo: (title: string) => {
        const clean = title.trim();

        if (!clean) {
          set(() => ({ status: { loading: false, success: false, error: true } }));
          return;
        }

        const todo = createTodo(clean);
        set((state) => ({
          todos: [todo, ...state.todos],
          status: { loading: false, success: true, error: false },
        }));
      },
      removeTodo: (id: string) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },
      toggleTodo: (id: string) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo,
          ),
        }));
      },
      updateTodo: (id: string, title: string) => {
        const clean = title.trim();

        if (!clean) {
          return;
        }

        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, title: clean } : todo,
          ),
        }));
      },
    }),
    {
      name: "todos-zustand",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
