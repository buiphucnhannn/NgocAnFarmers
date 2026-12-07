import Image from "next/image";
import { SLOGANS } from "@/constants/site";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";

const RITUALS = [
  { t: "Mâm ngũ quả", d: "Giao thừa, Tết Nguyên Đán" },
  { t: "Mâm cúng", d: "Giỗ, rằm, mùng một" },
  { t: "Lễ chùa", d: "Hoa sen, trái cây chay" },
  { t: "Hoa viếng", d: "Tưởng niệm, chia buồn" },
];

/**
 * Mâm lễ: nền nâu trầm, ảnh hoa sen trong khung vòm (gợi khám thờ) có viền mảnh bao ngoài + quầng sáng vàng phía sau,
 * dấu tròn "Đặt trước 1 ngày"; bên phải là 4 loại lễ dạng lưới 2×2 có số thứ tự. Cao vừa 1 màn hình.
 */
export default function RitualBand() {
  return (
    <section data-tone="dark" className="section-y relative overflow-hidden bg-brown-deep text-cream">
      {/* Quầng sáng ấm sau khung vòm */}
      <div className="pointer-events-none absolute top-1/2 left-[22%] size-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(211,152,44,0.22),transparent)]" />

      <div className="container-frame relative grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* Khung vòm */}
        <Reveal className="relative mx-auto w-full max-w-[400px] lg:col-span-5 lg:max-w-[420px]">
          <div className="absolute -inset-3.5 rounded-t-full rounded-b-[28px] border border-sand/35" />
          <div className="relative aspect-[3/4] max-h-[calc(100svh-var(--header-height)-2*var(--section-y))] min-h-[420px] overflow-hidden rounded-t-full rounded-b-2xl bg-black">
            <Image
              src="/images/scenes/ritual-altar.jpg"
              alt="Bàn thờ bày hoa cúc, trái cây và nến"
              fill
              sizes="(min-width:1024px) 420px, 90vw"
              className="object-cover object-[34%_60%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-brown-deep/60 to-transparent" />
          </div>
          {/* Dấu tròn */}
          <div className="absolute -right-4 bottom-10 grid size-[104px] place-items-center rounded-full bg-terracotta text-center shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] ring-[6px] ring-brown-deep sm:-right-8">
            <span className="leading-tight">
              <span className="block font-display text-[1.7rem] leading-none">1 ngày</span>
              <span className="mt-1 block text-[9.5px] font-semibold tracking-[0.18em] uppercase">Đặt trước</span>
            </span>
          </div>
        </Reveal>

        {/* Nội dung */}
        <div className="lg:col-span-6 lg:col-start-7">
          <p className="eyebrow text-sand">Mâm lễ hoa – trái cây</p>
          <h2 className="display-md mt-5">
            Giữ trọn lễ nghi –<br />
            <em className="font-normal text-sand italic">tâm an thành kính</em>
          </h2>
          <p className="mt-5 max-w-[480px] text-[15px] leading-relaxed text-cream/70">
            Mâm lễ được Ngọc An sắp đặt chỉn chu theo đúng phong tục từng dịp, hoa và trái cây tuyển chọn tươi mới trong ngày.
          </p>

          <ul className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {RITUALS.map((r, i) => (
              <Reveal as="li" key={r.t} delay={i * 90} className="flex gap-4 border-t border-cream/12 pt-5">
                <span className="font-display text-lg leading-none text-sand">0{i + 1}</span>
                <span>
                  <span className="block font-display text-[1.25rem] leading-tight">{r.t}</span>
                  <span className="mt-1 block text-[13.5px] text-cream/60">{r.d}</span>
                </span>
              </Reveal>
            ))}
          </ul>

          <p className="mt-8 flex items-start justify-center gap-2.5 text-center text-[13px] text-cream/60">
            <Icon name="camera" className="mt-0.5 size-4 shrink-0 text-sand" />
            Mẫu thiết kế riêng đặt trước tối thiểu 1 ngày · Gửi ảnh thành phẩm qua Zalo trước khi giao.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 max-sm:mx-auto max-sm:max-w-[320px] max-sm:flex-col">
            <Button href="/danh-muc/qua-tang-mam-le" variant="light">
              Xem mẫu mâm lễ <Icon name="arrow" className="size-4 transition-transform group-hover/btn:translate-x-1" />
            </Button>
            <Button data-consult variant="outline-light">
              Tư vấn theo ngân sách
            </Button>
          </div>
        </div>
      </div>
      <p className="sr-only">{SLOGANS.ritual}</p>
    </section>
  );
}
