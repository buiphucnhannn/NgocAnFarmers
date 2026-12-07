"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import useScrollLock from "@/hooks/useScrollLock";
import { cn } from "@/lib/utils";

/**
 * Popup xem ảnh lớn dùng chung (trang chi tiết sản phẩm, thư viện ảnh Giới thiệu…).
 * - Esc đóng · ←/→ đổi ảnh · vuốt ngang trên điện thoại · bấm nền tối để đóng.
 * - Render qua portal vào <body> để không bị khung cha có transform (Reveal, sticky…) làm lệch vị trí.
 * images: [{ src, alt }] · index: ảnh đang xem (null = đóng)
 */
export default function Lightbox({ images, index, onClose, onIndex }) {
  const open = index != null;
  const many = images.length > 1;
  const touchX = useRef(null);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const go = (d) => onIndex((index + d + images.length) % images.length);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (many && e.key === "ArrowRight") go(1);
      if (many && e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, index, images.length, many, onClose, onIndex]);

  if (!open) return null;
  const img = images[index];
  const go = (d) => onIndex((index + d + images.length) % images.length);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={img.alt}
      data-lenis-prevent
      onClick={onClose}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (!many || touchX.current == null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
      className="fixed inset-0 z-[160] flex animate-[modal-fade-in_.3s_ease_both] flex-col bg-brown-deep/94 backdrop-blur-sm"
    >
      {/* Ảnh */}
      <div className="relative min-h-0 flex-1 px-4 pt-16 pb-4 sm:px-24">
        <div key={img.src} className="relative h-full w-full animate-[modal-sheet-in_.5s_cubic-bezier(.22,1,.36,1)_both]">
          <Image src={img.src} alt={img.alt} fill sizes="100vw" quality={92} className="object-contain" onClick={(e) => e.stopPropagation()} />
        </div>
      </div>

      {/* Chú thích + số thứ tự */}
      <div className="flex shrink-0 items-center justify-center gap-4 pb-6 text-[13px] text-cream/75">
        <span className="font-display text-base text-cream italic">{img.alt}</span>
        {many && (
          <span className="tracking-[0.18em]">
            {index + 1} / {images.length}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng"
        className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20"
      >
        <Icon name="close" className="size-5" />
      </button>
      {many &&
        [-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              go(d);
            }}
            aria-label={d < 0 ? "Ảnh trước" : "Ảnh sau"}
            className={cn(
              "absolute top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream transition-colors hover:bg-cream/20 sm:grid",
              d < 0 ? "left-6" : "right-6",
            )}
          >
            <Icon name="arrow" className={cn("size-5", d < 0 && "rotate-180")} />
          </button>
        ))}
    </div>,
    document.body,
  );
}
