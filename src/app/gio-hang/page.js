import { buildMetadata } from "@/lib/seo";
import { SLOGANS } from "@/constants/site";
import SplitPageShell from "@/components/layout/SplitPageShell";
import CartView from "@/components/cart/CartView";

export const metadata = buildMetadata({ title: "Giỏ hàng", path: "/gio-hang" });

export default function CartPage() {
  return (
    <SplitPageShell image="/images/scenes/bouquet-wrap.jpg" eyebrow="Giỏ hàng" title="Món quà của bạn" quote={SLOGANS.love}>
      <CartView />
    </SplitPageShell>
  );
}
