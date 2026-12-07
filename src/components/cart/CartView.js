"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/providers/CartProvider";
import { getBestSellers } from "@/data/catalog";
import { SITE } from "@/constants/site";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import ProductCard from "@/components/product/ProductCard";
import FreeShipProgress from "./FreeShipProgress";
import StickyCenter from "@/components/ui/StickyCenter";
import QtyStepper from "./QtyStepper";

const PERKS = [
  { icon: "truck", t: "Giao hỏa tốc nội thành 120 – 180 phút" },
  { icon: "camera", t: "Gửi ảnh thành phẩm qua Zalo trước khi giao" },
  { icon: "shield", t: "Đổi mới hoặc hoàn tiền 100% nếu sản phẩm lỗi" },
];

export default function CartView() {
  const { items, subtotal, count, ready, update, remove } = useCart();

  if (!ready) return <div className="min-h-[50vh]" />;

  if (!items.length) {
    return (
      <div className="py-6">
        <div className="flex flex-col items-start gap-4">
          <p className="font-display text-3xl text-brown-deep">Giỏ hàng đang trống</p>
          <p className="max-w-md text-muted">Bắt đầu với những món được chọn nhiều nhất, hoặc xem quà theo dịp.</p>
          <div className="flex gap-3">
            <Button href="/san-pham">Mua sắm ngay</Button>
            <Button href="/danh-muc/qua-tang-mam-le" variant="outline">
              Quà tặng & Mâm lễ
            </Button>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 xl:grid-cols-3">
          {getBestSellers()
            .slice(0, 3)
            .map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
        </div>
      </div>
    );
  }

  const deposit = subtotal >= SITE.shipping.depositThreshold;

  return (
    <div className="grid gap-10 xl:grid-cols-[1fr_360px]">
      <div>
        <div className="hidden grid-cols-[1fr_124px_104px_24px] gap-4 border-b border-line pb-3 text-[11px] font-semibold tracking-[0.18em] text-muted uppercase md:grid">
          <span>Sản phẩm</span>
          <span>Số lượng</span>
          <span className="text-right">Thành tiền</span>
          <span />
        </div>
        <ul className="divide-y divide-line">
          {items.map(({ slug, qty, product }) => (
            <li
              key={slug}
              className="grid grid-cols-[80px_minmax(0,1fr)] gap-3.5 py-6 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-4 md:grid-cols-[1fr_124px_104px_24px] md:items-center"
            >
              <div className="contents md:flex md:items-center md:gap-5">
                <Link
                  href={`/san-pham/${slug}`}
                  className="relative block h-26 w-20 shrink-0 sm:h-28 sm:w-22 overflow-hidden rounded-xl bg-linen"
                >
                  <Image src={product.image} alt={product.name} fill sizes="88px" className="object-cover" />
                </Link>
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-olive uppercase">{product.origin}</p>
                  <Link
                    href={`/san-pham/${slug}`}
                    className="mt-1 block font-display text-lg leading-snug text-brown-deep hover:text-terracotta"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-1 text-[13px] text-muted">
                    {formatPrice(product.price)} / {product.unit}
                  </p>
                  <div className="mt-3 flex items-center gap-3 sm:gap-4 md:hidden">
                    <QtyStepper value={qty} onChange={(v) => update(slug, v)} small />
                    <span className="font-semibold text-terracotta">{formatPrice(qty * product.price)}</span>
                    <button type="button" onClick={() => remove(slug)} aria-label="Xóa" className="ml-auto text-muted hover:text-rust">
                      <Icon name="trash" className="size-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div className="hidden md:block">
                <QtyStepper value={qty} onChange={(v) => update(slug, v)} small />
              </div>
              <p className="hidden text-right font-semibold text-terracotta md:block">{formatPrice(qty * product.price)}</p>
              <button type="button" onClick={() => remove(slug)} aria-label="Xóa" className="hidden text-muted hover:text-rust md:block">
                <Icon name="trash" className="size-4" />
              </button>
            </li>
          ))}
        </ul>
        <Link href="/san-pham" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brown hover:text-terracotta">
          <Icon name="arrow-left" className="size-4" /> Tiếp tục mua sắm
        </Link>
      </div>

      {/* Tóm tắt đơn: dính giữa vùng nhìn khi cuộn; cao gần đủ màn hình (trên dưới cách đều ~28px), phần cam kết đẩy xuống đáy */}
      <StickyCenter className="max-xl:static">
        <aside className="flex flex-col justify-between gap-4 rounded-2xl bg-linen p-6 xl:min-h-[min(46rem,calc(100svh-var(--header-height)-56px))]">
          <p className="font-display text-[1.4rem] text-brown-deep">Tóm tắt đơn</p>
          <FreeShipProgress subtotal={subtotal} />
          <dl className="space-y-2 border-t border-brown/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Tạm tính ({count} sản phẩm)</dt>
              <dd className="font-semibold">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Phí giao hàng</dt>
              <dd>{subtotal >= SITE.shipping.freeThreshold ? "Miễn phí ≤ 5km" : "Theo khoảng cách"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Thiệp chúc mừng</dt>
              <dd className="text-leaf">Miễn phí</dd>
            </div>
          </dl>
          <div className="flex items-baseline justify-between border-t border-brown/10 pt-4">
            <span className="text-sm text-muted">Tổng tạm tính</span>
            <span className="font-display text-[1.6rem] leading-none text-brown-deep">{formatPrice(subtotal)}</span>
          </div>
          {deposit && (
            <p className="rounded-r-lg border-l-2 border-sand bg-ivory px-3 py-2.5 text-[12px] leading-relaxed text-brown">
              Đơn từ 2 triệu áp dụng đặt cọc 30–50% trước khi chuẩn bị (lẵng hoa sự kiện, giỏ quà thiết kế riêng, đơn doanh nghiệp).
            </p>
          )}
          <Button href="/thanh-toan" variant="accent" className="w-full">
            Tiến hành đặt hàng <Icon name="arrow" className="size-4" />
          </Button>
          {/* Cam kết khi đặt hàng */}
          <ul className="space-y-2.5 border-t border-brown/10 pt-4 text-[12.5px] text-brown">
            {PERKS.map((p) => (
              <li key={p.t} className="flex items-center gap-2.5">
                <Icon name={p.icon} className="size-4 shrink-0 text-terracotta" />
                {p.t}
              </li>
            ))}
          </ul>
        </aside>
      </StickyCenter>
    </div>
  );
}
