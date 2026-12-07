"use client";

import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export default function QtyStepper({ value, onChange, min = 1, small = false }) {
  const btn = cn("flex items-center justify-center text-brown transition-colors hover:bg-linen", small ? "size-8" : "size-12");
  return (
    <div className={cn("inline-flex items-center overflow-hidden rounded-xl border border-line bg-white", small ? "h-8" : "h-12")}>
      <button type="button" className={btn} onClick={() => onChange(Math.max(min - 1, value - 1))} aria-label="Giảm">
        <Icon name="minus" className="size-3.5" strokeWidth={2} />
      </button>
      <span className={cn("text-center font-semibold tabular-nums", small ? "w-8 text-sm" : "w-12")}>{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} aria-label="Tăng">
        <Icon name="plus" className="size-3.5" strokeWidth={2} />
      </button>
    </div>
  );
}
