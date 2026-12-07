"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

// Đếm số lớp phủ đang khóa cuộn (giỏ hàng, menu, popup) → chỉ mở lại khi lớp cuối cùng đóng.
// Tránh lỗi: lớp này đóng gọi lenis.start() trong khi lớp khác vẫn đang mở (trang cuộn lẫn phía sau).
let locks = 0;

export default function useScrollLock(active) {
  const lenis = useLenis();
  useEffect(() => {
    if (!active || !lenis) return;
    locks += 1;
    lenis.stop();
    return () => {
      locks = Math.max(0, locks - 1);
      if (locks === 0) lenis.start();
    };
  }, [active, lenis]);
}
