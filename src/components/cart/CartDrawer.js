"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import useScrollLock from "@/hooks/useScrollLock";
import { useCart } from "@/components/providers/CartProvider";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import FreeShipProgress from "./FreeShipProgress";
import QtyStepper from "./QtyStepper";
import { cn, formatPrice } from "@/lib/utils";

/** Ngăn kéo giỏ hàng trượt từ phải khi thêm sản phẩm. */
export default function CartDrawer() {
  const { items, subtotal, drawerOpen, setDrawerOpen, update, remove } = useCart();
  useScrollLock(drawerOpen);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setDrawerOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setDrawerOpen]);

  const close = () => setDrawerOpen(false);

  return (
    <div className={cn("fixed inset-0 z-[80]", !drawerOpen && "pointer-events-none")} aria-hidden={!drawerOpen}>
      <div
        onClick={close}
        className={cn(
          "absolute inset-0 bg-brown-deep/40 backdrop-blur-[2px] transition-opacity duration-500",
          drawerOpen ? "opacity-100" : "opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-label="Giỏ hàng"
        className={cn(
          "absolute top-0 right-0 flex h-full w-full max-w-[440px] flex-col bg-ivory transition-transform duration-500 ease-soft",
          drawerOpen ? "translate-x-0 shadow-2xl" : "invisible translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <p className="font-display text-2xl text-brown-deep">Giỏ hàng</p>
          <button type="button" onClick={close} aria-label="Đóng giỏ hàng" className="flex size-10 items-center justify-center rounded-full hover:bg-linen">
            <Icon name="close" />
          </button>
        </div>

        <div className="border-b border-line px-6 py-4">
          <FreeShipProgress subtotal={subtotal} />
        </div>

        <div className="flex-1 overflow-y-auto px-6" data-lenis-prevent>
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <Icon name="cart" className="size-10 text-line" />
              <p className="mt-4 text-muted">Giỏ hàng đang trống.</p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map(({ slug, qty, product }) => (
                <li key={slug} className="flex gap-4 py-5">
                  <Link href={`/san-pham/${slug}`} onClick={close} className="relative block h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-linen">
                    <Image src={product.image} alt={product.name} fill sizes="80px" className="object-cover" />
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-display text-[1.05rem] leading-snug text-brown-deep">{product.name}</p>
                      <button type="button" onClick={() => remove(slug)} aria-label="Xóa" className="text-muted hover:text-rust">
                        <Icon name="trash" className="size-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      {formatPrice(product.price)} / {product.unit}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-2">
                      <QtyStepper value={qty} onChange={(v) => update(slug, v)} small />
                      <p className="font-semibold text-terracotta">{formatPrice(product.price * qty)}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3 border-t border-line bg-cream/60 px-6 py-6">
          <div className="flex items-baseline justify-between">
            <span className="text-sm text-muted">Tạm tính</span>
            <span className="font-display text-2xl text-brown-deep">{formatPrice(subtotal)}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button href="/gio-hang" variant="outline" onClick={close}>
              Xem giỏ
            </Button>
            <Button href="/thanh-toan" variant="accent" onClick={close} className={cn(!items.length && "pointer-events-none opacity-50")}>
              Đặt hàng
            </Button>
          </div>
        </div>
      </aside>
    </div>
  );
}
