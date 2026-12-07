import Link from "next/link";
import { BUDGETS, PRODUCTS } from "@/data/catalog";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

/** Chọn quà theo ngân sách — dải gọn, 4 ô số lớn. */
export default function BudgetSection() {
  return (
    <section className="bg-ivory py-[clamp(56px,6vw,88px)]">
      <div className="container-frame grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Chọn theo ngân sách</p>
          <h2 className="display-md mt-5 text-brown-deep">
            Quà nào cũng <em className="font-normal text-terracotta italic">chỉn chu</em>
          </h2>
          <p className="mt-4 max-w-sm text-[14.5px] text-muted">
            Đơn từ 2 triệu cho sự kiện, doanh nghiệp: hỗ trợ VAT, chiết khấu theo số lượng, giao đa điểm.
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-px bg-line md:grid-cols-4 lg:col-span-8">
          {BUDGETS.map((b, i) => {
            const n = PRODUCTS.filter((p) => p.price >= b.min && p.price < b.max).length;
            return (
              <Reveal as="li" key={b.slug} delay={i * 80} className="bg-ivory">
                <Link
                  href={`/san-pham?gia=${b.slug}#shop-grid`}
                  scroll={false}
                  className="group flex h-full flex-col items-center justify-between gap-6 rounded-2xl px-3 py-6 text-center transition-colors hover:bg-linen sm:gap-8 sm:p-6 md:p-8 lg:max-xl:px-3"
                >
                  <span className="text-[11px] font-semibold tracking-[0.18em] whitespace-nowrap text-olive uppercase">{n} lựa chọn</span>
                  <span>
                    <span className="block font-display text-[clamp(1.3rem,5.4vw,1.5rem)] leading-tight sm:text-[clamp(1.5rem,2.2vw,2.1rem)] text-balance text-brown-deep group-hover:text-terracotta">
                      {b.label.replace(" triệu", " triệu")}
                    </span>
                    <Icon name="arrow" className="mx-auto mt-3 size-5 text-terracotta transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
