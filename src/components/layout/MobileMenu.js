"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import useScrollLock from "@/hooks/useScrollLock";
import { MAIN_NAV } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import { CATEGORIES } from "@/data/catalog";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

// Giữ 2 tiếng cuối dính nhau ("Mâm lễ", "phong thủy") → không rớt 1 chữ xuống dòng
// Điều hướng chính (mục "Tư vấn" chuyển thành nút nổi bật ở chân menu)
const NAV = MAIN_NAV.filter((i) => !i.consult);

const keepTail = (s) => s.replace(/ (\S+)$/, " $1");

/**
 * Menu di động toàn màn hình: trượt từ trên xuống, vừa khít 1 màn hình (100dvh).
 * Kích thước chữ / khoảng cách co theo chiều cao màn (svh) → máy thấp vẫn đủ chỗ; quá thấp thì cuộn được.
 * Mục mở ra lần lượt (stagger) cho mềm mại.
 */
export default function MobileMenu({ open, onClose }) {
  useScrollLock(open);
  const pathname = usePathname();
  const isActive = (href) => href?.startsWith("/") && href !== "/" && pathname?.startsWith(href);

  // Hiệu ứng hiện lần lượt từng mục khi mở
  const stagger = (i) => ({
    className: cn("transition-all duration-500 ease-soft", open ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"),
    style: { transitionDelay: open ? `${180 + i * 45}ms` : "0ms" },
  });

  return (
    <div className={cn("fixed inset-0 z-[90] lg:hidden", !open && "pointer-events-none")} aria-hidden={!open}>
      <nav
        aria-label="Menu di động"
        className={cn(
          "absolute inset-x-0 top-0 flex h-dvh flex-col overflow-y-auto overscroll-contain bg-ivory transition-transform duration-[650ms] ease-soft",
          open ? "translate-y-0" : "-translate-y-full",
        )}
        data-lenis-prevent
      >
        {/* Hàng trên cùng: trùng chiều cao + vị trí với header → logo, nút đóng không "nhảy" khi mở */}
        <div className="container-frame flex h-(--nav-height) shrink-0 items-center justify-between border-b border-line">
          <Link href="/" onClick={onClose} aria-label={`${SITE.name} – Trang chủ`}>
            <Image src="/images/brand/logo-wordmark.png" alt={SITE.name} width={1609} height={486} className="h-9 w-auto" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng menu"
            className="-mr-2 flex size-11 items-center justify-center rounded-full text-brown-deep transition-colors hover:bg-linen"
          >
            <Icon name="close" className="size-5" />
          </button>
        </div>

        {/* Thân menu: điều hướng chính + lưới danh mục, chia đều chiều cao còn lại */}
        <div className="container-frame flex flex-1 flex-col justify-evenly gap-[clamp(16px,3svh,32px)] py-[clamp(12px,2.5svh,28px)]">
          <ul>
            {NAV.map((item, i) => {
              const s = stagger(i);
              return (
                <li key={item.href} className={s.className} style={s.style}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "group flex w-full items-center justify-between border-b border-line/80 py-[clamp(9px,1.7svh,18px)] font-display text-[clamp(1.3rem,3.3svh,1.8rem)] leading-tight transition-colors",
                      isActive(item.href) ? "text-terracotta" : "text-brown-deep hover:text-terracotta",
                    )}
                  >
                    {item.label}
                    <Icon name="arrow" className="size-5 shrink-0 text-sand transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div {...stagger(NAV.length)}>
            <p className="eyebrow">Danh mục</p>
            {/* 7 danh mục + ô "Tất cả" = 8 ô chẵn, lưới 2 cột cân đối */}
            <ul className="mt-[clamp(10px,1.8svh,16px)] grid grid-cols-2 gap-2">
              {CATEGORIES.map((c) => {
                const active = pathname === `/danh-muc/${c.slug}`;
                return (
                  <li key={c.slug}>
                    <Link
                      href={`/danh-muc/${c.slug}`}
                      onClick={onClose}
                      className={cn(
                        "flex h-[clamp(40px,5.6svh,48px)] items-center justify-center rounded-xl px-2 text-center text-[clamp(12.5px,3.6vw,14px)] leading-tight whitespace-nowrap transition-colors",
                        active ? "bg-brown font-semibold text-cream" : "bg-linen text-brown hover:bg-sand/40 hover:text-brown-deep",
                      )}
                    >
                      {keepTail(c.name)}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/san-pham"
                  onClick={onClose}
                  className="group flex h-[clamp(40px,5.6svh,48px)] items-center justify-center gap-2 rounded-xl border border-brown/20 px-2 text-[clamp(12.5px,3.6vw,14px)] font-semibold text-brown-deep transition-colors hover:border-brown hover:bg-brown hover:text-cream"
                >
                  Tất cả sản phẩm
                  <Icon name="arrow" className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Chân menu: nút tư vấn (mở form gửi liên hệ) + gọi / Zalo nhanh */}
        <div className="shrink-0 border-t border-line bg-linen pt-[clamp(14px,2.4svh,20px)] pb-[max(clamp(14px,2.4svh,20px),env(safe-area-inset-bottom))]">
          <div className="container-frame">
            <button
              type="button"
              data-consult
              onClick={onClose}
              className="group flex h-[clamp(46px,6.4svh,52px)] w-full items-center justify-center gap-2.5 rounded-xl bg-rust text-[15px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(184,83,46,0.8)] transition-colors hover:bg-terracotta"
            >
              <Icon name="chat" className="size-[18px]" />
              Nhận tư vấn miễn phí
              <Icon name="arrow" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${SITE.contact.phone}`}
                className="flex h-11 items-center justify-center gap-2 rounded-xl border border-brown/25 bg-ivory text-[14px] font-semibold whitespace-nowrap text-brown transition-colors hover:border-brown hover:bg-brown hover:text-cream"
              >
                <Icon name="phone" className="size-4" /> {SITE.contact.phoneDisplay}
              </a>
              <a
                href={SITE.contact.zalo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 items-center justify-center gap-2 rounded-xl border border-brown/25 bg-ivory text-[14px] font-semibold text-brown transition-colors hover:border-brown hover:bg-brown hover:text-cream"
              >
                <span className="grid size-5 place-items-center rounded-full bg-[#0068ff] text-[8px] font-bold text-white">Z</span>
                Nhắn Zalo
              </a>
            </div>
            <p className="mt-[clamp(8px,1.4svh,12px)] flex items-center justify-center gap-2 text-center text-[12.5px] text-muted">
              <Icon name="clock" className="size-3.5 shrink-0 text-terracotta" />
              Mở cửa {SITE.contact.openingHours}
            </p>
          </div>
        </div>
      </nav>
    </div>
  );
}
