import Image from "next/image";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="h-hero hero-pad relative flex items-center overflow-hidden bg-cream">
      <Image
        src="/images/brand/logo-mark.png"
        alt=""
        width={251}
        height={311}
        aria-hidden
        className="pointer-events-none absolute right-[8%] bottom-[-10%] w-[340px] opacity-10"
      />
      <div className="container-frame relative">
        <p className="eyebrow">Lỗi 404</p>
        <h1 className="display-xl mt-6 max-w-2xl text-brown-deep">
          Trang này đã <em className="font-normal text-terracotta italic">lạc lối</em>
        </h1>
        <p className="mt-6 max-w-md text-pretty text-ink/75">
          Trang bạn tìm không tồn tại hoặc đã được di chuyển. Cùng quay lại khu vườn{" "}
          <span className="whitespace-nowrap">của Ngọc An nhé.</span>
        </p>
        <div className="mt-9 flex gap-3">
          <Button href="/">Về trang chủ</Button>
          <Button href="/san-pham" variant="outline">
            Xem cửa hàng
          </Button>
        </div>
      </div>
    </section>
  );
}
