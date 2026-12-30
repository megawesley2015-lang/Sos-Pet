"use client";

import { cn } from "@/lib/utils/cn";

type ChipVariant = "default" | "brand" | "cyan";

interface FilterChipProps {
  label: string;
  active?: boolean;
  variant?: ChipVariant;
  onClick?: () => void;
}

export function FilterChip({
  label,
  active = false,
  variant = "default",
  onClick,
}: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "shrink-0 rounded-full border px-4 py-2 text-[13px] font-semibold transition-all",
        !active &&
          "border-border bg-bg-raised text-fg-muted hover:border-brand-400 hover:text-brand-600",
        active &&
          (variant === "default" || variant === "brand") &&
          "border-brand-500 bg-brand-500 text-white",
        active &&
          variant === "cyan" &&
          "border-accent bg-accent text-white"
      )}
    >
      {label}
    </button>
  );
}
