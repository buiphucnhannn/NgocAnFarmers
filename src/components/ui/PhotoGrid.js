"use client";

import { useState } from "react";
import Image from "next/image";
import Icon from "@/components/ui/Icon";
import Lightbox from "@/components/ui/Lightbox";
import Reveal from "@/components/ui/Reveal";

/**
 * Lưới ảnh bấm được: bấm ảnh → popup xem ảnh lớn (←/→ chuyển ảnh, Esc đóng).
 * items: [{ src, alt, cls (vị trí ô lưới), pos (object-position) }]
 */
export default function PhotoGrid({ items, className, sizes = "(min-width:768px) 58vw, 100vw" }) {
  const [open, setOpen] = useState(null);

  return (
    <>
      <div className={className}>
        {items.map((g, i) => (
          <Reveal key={g.src} delay={i * 80} className={`relative overflow-hidden rounded-2xl bg-linen ${g.cls}`}>
            <button type="button" onClick={() => setOpen(i)} aria-label={`Xem ảnh lớn: ${g.alt}`} className="group absolute inset-0 cursor-zoom-in">
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes={sizes}
                className={`object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-105 ${g.pos ?? ""}`}
              />
              <span className="absolute top-4 right-4 grid size-10 place-items-center rounded-full bg-ivory/90 text-brown opacity-0 shadow-sm backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                <Icon name="expand" className="size-4" />
              </span>
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={items} index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
