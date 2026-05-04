import { ContextTodoVersion } from "../components/ContextTodoVersion";
import { ZustandTodoVersion } from "../components/ZustandTodoVersion";
import { useLocalStorage } from "../hooks/useLocalStorage";
import React, { FC } from "react";

export enum TodoVersion {
  Context = "context",
  Zustand = "zustand",
}

const VERSION_LABELS: Record<TodoVersion, string> = {
  [TodoVersion.Context]: "Context API",
  [TodoVersion.Zustand]: "Zustand",
};

export const TodoPage: React.FC = () => {
  const { value: storedVersion, setValue: setActiveVersion } = useLocalStorage(
    "selected-version",
    TodoVersion.Context,
  );
  const activeVersion =
    storedVersion === TodoVersion.Zustand
      ? TodoVersion.Zustand
      : TodoVersion.Context;

  return (
    <main className="mx-auto grid w-full max-w-4xl gap-4 px-4 py-8 md:py-10">
      <header className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-700">
          React Todo Lab
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
          Ayni uygulama, iki farkli state yonetimi
        </h1>

        <div className="mt-4 flex gap-2">
          {Object.values(TodoVersion).map((version) => (
            <button
              key={version}
              type="button"
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                activeVersion === version
                  ? "bg-slate-900 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
              }`}
              onClick={() => setActiveVersion(version)}
            >
              {VERSION_LABELS[version]}
            </button>
          ))}
        </div>
      </header>

      {activeVersion === TodoVersion.Context ? (
        <ContextTodoVersion />
      ) : (
        <ZustandTodoVersion />
      )}
    </main>
  );
};

export default TodoPage;
