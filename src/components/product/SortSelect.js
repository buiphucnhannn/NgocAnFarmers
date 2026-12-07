"use client";

import { useEffect, useId, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/**
 * Dropdown sắp xếp tùy biến (thay <select> mặc định của trình duyệt): nút bo tròn + bảng chọn cùng phong cách
 * dropdown "+N Thêm" — mục đang chọn tô nổi + dấu tick. Bấm ra ngoài / Esc để đóng; ↑ ↓ Enter để chọn bằng bàn phím.
 * options: [{ key, label }]
 */
export default function SortSelect({ value, onChange, options, className }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(-1);
  const root = useRef(null);
  const id = useId();
  const current = options.find((o) => o.key === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !root.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const d = e.key === "ArrowDown" ? 1 : -1;
        setHover((h) => (h + d + options.length) % options.length);
      }
      if (e.key === "Enter" && hover >= 0) {
        e.preventDefault();
        onChange(options[hover].key);
        setOpen(false);
      }
    };
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, hover, options, onChange]);

  return (
    <div ref={root} className={cn("relative shrink-0", className)}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Sắp xếp: ${current.label}`}
        onClick={() => {
          setHover(options.indexOf(current));
          setOpen((o) => !o);
        }}
        className={cn(
          "flex h-10 w-full items-center justify-between gap-2.5 rounded-full border bg-white pr-3.5 pl-4 text-[13px] whitespace-nowrap text-brown transition-colors",
          open ? "border-brown/60" : "border-brown/15 hover:border-brown/50",
        )}
      >
        <span className="flex items-center gap-2">
          <Icon name="filter" className="size-3.5 text-muted" />
          {current.label}
        </span>
        <Icon name="chevron" className={cn("size-3.5 text-muted transition-transform duration-300", open && "rotate-180")} />
      </button>

      <ul
        id={id}
        role="listbox"
        aria-label="Sắp xếp"
        className={cn(
          "absolute top-[calc(100%+10px)] right-0 z-40 w-max min-w-full origin-top-right rounded-2xl bg-ivory p-1.5 whitespace-nowrap shadow-[0_24px_50px_-20px_rgba(74,46,29,0.45)] ring-1 ring-brown/10 transition-all duration-300 ease-soft",
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0",
        )}
      >
        {options.map((o, i) => {
          const active = o.key === current.key;
          return (
            <li key={o.key} role="option" aria-selected={active}>
              <button
                type="button"
                tabIndex={open ? 0 : -1}
                onMouseEnter={() => setHover(i)}
                onClick={() => {
                  onChange(o.key);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between gap-6 rounded-xl px-3.5 py-2.5 text-left text-[13.5px] transition-colors",
                  active ? "font-semibold text-terracotta" : "text-brown",
                  hover === i ? "bg-linen" : active && "bg-linen/60",
                )}
              >
                {o.label}
                <Icon name="check" strokeWidth={2.4} className={cn("size-4 shrink-0", active ? "opacity-100" : "opacity-0")} />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
