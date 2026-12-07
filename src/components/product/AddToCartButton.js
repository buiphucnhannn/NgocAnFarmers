"use client";

import { useCart } from "@/components/providers/CartProvider";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** Nút "+" tròn trên thẻ sản phẩm. */
export default function AddToCartButton({ slug, name, className }) {
  const { add } = useCart();
  return (
    <button
      type="button"
      onClick={() => add(slug)}
      aria-label={`Thêm ${name} vào giỏ`}
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-full bg-brown text-cream transition-all duration-300 ease-soft hover:scale-105 hover:bg-rust",
        className,
      )}
    >
      <Icon name="plus" className="size-5" strokeWidth={2} />
    </button>
  );
}
