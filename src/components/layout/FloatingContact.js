"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { SITE } from "@/constants/site";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

function MessengerGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-[22px]" aria-hidden="true">
      <path fill="#fff" d="M12 2.8c-5.2 0-9.2 3.8-9.2 8.9 0 2.7 1.1 5 2.9 6.6v3.1l2.9-1.6c1 .3 2.2.5 3.4.5 5.2 0 9.2-3.8 9.2-8.9S17.2 2.8 12 2.8Z" />
      <path fill="#7a5cff" d="m6.6 14.4 2.9-4.6 2.3 1.8 3.3-1.8-2.9 4.6-2.3-1.8-3.3 1.8Z" />
    </svg>
  );
}

const ACTIONS = [
  {
    key: "consult",
    label: "Tư vấn miễn phí",
    consult: true,
    btn: "bg-cream text-brown ring-1 ring-brown/10",
    icon: <Icon name="clipboard" className="size-[18px]" />,
  },
  {
    key: "call",
    label: "Gọi hotline",
    sub: SITE.contact.phoneDisplay,
    href: `tel:${SITE.contact.phone}`,
    btn: "bg-brown-deep text-cream",
    icon: <Icon name="phone" className="size-[18px]" />,
  },
  {
    key: "zalo",
    label: "Chat Zalo",
    href: SITE.contact.zalo,
    btn: "bg-[#0068ff] text-white",
    icon: <Icon name="chat" className="size-[18px]" strokeWidth={1.9} />,
  },
  {
    key: "messenger",
    label: "Chat Messenger",
    href: SITE.socials.messenger,
    btn: "bg-gradient-to-br from-[#00b2ff] via-[#7a5cff] to-[#ff5c87] text-white",
    icon: <MessengerGlyph />,
  },
];

const HIDDEN_ON = ["/gio-hang", "/thanh-toan"];

/** Widget liên hệ nổi góc phải: bấm để mở danh sách kênh liên hệ. */
export default function FloatingContact() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Trang giỏ hàng / đặt hàng: ẩn widget để không che thẻ đơn hàng / nút gửi đơn
  if (HIDDEN_ON.includes(pathname)) return null;

  // Khung + danh sách không nhận chuột (vùng trống không che nội dung phía dưới); chỉ nút và các mục đang mở nhận chuột
  return (
    <div ref={ref} className="pointer-events-none fixed right-[max(1rem,calc((100vw-var(--site-max))/2+1rem))] bottom-4 z-[70] flex flex-col items-end md:right-[max(1.25rem,calc((100vw-var(--site-max))/2+1.25rem))] md:bottom-5">
      <ul id="contact-widget" className="mb-3.5 flex flex-col items-end gap-3 pr-1" aria-hidden={!open}>
        {ACTIONS.map((a, i) => {
          const delay = `${(open ? ACTIONS.length - 1 - i : i) * 45}ms`;
          const inner = (
            <>
              <span className="rounded-full bg-ivory px-3.5 py-1.5 text-[12.5px] font-semibold whitespace-nowrap text-brown-deep shadow-[0_6px_20px_-8px_rgba(74,46,29,0.45)] ring-1 ring-brown/5 transition-colors group-hover:text-terracotta">
                {a.label}
              </span>
              <span
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-full shadow-[0_10px_24px_-10px_rgba(74,46,29,0.6)] transition-transform duration-300 group-hover:scale-110",
                  a.btn,
                )}
              >
                {a.icon}
              </span>
            </>
          );
          const cls = "group flex items-center gap-3";
          return (
            <li
              key={a.key}
              style={{ transitionDelay: delay }}
              className={cn(
                "transition-all duration-400 ease-soft",
                open ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-90 opacity-0",
              )}
            >
              {a.consult ? (
                <button type="button" data-consult className={cls} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                  {inner}
                </button>
              ) : (
                <a
                  href={a.href}
                  className={cls}
                  tabIndex={open ? 0 : -1}
                  onClick={() => setOpen(false)}
                  {...(a.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {inner}
                </a>
              )}
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="contact-widget"
        aria-label={open ? "Đóng liên hệ" : "Mở liên hệ nhanh"}
        className={cn(
          "pointer-events-auto relative flex size-[52px] items-center justify-center rounded-full text-cream shadow-[0_14px_30px_-10px_rgba(74,46,29,0.65)] transition-all duration-500 ease-soft hover:scale-105",
          open ? "bg-brown-deep" : "bg-terracotta",
        )}
      >
        {!open && <span className="absolute inset-0 animate-ping rounded-full bg-terracotta/35 [animation-duration:2.2s]" />}
        <span className={cn("absolute transition-all duration-500 ease-soft", open ? "scale-50 rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100")}>
          <Icon name="chat" className="size-[22px]" strokeWidth={1.8} />
        </span>
        <span className={cn("absolute transition-all duration-500 ease-soft", open ? "scale-100 rotate-0 opacity-100" : "scale-50 -rotate-90 opacity-0")}>
          <Icon name="close" className="size-[22px]" strokeWidth={1.9} />
        </span>
      </button>
    </div>
  );
}
