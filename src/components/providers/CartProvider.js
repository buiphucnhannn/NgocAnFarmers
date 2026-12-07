"use client";

import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore } from "react";
import { getProduct } from "@/data/catalog";
import { cartStore, clientFlag } from "@/lib/cartStore";

const CartContext = createContext(null);

/**
 * Giỏ hàng lưu ở localStorage (qua cartStore). Thông tin sản phẩm (tên, giá, ảnh)
 * luôn lấy từ catalog để không lệch giá.
 */
export default function CartProvider({ children }) {
  const lines = useSyncExternalStore(cartStore.subscribe, cartStore.getSnapshot, cartStore.getServerSnapshot);
  const ready = useSyncExternalStore(clientFlag.subscribe, clientFlag.getSnapshot, clientFlag.getServerSnapshot);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(null);

  const add = useCallback((slug, qty = 1) => {
    cartStore.add(slug, qty);
    setLastAdded(slug);
    setDrawerOpen(true);
  }, []);

  const value = useMemo(() => {
    const items = lines.map((l) => ({ ...l, product: getProduct(l.slug) })).filter((l) => l.product);
    return {
      ready,
      items,
      count: items.reduce((s, l) => s + l.qty, 0),
      subtotal: items.reduce((s, l) => s + l.qty * l.product.price, 0),
      add,
      update: cartStore.update,
      remove: cartStore.remove,
      clear: cartStore.clear,
      drawerOpen,
      setDrawerOpen,
      lastAdded,
    };
  }, [lines, ready, add, drawerOpen, lastAdded]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart phải dùng bên trong <CartProvider>");
  return ctx;
}
