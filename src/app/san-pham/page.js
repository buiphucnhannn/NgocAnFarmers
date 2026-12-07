import { Suspense } from "react";
import Image from "next/image";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { buildMetadata } from "@/lib/seo";
import ShopBrowser from "@/components/product/ShopBrowser";
import ProductGridFallback from "@/components/product/ProductGridFallback";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";

export const metadata = buildMetadata({
  title: "Cửa hàng",
  description:
    "Hoa tươi, trái cây Việt, đặc sản OCOP, giỏ quà – mâm lễ, cây xanh phong thủy và sản phẩm nhà làm tại Ngọc An Farmers Market.",
  path: "/san-pham",
});

const MOSAIC = [
  { src: "/images/services/flowers.jpg", alt: "Hoa tươi" },
  { src: "/images/services/fruit.jpg", alt: "Trái cây tươi" },
  { src: "/images/services/ocop.jpg", alt: "Đặc sản OCOP" },
];

export default function ShopPage() {
  return (
    <>
      {/* HERO: chữ trái + ghép ảnh bất đối xứng phải — đúng 1 màn hình */}
      <section className="h-hero relative overflow-hidden bg-linen">
        <div className="container-frame relative grid h-full items-center gap-8 py-(--nav-height) max-lg:content-center sm:gap-10 lg:grid-cols-12">
          {/* Cột chữ: bố cục giống hero trang chủ, canh giữa theo chiều cao cụm ảnh bên phải */}
          <div className="relative z-10 lg:col-span-5">
            <div className="max-w-[500px]">
              <p className="eyebrow animate-fade-up">Cửa hàng Ngọc An</p>
              <h1
                className="mt-5 animate-fade-up font-display text-[clamp(2.3rem,4vw,3.9rem)] leading-[1.16] font-medium tracking-[-0.01em] text-brown-deep"
                style={{ "--delay": "120ms" }}
              >
                Chọn quà <em className="font-normal text-terracotta italic">trọn ý</em>,
                <br />
                gửi lời thương
              </h1>
              <p className="mt-5 max-w-[470px] animate-fade-up text-[15px] leading-relaxed text-ink/70" style={{ "--delay": "240ms" }}>
                {PRODUCTS.length}+ sản phẩm trong {CATEGORIES.length} nhóm: hoa tươi, trái cây Việt, đặc sản OCOP, quà tặng – mâm lễ và cây
                xanh — lọc theo dịp, ngân sách hay xuất xứ chỉ với một chạm.
              </p>
              <div
                className="mt-7 flex animate-fade-up flex-wrap gap-3 max-sm:flex-nowrap max-sm:[&>*]:flex-1"
                style={{ "--delay": "360ms" }}
              >
                <Button href="#shop-grid">
                  Xem sản phẩm <Icon name="arrow" className="size-4 rotate-90" />
                </Button>
                <Button data-consult variant="outline">
                  Nhận tư vấn
                </Button>
              </div>
            </div>
          </div>

          {/* Điện thoại / tablet: cụm ảnh xuống dưới chữ, thấp gọn để hero vẫn vừa 1 màn hình */}
          <div className="relative grid h-[clamp(150px,27svh,300px)] grid-cols-12 grid-rows-6 gap-3 max-lg:[@media(max-height:680px)]:hidden md:h-[38svh] lg:col-span-7 lg:h-[74%] lg:gap-4">
            <div className="relative col-span-7 row-span-6 overflow-hidden rounded-xl">
              <Image
                src={MOSAIC[0].src}
                alt={MOSAIC[0].alt}
                fill
                priority
                sizes="(min-width:1024px) 34vw, 60vw"
                className="animate-hero-zoom object-cover"
              />
            </div>
            <div className="relative col-span-5 row-span-3 overflow-hidden rounded-xl">
              <Image
                src={MOSAIC[1].src}
                alt={MOSAIC[1].alt}
                fill
                priority
                sizes="(min-width:1024px) 24vw, 40vw"
                className="animate-hero-zoom object-cover"
              />
            </div>
            <div className="relative col-span-5 row-span-3 overflow-hidden rounded-xl">
              <Image
                src={MOSAIC[2].src}
                alt={MOSAIC[2].alt}
                fill
                sizes="(min-width:1024px) 24vw, 40vw"
                className="animate-hero-zoom object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-ivory pt-2">
        <Suspense fallback={<ProductGridFallback products={PRODUCTS} />}>
          <ShopBrowser />
        </Suspense>
      </div>
    </>
  );
}
