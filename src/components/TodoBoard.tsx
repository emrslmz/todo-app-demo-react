import React, { useMemo, useState } from "react";
import { useDebounce } from "../hooks/useDebounce";
import type { Todo } from "../types";

const FILTERS = [
  { key: "all", label: "Hepsi" },
  { key: "active", label: "Aktif" },
  { key: "completed", label: "Tamamlanan" },
];

function TodoRow({
  todo,
  onRemove,
  onToggle,
  onUpdate,
}: {
  todo: Todo;
  onRemove: (id: string) => void;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  const save = () => {
    onUpdate(todo.id, draft);
    setIsEditing(false);
  };

  return (
    <li className="flex flex-col gap-3 rounded-md border border-slate-200 bg-white p-3 md:flex-row md:items-center md:justify-between">
      <label className="flex flex-1 items-center gap-3">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="h-4 w-4 accent-cyan-600"
        />
        {!isEditing ? (
          <span
            className={`text-sm md:text-base ${
              todo.completed ? "text-slate-400 line-through" : "text-slate-700"
            }`}
          >
            {todo.title}
          </span>
        ) : (
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") save();
              if (event.key === "Escape") {
                setDraft(todo.title);
                setIsEditing(false);
              }
            }}
            autoFocus
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
          />
        )}
      </label>

      <div className="flex justify-end gap-2">
        {!isEditing ? (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
          >
            Duzenle
          </button>
        ) : (
          <button
            type="button"
            onClick={save}
            className="rounded-md border border-slate-800 bg-slate-800 px-3 py-1.5 text-sm text-white hover:bg-slate-700"
          >
            Kaydet
          </button>
        )}
        <button
          type="button"
          onClick={() => onRemove(todo.id)}
          className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"
        >
          Sil
        </button>
      </div>
    </li>
  );
}

export function TodoBoard({
  title,
  subtitle,
  todos,
  addTodo,
  removeTodo,
  updateTodo,
  toggleTodo,
}: {
  title: string;
  subtitle: string;
  todos: Todo[];
  addTodo: (title: string) => void;
  removeTodo: (id: string) => void;
  updateTodo: (id: string, title: string) => void;
  toggleTodo: (id: string) => void;
}) {
  const [newTodo, setNewTodo] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const debouncedQuery = useDebounce(query, 250);

  const filteredTodos = useMemo(() => {
    const withSearch = !debouncedQuery.trim()
      ? todos
      : todos.filter((todo) =>
          todo.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
        );

    if (filter === "active") {
      return withSearch.filter((todo) => !todo.completed);
    }

    if (filter === "completed") {
      return withSearch.filter((todo) => todo.completed);
    }

    return withSearch;
  }, [debouncedQuery, filter, todos]);

  const completedCount = todos.filter((todo) => todo.completed).length;

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    addTodo(newTodo);
    setNewTodo("");
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 md:p-5">
      <header>
        <p className="text-xs font-medium text-slate-500">{title}</p>
        <h2 className="mt-2 text-base font-semibold text-slate-900 md:text-lg">{subtitle}</h2>
      </header>

      <form onSubmit={handleAdd} className="mt-4 grid gap-2 md:grid-cols-[1fr_auto]">
        <input
          value={newTodo}
          onChange={(event) => setNewTodo(event.target.value)}
          placeholder="Yeni todo ekle..."
          className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
        />
        <button
          type="submit"
          className="rounded-md border border-slate-800 bg-slate-800 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          Ekle
        </button>
      </form>

      <input
        className="mt-3 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-slate-500"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Todo ara..."
      />

      <div className="mt-3 flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setFilter(item.key)}
            className={`rounded-md px-3 py-1.5 text-sm ${
              filter === item.key
                ? "border border-slate-800 bg-slate-800 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-4 text-sm text-slate-600">
        <span>Toplam: {todos.length}</span>
        <span>Tamamlanan: {completedCount}</span>
      </div>

      <ul className="mt-4 grid gap-2">
        {filteredTodos.map((todo) => (
          <TodoRow
            key={todo.id}
            todo={todo}
            onRemove={removeTodo}
            onToggle={toggleTodo}
            onUpdate={updateTodo}
          />
        ))}
      </ul>

      {filteredTodos.length === 0 && (
        <p className="mt-4 text-center text-sm text-slate-500">
          Aramana ve filtre secimine uygun todo bulunamadi.
        </p>
      )}
    </section>
  );
}

export default TodoBoard;
