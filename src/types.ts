export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
};

export type TodoActions = {
  addTodo: (title: string) => void;
  removeTodo: (id: string) => void;
  toggleTodo: (id: string) => void;
  updateTodo: (id: string, title: string) => void;
};

export type TodoActionResult = {
  success: boolean;
  message: string;
};

export type TodoStoreState = TodoActions & {
  todos: Todo[];
  status: {
    loading: boolean;
    success: boolean;
    error: boolean;
  };
};
