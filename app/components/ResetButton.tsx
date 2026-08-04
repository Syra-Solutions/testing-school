"use client";

type ResetButtonProps = {
  onReset: () => void;
};

/**
 * [BUG-FREE ZONE] Visible escape hatch back to the app's pristine
 * initial state. No seeded bug may ever touch this component.
 */
export function ResetButton({ onReset }: ResetButtonProps) {
  return (
    <button
      type="button"
      onClick={onReset}
      aria-label="Reset practice session"
      className="rounded border border-gray-300 px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-100"
    >
      Reset
    </button>
  );
}
