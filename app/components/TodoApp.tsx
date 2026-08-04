"use client";

import { useTodos } from "@/app/hooks/useTodos";
import { AddTodoForm } from "./AddTodoForm";
import { FilterTabs } from "./FilterTabs";
import { ResetButton } from "./ResetButton";
import { TodoFooter } from "./TodoFooter";
import { TodoList } from "./TodoList";

export function TodoApp() {
  const {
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
  } = useTodos();

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 py-10">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">To-Do QA Practice</h1>
        <ResetButton onReset={reset} />
      </header>

      <AddTodoForm onAdd={addTodo} />

      <FilterTabs filter={filter} onFilterChange={setFilter} />

      <TodoList
        todos={visibleTodos}
        onToggle={toggleTodo}
        onUpdate={updateTodo}
        onDelete={deleteTodo}
      />

      <TodoFooter
        activeCount={activeCount}
        completedCount={completedCount}
        onClearCompleted={clearCompleted}
      />
    </div>
  );
}
