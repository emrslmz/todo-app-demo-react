import React from "react";
import { useShallow } from "zustand/react/shallow";
import TodoBoard from "./TodoBoard";
import { useZustandTodoStore } from "../store/useZustandTodoStore";

export function ZustandTodoVersion() {
  const { todos, addTodo, removeTodo, toggleTodo, updateTodo } =
    useZustandTodoStore(
      useShallow((state) => ({
        todos: state.todos,
        addTodo: state.addTodo,
        removeTodo: state.removeTodo,
        toggleTodo: state.toggleTodo,
        updateTodo: state.updateTodo,
      })),
    );

  return (
    <TodoBoard
      title="Zustand"
      subtitle="Minimal store ve persist middleware"
      todos={todos}
      addTodo={addTodo}
      removeTodo={removeTodo}
      toggleTodo={toggleTodo}
      updateTodo={updateTodo}
    />
  );
}

export default ZustandTodoVersion;
