"use client";

type TodoFooterProps = {
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

export function TodoFooter({
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFooterProps) {
  const totalCount = activeCount + completedCount;
  const label = totalCount === 1 ? "1 item left" : `${activeCount} items left`;

  return (
    <footer className="flex items-center justify-between border-t border-gray-200 pt-4 text-sm text-gray-600">
      <span>{label}</span>
      <button
        type="button"
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="rounded px-2 py-1 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Clear completed
      </button>
    </footer>
  );
}
