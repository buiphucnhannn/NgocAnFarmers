import clsx from "clsx";

/** Gộp className có điều kiện: cn("a", isActive && "b") */
export function cn(...inputs) {
  return clsx(inputs);
}

/** 125000 -> "125.000₫" */
export function formatPrice(value) {
  return new Intl.NumberFormat("vi-VN").format(value) + "₫";
}

/** 450000 -> "450k", 1200000 -> "1,2tr" (dùng cho chip ngắn) */
export function formatShort(value) {
  if (value >= 1000000) return `${(value / 1000000).toLocaleString("vi-VN")}tr`;
  return `${Math.round(value / 1000)}k`;
}
