"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const GAP = 8; // gap-2
const MORE_W = 104; // bề rộng ước tính nút "+N Thêm"

const chipCls = (active) =>
  cn(
    "flex h-9 shrink-0 items-center gap-1.5 rounded-full border px-4 text-[13px] whitespace-nowrap transition-all duration-300",
    active ? "border-brown bg-brown text-cream" : "border-brown/15 bg-white text-brown hover:border-brown/60",
  );

/**
 * Dãy chip lọc tự co theo bề rộng: hiện số chip vừa một hàng, phần còn lại gom vào nút "+N Thêm" mở dropdown.
 * - Đo bề rộng thật của từng chip (hàng đo ẩn) → đúng ở mọi màn hình / mức zoom (ResizeObserver).
 * - Mục đang chọn nằm trong dropdown → nút hiện tên mục đó (kiểu đang chọn) để luôn thấy đang lọc gì.
 * items: [{ key, label, active, onSelect }]
 */
export default function ChipOverflow({ items, className }) {
  const wrap = useRef(null);
  const meas = useRef(null);
  const menu = useRef(null);
  const [fit, setFit] = useState(items.length);
  const [open, setOpen] = useState(false);
  const [alignRight, setAlignRight] = useState(false);

  const activeIdx = items.findIndex((i) => i.active);

  const measure = useCallback(() => {
    const el = wrap.current;
    const m = meas.current;
    if (!el || !m) return;
    const avail = el.clientWidth;
    const widths = [...m.children].map((c) => c.offsetWidth);
    const total = widths.reduce((a, w) => a + w, 0) + GAP * (widths.length - 1);
    if (total <= avail) return setFit(items.length);
    let n = 0;
    let used = 0;
    for (const w of widths) {
      // chỗ cho nút "Thêm": nếu mục đang chọn sẽ rơi vào dropdown thì nút hiện tên mục đó (rộng hơn)
      const more = activeIdx >= n + 1 ? Math.max(MORE_W, widths[activeIdx] + 28) : MORE_W;
      if (used + w + GAP + more > avail) break;
      used += w + GAP;
      n++;
    }
    setFit(Math.max(1, n));
  }, [items.length, activeIdx]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [measure]);

  // Dropdown không vượt mép phải màn hình (điện thoại): thiếu chỗ thì canh phải theo nút "Thêm"
  useLayoutEffect(() => {
    const align = () => {
      const r = menu.current?.getBoundingClientRect();
      if (r) setAlignRight(r.left + 256 > document.documentElement.clientWidth - 12 && r.right >= 268);
    };
    align();
    window.addEventListener("resize", align);
    return () => window.removeEventListener("resize", align);
  }, [fit]);

  // Đóng dropdown: bấm ra ngoài / Esc
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !menu.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const shown = items.slice(0, fit);
  const rest = items.slice(fit);
  const activeRest = rest.find((i) => i.active);

  return (
    <div ref={wrap} className={cn("relative min-w-0 flex-1", className)}>
      {/* Hàng đo (ẩn) — bọc trong khung cắt để không làm trang tràn ngang trên điện thoại */}
      <div aria-hidden className="pointer-events-none invisible absolute inset-0 overflow-hidden">
        <div ref={meas} className="absolute top-0 left-0 flex gap-2">
          {items.map((i) => (
            <span key={i.key} className={chipCls(false)}>
              {i.label}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        {shown.map((i) => (
          <button key={i.key} type="button" onClick={i.onSelect} className={chipCls(i.active)}>
            {i.label}
          </button>
        ))}

        {rest.length > 0 && (
          <div ref={menu} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className={cn(chipCls(!!activeRest), open && !activeRest && "border-brown/60")}
            >
              {activeRest ? activeRest.label : `+${rest.length} Thêm`}
              <Icon name="chevron" className={cn("size-3.5 transition-transform duration-300", open && "rotate-180")} />
            </button>

            <div
              role="menu"
              className={cn(
                "absolute top-[calc(100%+10px)] z-40 w-64 rounded-2xl bg-ivory p-2 shadow-[0_24px_50px_-20px_rgba(74,46,29,0.45)] ring-1 ring-brown/10 transition-all duration-300 ease-soft",
                alignRight ? "right-0 origin-top-right" : "left-0 origin-top-left",
                open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-[0.98] opacity-0",
              )}
            >
              <p className="px-3 pt-1.5 pb-2 text-[10.5px] font-semibold tracking-[0.2em] text-muted uppercase">Danh mục khác</p>
              {rest.map((i) => (
                <button
                  key={i.key}
                  type="button"
                  role="menuitemradio"
                  aria-checked={i.active}
                  onClick={() => {
                    i.onSelect();
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-[13.5px] transition-colors",
                    i.active ? "bg-linen font-semibold text-terracotta" : "text-brown hover:bg-linen/70 hover:text-brown-deep",
                  )}
                >
                  {i.label}
                  {i.active && <Icon name="check" strokeWidth={2.4} className="size-4 shrink-0" />}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
