"use client";

import { useState } from "react";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import OcopBadge from "@/components/ui/OcopBadge";
import Lightbox from "@/components/ui/Lightbox";
import { cn } from "@/lib/utils";

/**
 * Thư viện ảnh trang chi tiết (ý tưởng từ MayqueenSlim):
 * - Ảnh lớn khung 4:5, chuyển ảnh bằng mờ dần; bấm ảnh → xem lớn (lightbox, Esc để đóng, ←/→ đổi ảnh).
 * - Nhiều ảnh: cột ảnh nhỏ bên trái (máy tính) / dải ngang dưới ảnh (điện thoại). Một ảnh: ẩn dải ảnh nhỏ.
 */
export default function ProductGallery({ images, name, badge, ocopStars }) {
  const [active, setActive] = useState(0);
  const [viewer, setViewer] = useState(null);
  const many = images.length > 1;

  return (
    <div className={cn("flex flex-col-reverse gap-4", many && "lg:flex-row lg:items-start")}>
      {many && (
        <div className="no-scrollbar -m-1 flex gap-3 overflow-x-auto p-1 lg:w-20 lg:shrink-0 lg:flex-col">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`${name} – ảnh ${i + 1}`}
              aria-current={i === active}
              className={cn(
                "relative size-20 shrink-0 overflow-hidden rounded-xl ring-2 ring-offset-2 ring-offset-ivory transition duration-300",
                i === active ? "ring-terracotta" : "opacity-60 ring-transparent hover:opacity-100",
              )}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => setViewer(active)}
        aria-label={`Xem ảnh lớn: ${name}`}
        className="group relative aspect-[4/5] max-h-[calc(100svh-var(--header-height)-48px)] w-full sm:max-lg:aspect-[4/3] flex-1 cursor-zoom-in overflow-hidden rounded-2xl bg-linen"
      >
        {images.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === 0 ? name : `${name} – ${i + 1}`}
            fill
            priority={i === 0}
            quality={90}
            sizes="(min-width:1024px) 50vw, 100vw"
            className={cn(
              "object-cover transition-[opacity,transform] duration-700 ease-soft group-hover:scale-[1.03]",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-ivory/90 text-brown opacity-0 shadow-sm backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
          <Icon name="expand" className="size-4" />
        </span>
        {badge && (
          <span className="absolute bottom-5 left-5 rounded-full bg-brown-deep/85 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-cream uppercase backdrop-blur">
            {badge}
          </span>
        )}
        {ocopStars && <OcopBadge stars={ocopStars} size="lg" className="absolute bottom-5 right-5" />}
      </button>

      {/* Xem ảnh lớn */}
      <Lightbox
        images={images.map((src, i) => ({ src, alt: i === 0 ? name : `${name} – ảnh ${i + 1}` }))}
        index={viewer}
        onClose={() => setViewer(null)}
        onIndex={(i) => {
          setViewer(i);
          setActive(i);
        }}
      />
    </div>
  );
}
