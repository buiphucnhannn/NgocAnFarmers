"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { cn } from "@/lib/utils";

/** Mục lục dính, tự làm nổi mục đang đọc. */
export default function PolicyToc({ items }) {
  const lenis = useLenis();
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  // Trượt tới mục: mục ngắn → nằm giữa vùng nhìn (dưới header); mục dài → tiêu đề ở 1/6 trên cùng để thấy nhiều nội dung nhất
  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    setActive(id);
    const css = getComputedStyle(document.documentElement);
    const header = (parseFloat(css.getPropertyValue("--nav-height")) || 72) - 8; // header thu gọn khi đã cuộn
    const view = window.innerHeight - header;
    const r = el.getBoundingClientRect();
    const head = el.querySelector("h2")?.getBoundingClientRect().top ?? r.top; // bỏ phần đệm trên của mục
    const h = r.bottom - head;
    const top = header + (h < view * 0.9 ? (view - h) / 2 : view / 6);
    const y = head + window.scrollY - top;
    if (lenis) {
      const dist = Math.abs(y - window.scrollY);
      lenis.scrollTo(y, { duration: Math.min(1.6, Math.max(0.9, dist / 1600)), easing: (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2), force: true });
    } else window.scrollTo({ top: y, behavior: "smooth" });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav aria-label="Mục lục chính sách">
      <p className="label mb-4">Mục lục</p>
      <ol className="space-y-0.5 border-l border-line">
        {items.map((it, i) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              data-own-scroll
              onClick={(e) => go(e, it.id)}
              className={cn(
                "-ml-px flex gap-3 border-l-2 py-2 pl-4 text-[13.5px] leading-snug transition-colors",
                active === it.id ? "border-terracotta font-medium text-terracotta" : "border-transparent text-brown/80 hover:text-brown-deep",
              )}
            >
              <span className="w-5 shrink-0 tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              {it.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
