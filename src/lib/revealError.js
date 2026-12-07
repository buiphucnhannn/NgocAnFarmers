const easeInOutCubic = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/**
 * Đưa ô lỗi đầu tiên vào tầm mắt rồi focus:
 * - Đã nằm trọn trong vùng nhìn (dưới header) → chỉ focus, không cuộn.
 * - Ngoài vùng nhìn → trượt êm (Lenis) để ô lỗi nằm giữa màn hình, trượt xong mới focus (không giật).
 * - Nằm trong vùng cuộn riêng (popup, data-lenis-prevent) → cuộn mượt vùng đó.
 */
export function revealError(el, lenis) {
  if (!el) return;
  const focus = () => el.focus?.({ preventScroll: true });
  const box = el.closest("label, [data-field]") ?? el;
  const r = box.getBoundingClientRect();
  const css = getComputedStyle(document.documentElement);
  const header = parseFloat(css.getPropertyValue("--header-height")) || 64;

  const inner = el.closest("[data-lenis-prevent]");
  if (inner) {
    const ir = inner.getBoundingClientRect();
    if (r.top >= ir.top && r.bottom <= ir.bottom) return focus();
    box.scrollIntoView({ behavior: "smooth", block: "center" });
    return setTimeout(focus, 450);
  }

  if (r.top >= header + 12 && r.bottom <= window.innerHeight - 12) return focus();
  const compact = (parseFloat(css.getPropertyValue("--nav-height")) || 72) - 8; // header thu gọn sau khi cuộn
  const y = window.scrollY + r.top - (compact + (window.innerHeight - compact - r.height) / 2);
  if (!lenis) {
    window.scrollTo({ top: y, behavior: "smooth" });
    return setTimeout(focus, 600);
  }
  const dist = Math.abs(y - window.scrollY);
  lenis.scrollTo(y, { duration: Math.min(1.4, Math.max(0.8, dist / 1600)), easing: easeInOutCubic, force: true, onComplete: focus });
}
