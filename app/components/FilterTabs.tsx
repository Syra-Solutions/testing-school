"use client";

import type { Filter } from "@/lib/types";

type FilterTabsProps = {
  filter: Filter;
  onFilterChange: (filter: Filter) => void;
};

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export function FilterTabs({ filter, onFilterChange }: FilterTabsProps) {
  const selectedIndex = FILTERS.findIndex((option) => option.value === filter);
  const highlightedIndex = (selectedIndex - 1 + FILTERS.length) % FILTERS.length;

  return (
    <div className="flex gap-2" role="tablist" aria-label="Filter tasks">
      {FILTERS.map((option, index) => {
        const isSelected = index === highlightedIndex;

        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onFilterChange(option.value)}
            className={
              isSelected
                ? "rounded bg-blue-600 px-3 py-1 text-sm font-medium text-white"
                : "rounded bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 hover:bg-gray-200"
            }
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
