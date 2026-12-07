"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Mục đóng/mở (accordion) có hiệu ứng: chiều cao trượt mượt (grid-rows 0fr ↔ 1fr) + nội dung mờ dần.
 * Dùng được từ Server Component (summary / children là JSX tĩnh).
 */
export default function Disclosure({ summary, defaultOpen = false, className, children }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className={cn("group", className)} data-open={open}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left font-display text-[1.3rem] text-brown-deep transition-colors hover:text-terracotta"
      >
        {summary}
        <span className="relative grid size-8 shrink-0 place-items-center rounded-full border border-brown/15 text-brown transition-colors group-hover:border-terracotta/40">
          <span className="absolute h-px w-3 bg-current" />
          <span className="absolute h-3 w-px bg-current transition-transform duration-500 ease-soft group-data-[open=true]:rotate-90 group-data-[open=true]:opacity-0" />
        </span>
      </button>
      <div
        id={id}
        role="region"
        className={cn("grid transition-[grid-template-rows] duration-500 ease-soft", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div
          inert={!open}
          className={cn("min-h-0 overflow-hidden transition-[opacity,transform] duration-500 ease-out", open ? "opacity-100" : "-translate-y-1 opacity-0")}
        >
          <div className="pb-6 text-[14.5px] leading-relaxed text-ink/75">{children}</div>
        </div>
      </div>
    </div>
  );
}
