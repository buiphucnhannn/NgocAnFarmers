import Image from "next/image";
import Link from "next/link";
import { OCCASIONS, PRODUCTS } from "@/data/catalog";
import { SLOGANS } from "@/constants/site";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Slogan from "@/components/ui/Slogan";
import Icon from "@/components/ui/Icon";

/** Quà theo dịp: ảnh tràn mép trái + danh sách dịp có nhãn ngày. */
export default function OccasionSection() {
  return (
    <section className="relative overflow-hidden bg-brown-deep text-cream">
      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">
        <div className="relative min-h-[360px] lg:min-h-0">
          <Image
            src="/images/scenes/flowers-soft.jpg"
            alt="Bó hoa trao tặng"
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/90 via-brown-deep/20 to-transparent" />
          <p className="absolute bottom-8 left-[var(--gutter)] font-display text-2xl leading-snug text-cream italic">
            <Slogan text={SLOGANS.love} quoted />
          </p>
        </div>

        <div className="section-y flex items-center">
          <div className="w-full max-w-[720px] px-[var(--gutter)] lg:pl-16 xl:pl-20">
            <SectionHeading
              light
              eyebrow="Quà theo dịp"
              title={
                <>
                  Mỗi dịp một <em>lời thương</em>
                </>
              }
              description="Chọn dịp — Ngọc An gợi ý sẵn hoa, giỏ trái cây và quà tặng phù hợp, kèm thiệp viết tay miễn phí."
            />
            {/* 1024–1279px: cột chữ hẹp → 1 cột để tên dịp không bị cắt */}
            <ul className="mt-8 grid sm:grid-cols-2 sm:gap-x-10 lg:max-xl:grid-cols-1">
              {OCCASIONS.map((o, i) => {
                const count = PRODUCTS.filter((p) => p.occasions.includes(o.slug)).length;
                return (
                  <Reveal as="li" key={o.slug} delay={i * 60}>
                    <Link
                      href={`/san-pham?dip=${o.slug}#shop-grid`}
                      scroll={false}
                      className="group flex items-center gap-3 border-b border-cream/15 py-3 transition-colors hover:border-sand"
                    >
                      {/* Một dòng: tên dịp · (ngày) số mẫu · mũi tên */}
                      <span className="min-w-0 flex-1 truncate text-[15px] text-cream transition-colors group-hover:text-sand">
                        {o.label}
                      </span>
                      <span className="shrink-0 text-[12px] whitespace-nowrap text-cream/50">
                        {o.date && <span className="font-semibold text-sand">{o.date} · </span>}
                        {count} mẫu
                      </span>
                      <Icon
                        name="arrow"
                        className="size-4 shrink-0 text-sand opacity-60 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                      />
                    </Link>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
