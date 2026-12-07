"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/providers/CartProvider";
import QtyStepper from "@/components/cart/QtyStepper";
import Icon from "@/components/ui/Icon";
import { SITE } from "@/constants/site";
import { cn, formatPrice } from "@/lib/utils";

const PERKS = [
  ["truck", `Giao hỏa tốc ${SITE.shipping.expressMinutes}`],
  ["camera", "Duyệt ảnh thành phẩm qua Zalo"],
  ["shield", "Đổi mới nếu hư hỏng, giao sai"],
];

/**
 * Khối mua hàng (theo bố cục MayqueenSlim): số lượng + "Thêm vào giỏ" cùng hàng,
 * "Mua ngay – tổng tiền" rộng hết hàng (thêm vào giỏ rồi chuyển thẳng tới thanh toán), đặt nhanh qua Zalo, ô cam kết.
 */
export default function ProductPurchase({ product }) {
  const { add, setDrawerOpen } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const total = product.price * qty;

  const buyNow = () => {
    add(product.slug, qty);
    setDrawerOpen(false);
    router.push("/thanh-toan");
  };

  return (
    <div>
      <div className="flex items-center gap-3">
        <QtyStepper value={qty} onChange={(v) => setQty(Math.max(1, v))} />
        <button
          type="button"
          onClick={() => add(product.slug, qty)}
          className="flex h-12 min-w-0 flex-1 items-center justify-center gap-2.5 rounded-xl border border-brown/30 px-4 text-sm whitespace-nowrap sm:px-6 font-semibold text-brown transition-colors hover:border-brown hover:bg-brown hover:text-cream sm:flex-1"
        >
          <Icon name="cart" className="size-4" /> Thêm vào giỏ
        </button>
      </div>
      {qty > 1 && (
        <p className="mt-3 rounded-xl bg-linen px-4 py-2.5 text-center text-[13px] text-brown">
          Bạn đặt:{" "}
          <strong className="font-semibold text-brown-deep">
            {qty} {product.unit} {product.name}
          </strong>
        </p>
      )}
      <button
        type="button"
        onClick={buyNow}
        className="group mt-3 flex h-13 w-full items-center justify-center gap-2.5 rounded-xl bg-brown text-[15px] font-semibold text-cream transition-colors hover:bg-rust"
      >
        Mua ngay – {formatPrice(total)}
        <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
      </button>
      <p className="mt-3 text-center text-[13px] text-muted">
        Cần mẫu riêng hoặc giao gấp?{" "}
        <a
          href={SITE.contact.zalo}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-terracotta transition-colors hover:text-rust"
        >
          Đặt nhanh qua Zalo
        </a>
      </p>

      <ul className="mt-6 grid gap-3 rounded-2xl bg-linen p-5 text-[13px] text-brown sm:grid-cols-3">
        {PERKS.map(([icon, text], i) => (
          <li key={text} className={cn("flex items-center gap-2.5", i > 0 && "sm:border-l sm:border-brown/10 sm:pl-3")}>
            <Icon name={icon} className="size-5 shrink-0 text-terracotta" />
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
