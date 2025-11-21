import { useState, useCallback, useMemo } from "react";
import { useLocalStorage } from "./useLocalStorage.js";
import { useToast } from "./useToast.js";
import { generateId, validateTodo } from "../utils/helpers.js";

export const useTodos = () => {
  const [todos, setTodos] = useLocalStorage("todos_v1", []);
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { toast, showToast, closeToast } = useToast();

  const addTodo = useCallback(
    (text) => {
      const error = validateTodo(text, todos);
      if (error) {
        showToast(error, "error");
        return false;
      }

      const newTodo = {
        id: generateId(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
      };

      setTodos((prev) => [newTodo, ...prev]);
      showToast("Görev başarıyla eklendi", "success");
      return true;
    },
    [todos, setTodos, showToast]
  );

  const deleteTodo = useCallback(
    (id) => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      showToast("Görev silindi", "info");
    },
    [setTodos, showToast]
  );

  const toggleTodo = useCallback(
    (id) => {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, completed: !todo.completed } : todo
        )
      );
    },
    [setTodos]
  );

  const editTodo = useCallback(
    (id, newText) => {
      const error = validateTodo(
        newText,
        todos.filter((t) => t.id !== id)
      );
      if (error) {
        showToast(error, "error");
        return false;
      }

      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === id ? { ...todo, text: newText.trim() } : todo
        )
      );
      showToast("Görev güncellendi", "success");
      return true;
    },
    [todos, setTodos, showToast]
  );

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
    showToast("Tamamlanan görevler temizlendi", "info");
  }, [setTodos, showToast]);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesFilter =
        filter === "all"
          ? true
          : filter === "completed"
          ? todo.completed
          : !todo.completed;

      const matchesSearch = todo.text
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [todos, filter, searchQuery]);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
    return { total, completed, active, percentage };
  }, [todos]);

  return {
    todos: filteredTodos,
    allTodosCount: todos.length,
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
  };
};
