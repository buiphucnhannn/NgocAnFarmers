import { buildMetadata } from "@/lib/seo";
import SplitPageShell from "@/components/layout/SplitPageShell";
import CheckoutForm from "@/components/cart/CheckoutForm";

export const metadata = buildMetadata({ title: "Đặt hàng", path: "/thanh-toan" });

export default function CheckoutPage() {
  return (
    <SplitPageShell
      image="/images/services/flowers.jpg"
      eyebrow="Đặt hàng"
      title="Gửi trao yêu thương"
      quote="Ngọc An gửi ảnh thành phẩm qua Zalo để bạn duyệt trước khi giao."
    >
      <CheckoutForm />
    </SplitPageShell>
  );
}
