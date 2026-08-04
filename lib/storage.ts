import type { Todo } from "./types";

const STORAGE_KEY = "todos";

/**
 * [BUG-FREE ZONE] Loads the persisted todo list from localStorage.
 * Returns an empty array if localStorage is unavailable, empty, or
 * contains malformed/invalid data -- never throws.
 */
export function loadTodos(): Todo[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed;
  } catch {
    return [];
  }
}

/**
 * [BUG-FREE ZONE] Persists the given todo list to localStorage.
 */
export function saveTodos(todos: Todo[]): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Storage may be unavailable (private browsing, quota exceeded, etc.).
    // Fail silently -- persistence is best-effort, not a hard requirement.
  }
}

/**
 * [BUG-FREE ZONE] Clears the persisted todo list. Used exclusively by the
 * Reset control -- bypasses all mutation handlers.
 */
export function clearTodos(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore -- best-effort clear.
  }
}
