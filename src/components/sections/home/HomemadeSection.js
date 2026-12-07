import Image from "next/image";
import Link from "next/link";
import { getProductsByCategory } from "@/data/catalog";
import { formatPrice } from "@/lib/utils";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";

/** Nhà Ngọc An: chữ + danh sách bên trái, ảnh tràn mép phải. */
export default function HomemadeSection() {
  const items = getProductsByCategory("nha-ngoc-an");

  return (
    <section className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
        <div className="section-y lg:col-span-7">
          <div className="ml-auto w-full max-w-[calc(1440px*7/12)] px-[var(--gutter)] lg:pr-16">
            <SectionHeading
              eyebrow="Nhà Ngọc An"
              title={<>Vị lành tự nhiên – <em>tươi mới mỗi ngày</em></>}
              description="Nước ép, sinh tố, bowl trái cây mix hạt, bánh bò bông, bánh bò rễ tre và yaourt — nhà làm trong ngày từ chính trái cây tại quầy."
            />
            <ul className="mt-8 grid gap-x-8 border-t border-brown/10 sm:grid-cols-2">
              {items.map((p, i) => (
                <Reveal as="li" key={p.slug} delay={i * 70} className="border-b border-brown/10">
                  <Link href={`/san-pham/${p.slug}`} className="group flex items-center gap-4 py-3">
                    <span className="relative block size-12 shrink-0 overflow-hidden rounded-full">
                      <Image src={p.image} alt={p.name} fill sizes="48px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[1.05rem] text-brown-deep transition-colors group-hover:text-terracotta">{p.name}</span>
                      <span className="mt-0.5 block text-[13.5px] font-semibold text-terracotta">
                        {formatPrice(p.price)}
                        <span className="ml-1 text-xs font-normal text-muted">/ {p.unit}</span>
                      </span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </ul>
            <div className="mt-7 flex justify-center">
              <Button href="/danh-muc/nha-ngoc-an">Xem quầy nhà làm</Button>
            </div>
          </div>
        </div>
        <div className="relative min-h-[420px] lg:col-span-5 lg:min-h-0">
          <Image src="/images/scenes/smoothie-bowls.jpg" alt="Bowl trái cây nhà làm" fill sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
