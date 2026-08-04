"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { MAX_TITLE_LENGTH, isTitleEmpty, isTitleTooLong } from "@/lib/validation";

type AddTodoFormProps = {
  onAdd: (title: string) => void;
};

export function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isTitleEmpty(value)) {
      return;
    }

    if (isTitleTooLong(value)) {
      setError(`Task text must be ${MAX_TITLE_LENGTH} characters or fewer.`);
      return;
    }

    onAdd(value);
    setValue("");
    setError(null);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-1">
      <div className="flex gap-2">
        <label htmlFor="new-todo" className="sr-only">
          New task
        </label>
        <input
          id="new-todo"
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setError(null);
          }}
          placeholder="What needs to be done?"
          className="flex-1 rounded border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Add
        </button>
      </div>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </form>
  );
}
