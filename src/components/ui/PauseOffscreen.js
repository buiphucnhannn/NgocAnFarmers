"use client";

import { useEffect, useRef } from "react";

/** Đặt trong một khối có animation chạy liên tục: tạm dừng animation khi khối ra khỏi màn hình (đỡ tốn GPU lúc cuộn). */
export default function PauseOffscreen() {
  const ref = useRef(null);
  useEffect(() => {
    const host = ref.current?.parentElement;
    if (!host) return;
    const io = new IntersectionObserver(([e]) => host.toggleAttribute("data-paused", !e.isIntersecting));
    io.observe(host);
    return () => io.disconnect();
  }, []);
  return <span ref={ref} hidden />;
}
