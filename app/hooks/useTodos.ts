"use client";

import { useState, useSyncExternalStore } from "react";
import type { Filter, Todo } from "@/lib/types";
import { clearTodos, loadTodos, saveTodos } from "@/lib/storage";
import { isTitleTooLong, normalizeTitle } from "@/lib/validation";

type Listener = () => void;

// In-memory mirror of the persisted todo list, read through
// useSyncExternalStore. This is React's sanctioned way to hydrate from an
// external, non-reactive source (localStorage) without a mount effect --
// the server snapshot and the pre-hydration client snapshot are both the
// empty array below, so there is never an SSR/client markup mismatch.
let snapshot: Todo[] = [];
let hydrated = false;
const listeners = new Set<Listener>();

function notify() {
  listeners.forEach((listener) => listener());
}

function setSnapshot(next: Todo[]) {
  snapshot = next;
  saveTodos(next);
  notify();
}

function subscribe(listener: Listener): () => void {
  listeners.add(listener);

  // Runs once, in React's commit-phase subscription (not render, not a
  // user useEffect) -- the correct place for this one-time side effect.
  if (!hydrated) {
    hydrated = true;
    snapshot = loadTodos();
    notify();
  }

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): Todo[] {
  return snapshot;
}

function getServerSnapshot(): Todo[] {
  return [];
}

export function useTodos() {
  const todos = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [filter, setFilter] = useState<Filter>("all");

  function addTodo(rawTitle: string) {
    const title = normalizeTitle(rawTitle);
    if (title.length === 0 || isTitleTooLong(rawTitle)) {
      return;
    }

    setSnapshot([
      ...todos,
      {
        id: crypto.randomUUID(),
        title,
        completed: false,
        createdAt: Date.now(),
      },
    ]);
  }

  function updateTodo(id: string, rawTitle: string) {
    const title = normalizeTitle(rawTitle);
    if (title.length === 0 || isTitleTooLong(rawTitle)) {
      return;
    }

    setSnapshot(
      todos.map((todo) => (todo.id === id ? { ...todo, title } : todo)),
    );
  }

  function toggleTodo(id: string) {
    setSnapshot(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  function deleteTodo(id: string) {
    setSnapshot(todos.filter((todo) => todo.id !== id));
  }

  function clearCompleted() {
    setSnapshot(todos.filter((todo) => !todo.completed));
  }

  function reset() {
    clearTodos();
    setSnapshot([]);
    setFilter("all");
  }

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  const activeCount = todos.filter((todo) => !todo.completed).length;
  const completedCount = todos.filter((todo) => todo.completed).length;

  return {
    todos,
    visibleTodos,
    filter,
    setFilter,
    activeCount,
    completedCount,
    addTodo,
    updateTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    reset,
  };
}
