import Image from "next/image";
import Link from "next/link";
import { SLOGANS } from "@/constants/site";
import { PRODUCTS } from "@/data/catalog";
import { formatPrice } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import OcopBadge from "@/components/ui/OcopBadge";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

const POINTS = [
  { k: "01", t: "Ưu tiên hàng Việt", d: "Đặc sản vùng miền, hàng xuất khẩu, hữu cơ và canh tác sạch đạt VietGAP/GlobalGAP." },
  { k: "02", t: "Chuẩn OCOP", d: "Phần lớn nhóm Nutrition đạt chứng nhận OCOP, có huy hiệu ngay trên ảnh sản phẩm." },
  { k: "03", t: "Phát thải thấp", d: "Ưu tiên nông sản Việt phát thải thấp, đóng gói tối giản, thân thiện môi trường." },
];

export default function OcopStory() {
  const picks = PRODUCTS.filter((p) => p.ocop).slice(0, 3);

  return (
    <section className="section-y relative overflow-hidden bg-ivory">
      <div className="container-frame grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] max-h-[min(540px,calc(100svh-var(--header-height)-2*var(--section-y)))] w-[86%] overflow-hidden rounded-2xl">
            <Image
              src="/images/scenes/farm-hands.jpg"
              alt="Nông sản Việt tươi"
              fill
              sizes="(min-width:1024px) 44vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 bottom-[-6%] aspect-square w-[46%] overflow-hidden rounded-2xl border-[10px] border-ivory shadow-2xl">
            <Image
              src="/images/products/n-honey.jpg"
              alt="Đặc sản OCOP"
              fill
              sizes="(min-width:1024px) 22vw, 45vw"
              className="object-cover"
            />
          </div>
          <OcopBadge stars={4} size="lg" className="absolute top-6 left-6" />
        </Reveal>

        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="Tinh hoa nông sản Việt"
            title={
              /* Giữ trọn cụm từ ghép trên một dòng */
              <>
                <span className="whitespace-nowrap">Người Việt</span> <span className="whitespace-nowrap">thưởng thức</span>{" "}
                <em className="whitespace-nowrap">sản phẩm Việt</em> <span className="whitespace-nowrap">chất lượng</span>
              </>
            }
            description={SLOGANS.ocop + "."}
          />
          <ul className="mt-6 space-y-3">
            {POINTS.map((p, i) => (
              <Reveal as="li" key={p.k} delay={i * 100} className="flex items-baseline gap-5">
                <span className="w-8 shrink-0 font-display text-2xl text-sand">{p.k}</span>
                <span>
                  <span className="block font-display text-[1.2rem] text-brown-deep">{p.t}</span>
                  <span className="mt-0.5 block text-[13.5px] leading-relaxed text-muted">{p.d}</span>
                </span>
              </Reveal>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
            <p className="text-[10.5px] font-semibold tracking-[0.14em] whitespace-nowrap text-brown uppercase sm:text-[11px] sm:tracking-[0.2em]">
              Đặc sản OCOP nổi bật
            </p>
            <Link
              href="/danh-muc/nutrition"
              className="group flex shrink-0 items-center gap-1.5 text-[12.5px] font-semibold whitespace-nowrap text-brown transition-colors sm:text-[13px] hover:text-terracotta"
            >
              <span className="max-[380px]:hidden">Khám phá</span> Nutrition{" "}
              <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 sm:gap-4">
            {picks.map((p) => (
              <Link key={p.slug} href={`/san-pham/${p.slug}`} className="group">
                <span className="relative block aspect-[16/10] overflow-hidden rounded-xl bg-linen">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </span>
                <span className="mt-2 block truncate text-[13px] font-medium text-brown-deep">{p.name}</span>
                <span className="block text-[12.5px] text-terracotta">{formatPrice(p.price)}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
