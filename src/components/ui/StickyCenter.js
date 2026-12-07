"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Khối "dính" khi cuộn (≥ lg) và luôn nằm GIỮA vùng nhìn thấy dưới header:
 *   top = max(header + 16px, (100svh + header − chiều cao khối) / 2)
 * Chiều cao khối đo bằng ResizeObserver. Khối cao hơn màn hình → bám sát dưới header như sticky thường.
 */
export default function StickyCenter({ className, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => el.style.setProperty("--sticky-h", `${Math.round(e.borderBoxSize?.[0]?.blockSize ?? el.offsetHeight)}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={cn(
        "transition-[top] duration-500 ease-soft lg:sticky lg:top-[max(calc(var(--header-height)+16px),calc((100svh+var(--header-height)-var(--sticky-h,0px))/2))] lg:self-start",
        className,
      )}
    >
      {children}
    </div>
  );
}
