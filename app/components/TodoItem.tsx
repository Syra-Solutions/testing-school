"use client";

import { useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import type { Todo } from "@/lib/types";
import { isTitleTooLong, normalizeTitle } from "@/lib/validation";

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
};

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);

  function startEdit() {
    setDraft(todo.title);
    setIsEditing(true);
  }

  function commitEdit() {
    if (normalizeTitle(draft).length > 0 && !isTitleTooLong(draft)) {
      onUpdate(todo.id, draft);
    }
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraft(todo.title);
    setIsEditing(false);
  }

  function handleEditKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      commitEdit();
    } else if (event.key === "Escape") {
      cancelEdit();
    }
  }

  function handleLabelKeyDown(event: ReactKeyboardEvent<HTMLSpanElement>) {
    if (event.key === "Enter") {
      startEdit();
    }
  }

  return (
    <li className="flex min-h-12 items-center gap-3 py-2">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.title}" as ${todo.completed ? "active" : "completed"}`}
        className="h-5 w-5"
      />

      {isEditing ? (
        <input
          type="text"
          value={draft}
          autoFocus
          onChange={(event) => setDraft(event.target.value)}
          onBlur={commitEdit}
          onKeyDown={handleEditKeyDown}
          className="flex-1 rounded border border-gray-300 px-2 py-1"
        />
      ) : (
        <span
          onDoubleClick={startEdit}
          onKeyDown={handleLabelKeyDown}
          tabIndex={0}
          role="button"
          aria-label={`Edit "${todo.title}"`}
          className={
            todo.completed
              ? "flex-1 text-gray-400 line-through"
              : "flex-1 text-gray-900"
          }
        >
          {todo.title}
        </span>
      )}

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.title}"`}
        className="rounded px-2 py-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
      >
        ×
      </button>
    </li>
  );
}
