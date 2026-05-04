import React from "react";
import { TodoProvider, useTodoContext } from "../context/TodoContext";
import TodoBoard from "./TodoBoard";

function ContextTodoInner() {
  const { todos, addTodo, removeTodo, toggleTodo, updateTodo } = useTodoContext();

  return (
    <TodoBoard
      title="Context API"
      subtitle="Provider + custom hook ile global state"
      todos={todos}
      addTodo={addTodo}
      removeTodo={removeTodo}
      toggleTodo={toggleTodo}
      updateTodo={updateTodo}
    />
  );
}

export function ContextTodoVersion() {
  return (
    <TodoProvider>
      <ContextTodoInner />
    </TodoProvider>
  );
}

export default ContextTodoVersion;
