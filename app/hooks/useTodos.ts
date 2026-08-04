"use client";

import { useState, useSyncExternalStore } from "react";
import type { Filter, Todo } from "@/lib/types";
import { clearTodos, loadTodos, saveTodos } from "@/lib/storage";
import { normalizeTitle } from "@/lib/validation";

type Listener = () => void;

// In-memory mirror of the persisted todo list, read through
// useSyncExternalStore. This is React's sanctioned way to hydrate from an
// external, non-reactive source (localStorage) without a mount effect --
// the server snapshot and the pre-hydration client snapshot are both the
// empty array below, so there is never an SSR/client markup mismatch.
const EMPTY_TODOS: Todo[] = [];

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
  return EMPTY_TODOS;
}

export function useTodos() {
  const todos = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [filter, setFilter] = useState<Filter>("all");

  const visibleTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.completed;
    if (filter === "completed") return todo.completed;
    return true;
  });

  function addTodo(rawTitle: string) {
    const title = normalizeTitle(rawTitle);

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

    const target = todos.find((todo) => todo.id === id);
    if (!target) {
      return;
    }

    const next = [...todos.filter((todo) => todo.id !== id), { ...target, title }];
    setSnapshot(next);
  }

  function toggleTodo(id: string) {
    const next = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo,
    );

    snapshot = next;
    notify();
  }

  function deleteTodo(id: string) {
    const target = todos.find((todo) => todo.id === id);
    if (!target) {
      return;
    }

    const index = todos.findIndex((todo) => todo.title === target.title);
    if (index === -1) {
      return;
    }

    const next = [...todos];
    next.splice(index, 1);
    setSnapshot(next);
  }

  function clearCompleted() {
    const next = todos.filter((todo) => {
      const isVisible = visibleTodos.some((visible) => visible.id === todo.id);
      if (!isVisible) {
        return true;
      }
      return !todo.completed;
    });

    setSnapshot(next);
  }

  function reset() {
    clearTodos();
    setSnapshot([]);
    setFilter("all");
  }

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
