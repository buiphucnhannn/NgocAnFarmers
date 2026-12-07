import Image from "next/image";
import { POLICY, POLICY_HIGHLIGHTS } from "@/data/policy";
import { SITE } from "@/constants/site";
import { buildMetadata } from "@/lib/seo";
import PolicyToc from "@/components/sections/PolicyToc";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: "Chính sách bán hàng",
  description: "Cam kết chất lượng, giao hàng, đặt cọc, đổi trả – hoàn tiền và ưu đãi thành viên tại Ngọc An Farmers Market.",
  path: "/chinh-sach",
});

function Item({ item }) {
  if (typeof item === "string") return <li>{item}</li>;
  return (
    <li>
      <strong>{item.lead}</strong> {item.text}
      {item.sub && (
        <ul className="mt-3 ml-1 !space-y-2 border-l border-line py-1 pl-4">
          {item.sub.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function PolicyPage() {
  return (
    <>
      {/* HERO: ảnh trái tràn mép, chữ + 4 cam kết nổi bật bên phải */}
      <section className="h-hero relative overflow-hidden bg-cream max-lg:h-auto">
        <div className="grid h-full lg:grid-cols-12">
          {/* Điện thoại / tablet: ảnh thành dải ngang nằm dưới phần chữ */}
          <div className="relative order-last h-[clamp(200px,30svh,340px)] lg:order-none lg:col-span-5 lg:h-auto">
            <Image
              src="/images/brand/mockup-6-hd.jpg"
              alt="Túi vải Ngọc An"
              fill
              priority
              quality={90}
              /* Ảnh ngang hiển thị trong khung dọc (cắt theo chiều cao) → cần ảnh rộng ~1.5× khung để không bị phóng to mờ */
              sizes="(min-width:1024px) 64vw, 100vw"
              className="animate-hero-zoom object-cover"
            />
            {/* Mép trên hòa vào nền kem để logo (chữ nâu) trên header luôn rõ */}
            <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[calc(var(--nav-height)+56px)] bg-gradient-to-b lg:block from-cream via-cream/75 to-transparent" />
          </div>
          <div className="hero-pad flex h-full items-center max-lg:pt-[calc(var(--nav-height)+40px)] max-lg:pb-10 lg:col-span-7">
            <div className="w-full max-w-[760px] px-[var(--gutter)] lg:pl-16 xl:pl-20">
              <p className="eyebrow animate-fade-up">Chính sách bán hàng</p>
              <h1
                className="mt-6 animate-fade-up font-display text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[1.14] font-medium text-brown-deep"
                style={{ "--delay": "100ms" }}
              >
                Minh bạch để bạn <em className="font-normal text-terracotta italic">an tâm</em>
              </h1>
              <p className="mt-6 max-w-xl animate-fade-up text-[15.5px] text-ink/75" style={{ "--delay": "200ms" }}>
                Từ chất lượng sản phẩm, giao nhận, đặt cọc đến đổi trả — mọi quy định đều rõ ràng, thiện chí và bảo đảm quyền lợi của khách
                hàng.
              </p>
              {/* subgrid: số · tiêu đề · mô tả của 4 cột thẳng hàng nhau dù tiêu đề dài 1 hay 2 dòng */}
              <dl
                className="mt-12 grid animate-fade-up grid-cols-2 gap-x-8 border-t border-brown/15 pt-10 sm:grid-cols-4"
                style={{ "--delay": "320ms" }}
              >
                {POLICY_HIGHLIGHTS.map((h) => (
                  <div key={h.t} className="row-span-3 grid grid-rows-subgrid content-start pb-8 sm:pb-0">
                    <dt className="font-display text-[clamp(2rem,3vw,2.75rem)] leading-none text-terracotta">{h.v}</dt>
                    <dd className="mt-3 text-[13px] leading-snug font-semibold text-balance text-brown-deep">{h.t}</dd>
                    <dd className="mt-1.5 text-[12px] leading-relaxed text-pretty text-muted">{h.d}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-ivory">
        <div className="container-frame grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-[calc(var(--header-height)+40px)]">
              <PolicyToc items={POLICY.map(({ id, title }) => ({ id, title }))} />
              <div className="mt-10 rounded-2xl bg-linen p-6">
                <p className="font-display text-xl text-brown-deep">Cần hỗ trợ?</p>
                <p className="mt-2 text-[13px] text-muted">Gửi mã đơn và hình ảnh/video để shop kiểm tra nhanh nhất.</p>
                <a href={`tel:${SITE.contact.phone}`} className="mt-4 flex items-center gap-2 text-sm font-semibold text-terracotta">
                  <Icon name="phone" className="size-4" /> {SITE.contact.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>

          {/* Điện thoại / tablet: mục lục dạng chip cuộn ngang */}
          <nav
            aria-label="Mục lục chính sách"
            className="no-scrollbar -mx-(--gutter) -mb-4 flex gap-2 overflow-x-auto px-(--gutter) lg:hidden"
          >
            {POLICY.map(({ id, title }, i) => (
              <a
                key={id}
                href={`#${id}`}
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-brown/15 bg-white px-4 text-[13px] whitespace-nowrap text-brown transition-colors hover:border-brown/60 hover:text-terracotta"
              >
                <span className="text-sand">{String(i + 1).padStart(2, "0")}</span>
                {title}
              </a>
            ))}
          </nav>

          <article className="prose-policy lg:col-span-9 xl:pl-10">
            {POLICY.map((sec, i) => (
              <section key={sec.id} id={sec.id} className="border-b border-line py-10 first:pt-0 sm:py-12 last:border-0">
                <h2 className="flex items-baseline gap-4">
                  <span className="font-display text-base text-sand">{String(i + 1).padStart(2, "0")}</span>
                  {sec.title}
                </h2>
                {sec.intro && <p className="mb-5">{sec.intro}</p>}
                <ul>
                  {sec.items.map((it, k) => (
                    <Item key={k} item={it} />
                  ))}
                </ul>
                {sec.table && (
                  <div className="mt-8 overflow-hidden rounded-2xl border border-line">
                    <table className="w-full text-left text-[14px]">
                      <thead className="bg-brown text-cream max-sm:hidden">
                        <tr>
                          <th className="px-5 py-3 font-semibold">Hạng mục vận chuyển</th>
                          <th className="px-5 py-3 font-semibold">Chi tiết chính sách</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {sec.table.map(([a, b]) => (
                          <tr key={a} className="odd:bg-white even:bg-linen/50 max-sm:block max-sm:px-5 max-sm:py-4">
                            {/* Điện thoại: mỗi hàng thành một thẻ — hạng mục ở trên, chi tiết bên dưới */}
                            <td className="w-[34%] px-5 py-4 align-top font-semibold text-brown-deep max-sm:block max-sm:w-full max-sm:p-0">
                              {a}
                            </td>
                            <td className="px-5 py-4 text-ink/80 max-sm:mt-1 max-sm:block max-sm:p-0">{b}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
            {/* Kết trang: căn giữa theo cột nội dung */}
            <div className="mt-12 flex flex-col items-center rounded-2xl bg-linen/60 px-6 py-10 text-center">
              <p className="font-display text-2xl text-brown-deep">Còn điều gì chưa rõ?</p>
              <p className="mt-2 max-w-md text-[14px] text-muted">
                Ngọc An luôn sẵn lòng giải đáp mọi thắc mắc về đơn hàng, giao nhận và đổi trả.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button href="/san-pham">Bắt đầu mua sắm</Button>
                <Button href={SITE.contact.zalo} variant="outline">
                  Hỏi đáp qua Zalo
                </Button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
