import React, { useEffect } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage.js";
import { useTodos } from "./hooks/useTodos.js";
import { Header } from "./components/layout/Header.jsx";
import { Footer } from "./components/layout/Footer.jsx";
import { TodoStats } from "./components/todo/TodoStats.jsx";
import { TodoForm } from "./components/todo/TodoForm.jsx";
import { TodoFilter } from "./components/todo/TodoFilter.jsx";
import { TodoItem } from "./components/todo/TodoItem.jsx";
import { Toast } from "./components/common/Toast.jsx";
import { BarChart2 } from "lucide-react";

export default function App() {
  const [theme, setTheme] = useLocalStorage("theme", "light");

  const {
    todos,
    addTodo,
    deleteTodo,
    toggleTodo,
    editTodo,
    clearCompleted,
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    stats,
    toast,
    closeToast,
  } = useTodos();

  // Dark mode için basit ve etkili çözüm
  useEffect(() => {
    const html = document.documentElement;

    if (theme === "dark") {
      html.classList.add("dark");
      html.style.colorScheme = "dark";
    } else {
      html.classList.remove("dark");
      html.style.colorScheme = "light";
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    // bg-gray-50 ve dark:bg-gray-900 class'larını kaldırıp manuel CSS'e bırakıyoruz
    <div className="min-h-screen transition-colors duration-300 font-sans">
      <div className="container mx-auto max-w-3xl px-4 min-h-screen flex flex-col">
        <Header theme={theme} toggleTheme={toggleTheme} />

        <main className="flex-1 py-4">
          <TodoStats stats={stats} onClearCompleted={clearCompleted} />

          <TodoForm onAdd={addTodo} />

          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 p-6 mb-8 transition-colors duration-300">
            <TodoFilter
              filter={filter}
              setFilter={setFilter}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              count={todos.length}
            />

            <div className="space-y-2">
              {todos.length > 0 ? (
                todos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onDelete={deleteTodo}
                    onToggle={toggleTodo}
                    onEdit={editTodo}
                  />
                ))
              ) : (
                <div className="py-16 text-center">
                  <div className="bg-gray-100 dark:bg-gray-700 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 dark:text-gray-500 transition-colors duration-300">
                    <BarChart2 size={40} />
                  </div>
                  <h3 className="text-gray-600 dark:text-gray-300 font-medium mb-1 transition-colors duration-300">
                    Görev Bulunamadı
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
                    {searchQuery
                      ? "Aramanızla eşleşen sonuç yok."
                      : "Listeniz boş, yeni bir görev ekleyin!"}
                  </p>
                </div>
              )}
            </div>
          </div>
        </main>

        <Footer />
        <Toast
          message={toast?.message}
          type={toast?.type}
          onClose={closeToast}
        />
      </div>
    </div>
  );
}
