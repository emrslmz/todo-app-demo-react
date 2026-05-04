import React from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import CoinPage from "./pages/CoinPage";
import NotFoundPage from "./pages/NotFoundPage";
import TodoPage from "./pages/TodoPage";

function App() {
  return (
    <>
      <nav className="mx-auto mt-6 flex w-full max-w-3xl gap-4 px-4">
        <Link
          to="/"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          Todo
        </Link>
        <Link
          to="/coin"
          className="text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          Coin
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<TodoPage />} />
        <Route path="/coin" element={<CoinPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
