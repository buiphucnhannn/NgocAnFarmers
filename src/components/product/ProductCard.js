import Image from "next/image";
import Link from "next/link";
import { getCategory } from "@/data/catalog";
import { cn, formatPrice } from "@/lib/utils";
import OcopBadge from "@/components/ui/OcopBadge";
import AddToCartButton from "./AddToCartButton";

const BADGE_TONE = {
  "Bán chạy": "bg-rust text-white",
  "Đặt trước": "bg-brown-deep text-cream",
  "Theo mùa": "bg-sand text-brown-deep",
  "Xuất khẩu": "bg-leaf text-white",
  "Đặc sản": "bg-terracotta text-white",
  Mới: "bg-ivory text-brown",
};

export default function ProductCard({ product, priority = false, className }) {
  const category = getCategory(product.category);
  const href = `/san-pham/${product.slug}`;

  return (
    <article className={cn("group relative flex flex-col", className)}>
      <div className="relative">
        <Link href={href} className="relative block aspect-[4/5] overflow-hidden rounded-2xl bg-linen" tabIndex={-1}>
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
            className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.06]"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {product.badge && (
            <span
              className={cn(
                "absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase",
                BADGE_TONE[product.badge] ?? "bg-ivory text-brown",
              )}
            >
              {product.badge}
            </span>
          )}
          {product.ocop && <OcopBadge stars={product.ocopStars} className="absolute top-3 right-3" />}
        </Link>
        {/* Điện thoại: nút "+" nằm gọn ở góc dưới phải ảnh → phần chữ bên dưới có trọn bề ngang, không bị chạm */}
        <AddToCartButton
          slug={product.slug}
          name={product.name}
          className="absolute right-2.5 bottom-2.5 z-10 size-10 shadow-[0_6px_16px_-6px_rgba(74,46,29,0.6)] ring-2 ring-ivory/80 sm:hidden"
        />
      </div>

      <div className="flex flex-1 items-end justify-between gap-3 pt-3 sm:pt-4">
        <div className="min-w-0 max-sm:flex-1">
          <p className="truncate text-[10.5px] font-semibold tracking-[0.18em] text-olive uppercase">
            {category?.name} · {product.origin}
          </p>
          <h3 className="mt-1 line-clamp-2 font-display text-[1.05rem] leading-snug sm:mt-1.5 sm:text-[1.12rem] font-medium text-brown-deep">
            <Link href={href} className="after:absolute after:inset-0 after:content-['']">
              {product.name}
            </Link>
          </h3>
          <p className="mt-2 text-[15px] font-semibold text-terracotta max-sm:text-[14px]">
            {formatPrice(product.price)}
            <span className="ml-1 text-xs font-normal text-muted">/ {product.unit}</span>
          </p>
        </div>
        <AddToCartButton slug={product.slug} name={product.name} className="relative z-10 max-sm:hidden" />
      </div>
    </article>
  );
}
