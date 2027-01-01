"use client";

import { cn } from "@/lib/utils";

interface FilterTabsProps<T extends string> {
  label: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}

export default function FilterTabs<T extends string>({ label, options, value, onChange }: FilterTabsProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={option === value}
          onClick={() => onChange(option)}
          className={cn(
            "bevel min-h-11 border px-4 text-sm font-semibold transition-colors",
            option === value
              ? "border-ink bg-ink text-bg"
              : "border-ink/50 text-ink hover:border-ink"
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
