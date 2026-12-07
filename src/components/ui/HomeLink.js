"use client";

import Link from "next/link";
import { useLenis } from "lenis/react";

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Link về trang chủ (dùng cho logo). Đang ở trang chủ → trượt êm lên đầu trang (Lenis);
 * thời gian trượt theo quãng đường: gần thì nhanh, xa (từ footer) thì chậm rãi hơn nhưng không quá 2.2s.
 * Trang khác → chuyển về trang chủ (SmoothScroll tự đưa về đầu trang).
 */
export default function HomeLink({ children, ...props }) {
  const lenis = useLenis();
  const onClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0 || window.location.pathname !== "/") return;
    e.preventDefault();
    if (window.location.hash) history.replaceState(null, "", "/");
    const dist = window.scrollY;
    if (!lenis) return window.scrollTo({ top: 0, behavior: "smooth" });
    lenis.scrollTo(0, { duration: Math.min(2.2, Math.max(0.9, dist / 2500)), easing: easeInOutCubic, force: true });
  };
  return (
    <Link href="/" onClick={onClick} {...props}>
      {children}
    </Link>
  );
}
