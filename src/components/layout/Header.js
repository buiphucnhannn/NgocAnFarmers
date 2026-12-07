"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { MAIN_NAV } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import { CATEGORIES, OCCASIONS } from "@/data/catalog";
import { useCart } from "@/components/providers/CartProvider";
import Icon from "@/components/ui/Icon";
import HomeLink from "@/components/ui/HomeLink";
import { cn } from "@/lib/utils";
import MobileMenu from "./MobileMenu";

const LINK =
  "relative flex h-(--hdr-h) items-center text-[15px] font-medium tracking-[0.01em] text-(--hdr-fg) transition-colors duration-300 hover:text-(--hdr-active)";

function isActive(pathname, href) {
  if (href === "/") return pathname === "/";
  if (href === "/san-pham") return pathname.startsWith("/san-pham") || (pathname.startsWith("/danh-muc") && !pathname.includes("qua-tang"));
  return pathname.startsWith(href);
}

/* ---------- Dò nội dung nằm dưới header: tối hay sáng ----------
   Thứ tự: data-tone của khối gần nhất → màu nền đặc (alpha ≥ 0.5) đầu tiên phía sau. Ảnh bỏ qua
   (khối ảnh tràn mép không có nền tối thì gắn data-tone="dark"). */
const MEDIA = new Set(["IMG", "VIDEO", "CANVAS", "PICTURE"]);

function toneAt(x, y, header) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (header.contains(el)) continue;
    const marked = el.closest("[data-tone]");
    if (marked) return marked.dataset.tone;
    if (MEDIA.has(el.tagName)) continue; // ảnh: xét nền của khối chứa (section) phía sau
    const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (!m) continue;
    const [r, g, b, a = 1] = m.map(Number);
    if (a < 0.5) continue;
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 140 ? "dark" : "light";
  }
  return "light";
}

function detectTone(header) {
  const y = Math.round(header.offsetHeight / 2);
  const w = window.innerWidth;
  let dark = 0;
  for (const fx of [0.15, 0.5, 0.85]) if (toneAt(w * fx, y, header) === "dark") dark++;
  return dark >= 2 ? "dark" : "light";
}

/** Đổi trang → báo Header dò lại (usePathname phải nằm trong Suspense) */
function RouteWatch({ onChange }) {
  const pathname = usePathname();
  useEffect(() => {
    const t = setTimeout(onChange, 80);
    return () => clearTimeout(t);
  }, [pathname, onChange]);
  return null;
}

function ActiveLinks({ onEnterMega, onLeaveMega }) {
  const pathname = usePathname();
  return <NavItems pathname={pathname} onEnterMega={onEnterMega} onLeaveMega={onLeaveMega} />;
}

function NavItems({ pathname, onEnterMega, onLeaveMega }) {
  return (
    <ul className="flex items-center gap-[clamp(22px,2.6vw,42px)]">
      {MAIN_NAV.filter((item) => !item.consult).map((item) => {
        const active = pathname ? isActive(pathname, item.href) : false;
        return (
          <li key={item.href} onMouseEnter={item.mega ? onEnterMega : onLeaveMega}>
            <Link href={item.href} className={cn(LINK, active && "text-(--hdr-active)!")} aria-current={active ? "page" : undefined}>
              {/* Gạch chân gắn với chữ (không tính mũi tên) → luôn nằm đúng giữa chữ */}
              <span className="relative">
                {item.label}
                <span
                  className={cn(
                    "absolute top-[calc(50%+15px)] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-(--hdr-active) transition-all duration-500 ease-soft",
                    active ? "w-5" : "w-0",
                  )}
                />
              </span>
              {item.mega && <Icon name="chevron" className="ml-1 size-3.5" />}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function Header() {
  const { count, ready, setDrawerOpen } = useCart();
  const [mega, setMega] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  // top: đang ở đầu trang · tone: nội dung phía sau tối/sáng (null = chưa dò)
  const [hdr, setHdr] = useState({ top: true, tone: null });
  const headerRef = useRef(null);
  const stateRef = useRef(hdr);
  const timer = useRef(0);
  const last = useRef(0);

  const sync = useCallback(() => {
    const el = headerRef.current;
    if (!el) return;
    const next = { top: window.scrollY < 24, tone: detectTone(el) };
    const prev = stateRef.current;
    if (next.top !== prev.top || next.tone !== prev.tone) {
      stateRef.current = next;
      setHdr(next);
    }
  }, []);
  // Dò tối đa ~8 lần/giây khi cuộn (không dò mỗi frame → cuộn không bị khựng)
  const schedule = useCallback(() => {
    if (timer.current) return;
    const wait = Math.max(0, 120 - (performance.now() - last.current));
    timer.current = setTimeout(() => {
      timer.current = 0;
      last.current = performance.now();
      sync();
    }, wait);
  }, [sync]);
  useEffect(() => {
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      clearTimeout(timer.current);
      timer.current = 0;
    };
  }, [schedule]);

  /* ---------- Mở / đóng mega menu ----------
     Đóng có độ trễ (hủy nếu chuột quay lại menu / bảng): tránh tắt nhầm khi
     - lia chéo từ "Cửa hàng" xuống cột phải (đi ngang qua mục menu khác),
     - lia nhanh xuống bảng lúc bảng còn đang mở dần (phần chưa hiện chưa nhận chuột). */
  const lenis = useLenis();
  const closeTimer = useRef(0);
  const cancelClose = useCallback(() => clearTimeout(closeTimer.current), []);
  const openMega = useCallback(() => {
    clearTimeout(closeTimer.current);
    // Dừng quán tính cuộn còn trôi (Lenis) ngay tại chỗ → bảng menu mở ra đứng yên, không tự tắt vì trang còn trượt
    if (lenis?.isScrolling) {
      lenis.stop();
      lenis.start();
    }
    setMega(true);
  }, [lenis]);
  const closeMega = useCallback((delay = 220) => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), delay);
  }, []);
  useEffect(() => () => clearTimeout(closeTimer.current), []);

  // Chỉ đóng khi trang thật sự cuộn đi > 120px (Lenis còn trôi nhẹ sau khi lăn chuột → không tính)
  useEffect(() => {
    if (!mega) return;
    const y0 = window.scrollY;
    const onScroll = () => Math.abs(window.scrollY - y0) > 120 && setMega(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mega]);

  return (
    <>
      <Suspense fallback={null}>
        <RouteWatch onChange={sync} />
      </Suspense>
      <header
        ref={headerRef}
        data-top={hdr.top ? "true" : "false"}
        data-tone={hdr.tone ?? undefined}
        className={cn("site-header fixed inset-x-0 top-0 z-50 mx-auto max-w-(--site-max)", mega && "is-mega")}
        style={{
          "--hdr-h": hdr.top ? "var(--nav-height)" : "calc(var(--nav-height) - 8px)",
        }}
        onMouseLeave={() => closeMega(260)}
        onMouseEnter={() => mega && cancelClose()}
      >
        <div className="relative h-(--hdr-h) transition-[height] duration-500 ease-soft">
          {/* Kính mờ: mang màu nội dung phía sau (xem .hdr-glass trong globals.css) */}
          <span aria-hidden className="hdr-glass pointer-events-none absolute inset-0" />
          <div className="container-frame relative flex h-full items-center justify-between gap-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
            <HomeLink className="flex shrink-0 items-center justify-self-start" aria-label={`${SITE.name} – Trang chủ`}>
              <Image
                src="/images/brand/logo-wordmark.png"
                alt={SITE.name}
                width={1609}
                height={486}
                priority
                className="logo-dark h-9 w-auto transition-[height] duration-500 ease-soft lg:h-10 lg:in-data-[top=false]:h-9"
              />
              <Image
                src="/images/brand/logo-wordmark-light.png"
                alt=""
                width={1609}
                height={486}
                priority
                className="logo-light h-9 w-auto transition-[height] duration-500 ease-soft lg:h-10 lg:in-data-[top=false]:h-9"
              />
            </HomeLink>

            <nav aria-label="Menu chính" className="hidden lg:block">
              <Suspense fallback={<NavItems pathname={null} />}>
                <ActiveLinks onEnterMega={openMega} onLeaveMega={() => mega && closeMega(260)} />
              </Suspense>
            </nav>

            <div className="flex items-center gap-1 justify-self-end">
              {/* Nút tư vấn riêng ở cụm phải (mở popup) — viền mảnh theo màu chữ header */}
              <button
                type="button"
                data-consult
                className="mr-2 hidden h-9 items-center gap-2 rounded-full border border-(--hdr-fg)/25 px-4 text-[13.5px] font-semibold text-(--hdr-fg) transition-colors duration-300 hover:border-(--hdr-active) hover:text-(--hdr-active) lg:inline-flex"
              >
                <Icon name="chat" className="size-4" />
                Tư vấn
              </button>
              <Link
                href="/san-pham"
                aria-label="Tìm sản phẩm"
                className="flex size-11 items-center justify-center rounded-full text-(--hdr-fg) transition-colors hover:bg-(--hdr-fg)/10"
              >
                <Icon name="search" />
              </Link>
              <a
                href={`tel:${SITE.contact.phone}`}
                aria-label="Gọi cửa hàng"
                className="hidden size-11 items-center justify-center rounded-full text-(--hdr-fg) transition-colors hover:bg-(--hdr-fg)/10 sm:flex lg:hidden"
              >
                <Icon name="phone" />
              </a>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label={`Giỏ hàng (${count} sản phẩm)`}
                className="relative flex size-11 items-center justify-center rounded-full text-(--hdr-fg) transition-colors hover:bg-(--hdr-fg)/10"
              >
                <Icon name="cart" />
                {ready && count > 0 && (
                  <span className="absolute top-1 right-0.5 flex min-w-5 items-center justify-center rounded-full bg-rust px-1 text-[10px] leading-5 font-bold text-white">
                    {count}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Mở menu"
                className="flex size-11 items-center justify-center rounded-full text-(--hdr-fg) hover:bg-(--hdr-fg)/10 lg:hidden"
              >
                <Icon name="menu" />
              </button>
            </div>
          </div>

          {/* Mega menu Cửa hàng */}
          <div
            className={cn(
              "mega-panel absolute inset-x-0 top-full hidden rounded-b-2xl bg-ivory shadow-[0_28px_50px_-28px_rgba(74,46,29,0.4)] lg:block",
              mega && "is-open",
            )}
            onMouseEnter={cancelClose}
          >
            <div className="container-frame grid grid-cols-12 gap-8 pt-5 pb-8">
              <div className="col-span-8">
                <p className="eyebrow mb-5">Danh mục</p>
                <ul className="grid grid-cols-4 gap-x-5 gap-y-5">
                  {CATEGORIES.map((c) => (
                    <li key={c.slug}>
                      <Link href={`/danh-muc/${c.slug}`} onClick={() => setMega(false)} className="group block">
                        <span className="relative block aspect-[16/11] overflow-hidden rounded-xl bg-linen">
                          <Image
                            src={c.image}
                            alt=""
                            fill
                            sizes="220px"
                            className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
                          />
                        </span>
                        <span className="mt-2.5 block font-display text-[0.98rem] text-brown-deep group-hover:text-terracotta">
                          {c.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/san-pham"
                      onClick={() => setMega(false)}
                      className="group flex aspect-[16/11] flex-col items-start justify-end rounded-xl bg-brown p-4 text-cream"
                    >
                      <span className="font-display text-lg leading-tight">Xem tất cả sản phẩm</span>
                      <Icon name="arrow" className="mt-2 size-5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-4 border-l border-line pl-8">
                <p className="eyebrow mb-3">Quà theo dịp</p>
                <ul>
                  {OCCASIONS.map((o) => (
                    <li key={o.slug}>
                      <Link
                        href={`/san-pham?dip=${o.slug}#shop-grid`}
                        scroll={false}
                        onClick={() => setMega(false)}
                        className="group flex items-center justify-between border-b border-line/70 py-2.5 text-[14.5px] text-brown-deep hover:text-terracotta"
                      >
                        <span className="flex items-center gap-2">
                          {o.label}
                          {o.date && <span className="rounded bg-linen px-1.5 text-[10px] font-bold text-terracotta">{o.date}</span>}
                        </span>
                        <Icon name="arrow" className="size-4 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
