"use client";

import { Suspense, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ReactLenis, useLenis } from "lenis/react";

/**
 * Cuộn mượt toàn trang (Lenis) — chậm, có quán tính, trôi nhẹ (theo cấu hình dự án MayqueenSlim).
 * - lerp thấp: trang "đuổi theo" con lăn chậm hơn → mềm mại.
 * - wheelMultiplier < 1: mỗi nấc cuộn đi quãng ngắn hơn → chậm rãi, dễ ngắm ảnh.
 * - Touch giữ cuộn native để không khựng.
 * - respectReducedMotion: false — luôn cuộn mượt (Lenis 1.3 mặc định tự tắt khi hệ điều hành giảm chuyển động).
 * - allowNestedScroll "smooth": lia chuột vào vùng cuộn riêng (cột bộ lọc…) thì lăn chuột cuộn vùng đó (cũng mượt);
 *   cuộn tới mép vùng đó thì tự chuyển sang cuộn trang. Vùng nào cần cuộn native (giỏ hàng, popup) đặt data-lenis-prevent.
 */
const OPTIONS = {
  lerp: 0.06,
  wheelMultiplier: 0.78,
  smoothWheel: true,
  syncTouch: false,
  touchMultiplier: 1.2,
  respectReducedMotion: false,
  allowNestedScroll: "smooth",
};

const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Header thu gọn khi đã cuộn (--header-height = --nav-height − 8px). Đích có data-scroll-flush (thanh lọc cửa hàng) nằm sát ngay dưới header. */
// Lenis tự trừ scroll-padding-top của <html> (= --header-height lúc bấm) và scroll-margin của đích → cộng lại phần scroll-padding cho đúng.
const targetOffset = (el) => {
  const css = getComputedStyle(document.documentElement);
  const nav = parseFloat(css.getPropertyValue("--nav-height")) || 72;
  const pad = parseFloat(css.scrollPaddingTop) || 0;
  return pad - (nav - 8) - (el.hasAttribute("data-scroll-flush") ? 0 : 24);
};

/** Trượt êm tới phần tử: nhanh dần → chậm dần, thời gian theo quãng đường (1 – 1.8s). */
const glideTo = (lenis, el) => {
  const dist = Math.abs(el.getBoundingClientRect().top);
  lenis.scrollTo(el, { offset: targetOffset(el), duration: Math.min(1.8, Math.max(1, dist / 1200)), easing: easeInOutCubic, force: true });
};

const norm = (p) => p.replace(/\/$/, "") || "/";

/**
 * Bấm link "#id" (cùng trang) → trượt êm tới section; đổi trang → về đầu trang rồi trượt tới #id nếu có.
 * Link bộ lọc "/san-pham?dip=…#shop-grid": vào trang cửa hàng đúng bộ lọc rồi trượt thẳng xuống lưới sản phẩm.
 */
function ScrollEffects() {
  const lenis = useLenis();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!lenis) return;
    // Pha capture: chạy TRƯỚC handler của <Link>
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("data-consult") || a.hasAttribute("data-own-scroll")) return;
      const href = a.getAttribute("href");
      if (!href.includes("#")) return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin || norm(url.pathname) !== norm(window.location.pathname)) return;
      const target = document.getElementById(url.hash.slice(1));
      if (!target) return;
      e.preventDefault();
      if (url.search !== window.location.search) {
        // Cùng trang nhưng đổi bộ lọc: cập nhật URL qua router (không nhảy) rồi trượt xuống
        router.push(url.pathname + url.search + url.hash, { scroll: false });
        setTimeout(() => glideTo(lenis, target), 120);
      } else {
        history.pushState(null, "", url.hash);
        setTimeout(() => glideTo(lenis, target), 60);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [lenis, router]);

  useEffect(() => {
    if (!lenis) return;
    lenis.scrollTo(0, { immediate: true, force: true });
    // URL có bộ lọc (?dip= / ?gia= / ?q=) mà không kèm #… → vẫn trượt xuống lưới sản phẩm
    const hasFilter = /[?&](dip|gia|q)=/.test(window.location.search);
    const id = window.location.hash.slice(1) || (hasFilter ? "shop-grid" : "");
    if (!id) return;
    // Đích có thể chưa có trong DOM (phần đang tải / Suspense) → chờ tối đa ~3s rồi mới trượt
    let t;
    let tries = 0;
    const attempt = () => {
      const target = document.getElementById(id);
      if (target) return glideTo(lenis, target);
      if (++tries < 20) t = setTimeout(attempt, 150);
    };
    t = setTimeout(attempt, 450);
    return () => clearTimeout(t);
  }, [pathname, lenis]);

  return null;
}

export default function SmoothScroll({ children }) {
  return (
    <ReactLenis root options={OPTIONS}>
      <Suspense fallback={null}>
        <ScrollEffects />
      </Suspense>
      {children}
    </ReactLenis>
  );
}
