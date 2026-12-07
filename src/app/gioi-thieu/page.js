import Image from "next/image";
import Link from "next/link";
import { SITE, SLOGANS } from "@/constants/site";
import { buildMetadata } from "@/lib/seo";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import PhotoGrid from "@/components/ui/PhotoGrid";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

export const metadata = buildMetadata({
  title: "Giới thiệu",
  description:
    "Câu chuyện Ngọc An Farmers Market — hoa tươi, trái cây Việt, đặc sản OCOP, quà tặng và mâm lễ: trao gửi yêu thương, đong đầy Bình An.",
  path: "/gioi-thieu",
});

const PILLARS = [
  {
    icon: "/images/brand/icon-fruit.png",
    en: "Fresh Fruit",
    vi: "Trái cây tươi",
    d: "Trái cây Việt chuẩn xuất khẩu, hữu cơ, canh tác sạch; bổ sung hàng nhập khẩu chính ngạch.",
    href: "/danh-muc/trai-cay",
  },
  {
    icon: "/images/brand/icon-flower.png",
    en: "Flowers",
    vi: "Hoa tươi",
    d: "Hoa nhập mới mỗi ngày cho sinh nhật, chúc mừng, 20/11, 8/3, 14/2 và cúng lễ.",
    href: "/danh-muc/hoa-tuoi",
  },
  {
    icon: "/images/brand/icon-nutrition.png",
    en: "Nutrition",
    vi: "Dinh dưỡng",
    d: "Thực dưỡng, eat clean, đặc sản OCOP và nông sản Việt phát thải thấp.",
    href: "/danh-muc/nutrition",
  },
  {
    icon: "/images/brand/icon-gift.png",
    en: "Farmers Gifts",
    vi: "Quà tặng",
    d: "Giỏ quà, hộp quà và mâm lễ hoa – trái cây cho mọi dịp trao gửi.",
    href: "/danh-muc/qua-tang-mam-le",
  },
];

const SLOGAN_LIST = [
  { s: SLOGANS.welcome, c: "Thương hiệu" },
  { s: SLOGANS.love, c: "Hoa tươi & quà tặng" },
  { s: SLOGANS.ritual, c: "Mâm lễ" },
  { s: SLOGANS.ocop, c: "Nutrition" },
  { s: SLOGANS.fresh, c: "Trái cây & nhà làm" },
  { s: SLOGANS.fortune, c: "Cây xanh phong thủy" },
];

const GALLERY = [
  {
    src: "/images/brand/mockup-3.jpg",
    alt: "Danh thiếp Ngọc An",
    cls: "col-span-12 aspect-[3/2] md:col-span-5 md:row-span-2 md:aspect-auto",
  },
  { src: "/images/brand/mockup-4.jpg", alt: "Ly giấy Ngọc An", cls: "col-span-6 aspect-[4/3] md:col-span-4 md:aspect-auto" },
  {
    src: "/images/brand/mockup-7.jpg",
    alt: "Áo đồng phục Ngọc An",
    cls: "col-span-6 aspect-[4/3] md:col-span-3 md:row-span-2 md:aspect-auto",
    pos: "object-[38%_50%]",
  },
  { src: "/images/brand/mockup-6.jpg", alt: "Túi vải Ngọc An", cls: "col-span-12 aspect-[3/2] md:col-span-4 md:aspect-auto" },
];

export default function AboutPage() {
  return (
    <>
      {/* HERO: mặt tiền cửa hàng full-bleed, chữ neo dưới */}
      <section data-hero="dark" className="h-hero relative overflow-hidden bg-brown-deep text-cream">
        <Image
          src="/images/scenes/orchard.jpg"
          alt="Thu hoạch trái cây tại vườn"
          fill
          priority
          sizes="100vw"
          className="animate-hero-zoom object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-deep via-brown-deep/60 to-brown-deep/5" />
        <div className="container-frame relative flex h-full items-end pb-[clamp(40px,7vh,80px)]">
          <div className="grid w-full items-end gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="eyebrow animate-fade-up text-sand">Về chúng tôi</p>
              <h1
                className="mt-5 animate-fade-up font-display text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[1.24] font-medium"
                style={{ "--delay": "100ms" }}
              >
                Trao gửi yêu thương,
                <br />
                <em className="font-normal text-sand italic">đong đầy Bình An</em>
              </h1>
            </div>
            <p
              className="animate-fade-up text-[15.5px] leading-relaxed text-cream/80 lg:col-span-4 lg:col-start-9 lg:pt-[38px]"
              style={{ "--delay": "250ms" }}
            >
              Ngọc An Farmers Market là nơi hoa tươi, trái cây Việt, đặc sản OCOP, quà tặng – mâm lễ và cây xanh hội tụ — để mỗi món quà đều
              mang theo sự bình an.
            </p>
          </div>
        </div>
      </section>

      {/* Câu chuyện */}
      <section className="section-y bg-ivory">
        <div className="container-frame grid items-center gap-12 sm:gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] max-h-[600px] w-full overflow-hidden rounded-2xl sm:max-lg:aspect-[3/2]">
              <Image
                src="/images/brand/mockup-2.jpg"
                alt="Tạp dề nhân viên Ngọc An"
                fill
                sizes="(min-width:1024px) 38vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-3 -bottom-6 hidden rounded-2xl lg:-right-6 bg-terracotta px-8 py-7 text-cream shadow-xl md:block">
              <p className="font-display text-4xl leading-none">100%</p>
              <p className="mt-2 text-[12px] tracking-[0.16em] uppercase">Hoa nhập mới mỗi ngày</p>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Câu chuyện Ngọc An"
              className="text-balance"
              title={
                /* Giữ nguyên cụm từ ghép trên một dòng — chỉ ngắt giữa các cụm */
                <>
                  <span className="whitespace-nowrap">Người Việt</span> <span className="whitespace-nowrap">cũng được</span>{" "}
                  <span className="whitespace-nowrap">thưởng thức</span> <em className="whitespace-nowrap">sản phẩm Việt</em>{" "}
                  <span className="whitespace-nowrap">chất lượng</span>
                </>
              }
            />
            <div className="mt-6 space-y-4 text-justify text-[15px] leading-[1.8] text-ink/80">
              <p>
                Ngọc An bắt đầu từ một mong muốn giản dị: mang những sản phẩm Việt tốt nhất — trái cây xuất khẩu, nông sản hữu cơ, đặc sản
                OCOP — đến gần hơn với mỗi gia đình. Chúng tôi không chạy theo hàng ngoại, mà chọn tôn vinh tinh hoa nông sản Việt, tuyển
                chọn tận tâm từ từng nhà vườn.
              </p>
              <p>
                Ở Ngọc An, bạn tìm thấy đủ đầy cho mọi dịp: một bó hoa chúc mừng, giỏ trái cây biếu tặng, mâm lễ thành kính cho ngày giỗ,
                chậu cây phong thủy cho ngày khai trương, và cả ly nước ép, bánh bò nhà làm cho một buổi sáng an lành.
              </p>
            </div>
            <blockquote className="mt-8 border-l-2 border-sand pl-6 font-display text-[clamp(1.3rem,2vw,1.75rem)] leading-snug text-brown italic">
              “{SLOGANS.welcome}”
            </blockquote>
          </div>
        </div>
      </section>

      {/* 4 trụ cột (icon từ logo) */}
      <section className="section-y bg-cream">
        <div className="container-frame">
          <SectionHeading
            align="center"
            eyebrow="Bốn trụ cột"
            title={
              <>
                Một cửa hàng, <em>trọn vẹn</em> mọi dịp
              </>
            }
          />
          <div className="mt-10 grid grid-cols-2 gap-px bg-brown/10 sm:mt-14 lg:grid-cols-4">
            {PILLARS.map((p, i) => (
              <Reveal key={p.en} delay={i * 90} className="bg-cream">
                <Link
                  href={p.href}
                  className="group flex h-full flex-col items-center px-3 py-8 text-center sm:px-6 sm:py-10 transition-colors hover:bg-ivory"
                >
                  <Image
                    src={p.icon}
                    alt=""
                    width={96}
                    height={96}
                    className="h-14 w-auto transition sm:h-20-transform duration-500 ease-soft group-hover:-translate-y-1.5"
                  />
                  <p className="mt-4 text-[10px] font-semibold tracking-[0.18em] sm:mt-6 sm:text-[11px] sm:tracking-[0.22em] text-olive uppercase">
                    {p.en}
                  </p>
                  <p className="mt-1 font-display text-xl text-brown-deep sm:text-2xl">{p.vi}</p>
                  <p className="mt-2 max-w-[240px] text-[13px] leading-relaxed text-muted sm:mt-3 sm:text-[14px]">{p.d}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 slogan */}
      <section className="section-y relative overflow-hidden bg-brown-deep text-cream">
        <Image
          src="/images/brand/logo-mark-light.png"
          alt=""
          width={251}
          height={311}
          aria-hidden
          className="pointer-events-none absolute -top-10 -right-10 w-[380px] opacity-[0.05]"
        />
        <div className="container-frame relative">
          <SectionHeading
            light
            eyebrow="Tinh thần thương hiệu"
            title={
              <>
                Sáu lời <em className="whitespace-nowrap">Ngọc An</em> gửi gắm
              </>
            }
          />
          <ol className="mt-10 grid gap-x-14 sm:mt-14 md:grid-cols-2">
            {SLOGAN_LIST.map((x, i) => (
              <Reveal as="li" key={x.s} delay={(i % 2) * 100} className="flex gap-4 border-t border-cream/15 py-6 sm:gap-6 sm:py-8">
                <span className="font-display text-xl text-sand">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-display text-[clamp(1.25rem,1.8vw,1.65rem)] leading-snug text-cream max-sm:text-balance">
                    {/* Điện thoại: xuống dòng ngay sau dấu gạch đầu tiên → mỗi vế trọn cụm */}
                    {(() => {
                      const [a, ...rest] = x.s.split(" – ");
                      return rest.length ? (
                        <>
                          {a} –<br className="sm:hidden" /> {rest.join(" – ")}
                        </>
                      ) : (
                        x.s
                      );
                    })()}
                  </span>
                  <span className="mt-2 block text-[11px] tracking-[0.2em] text-cream/50 uppercase">{x.c}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Nhận diện thương hiệu */}
      <section className="section-y bg-ivory">
        <div className="container-frame">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <SectionHeading
              eyebrow="Nhận diện"
              title={
                <>
                  Ấm áp như <em>nắng sớm</em>
                </>
              }
              description="Vàng cát, cam đất, nâu đất — bảng màu lấy cảm hứng từ đất và trái chín, để hoa và trái cây luôn là nhân vật chính."
            />
            <div className="flex gap-2">
              {["#794e2f", "#c3713b", "#d3982c", "#b8532e", "#fff4dd"].map((c) => (
                <span key={c} className="size-10 rounded-full border border-line" style={{ background: c }} title={c} />
              ))}
            </div>
          </div>
          {/* Bento 1 khối: cao vừa 1 màn hình (ảnh lớn trái · 2 ảnh giữa xếp chồng · ảnh dọc phải) */}
          <PhotoGrid items={GALLERY} className="mt-10 grid grid-cols-12 gap-4 md:h-[clamp(420px,56vh,540px)] md:grid-rows-2 md:gap-5" />
        </div>
      </section>

      {/* CTA: chữ trên nền nâu bên trái · ảnh mặt tiền cửa hàng rõ nét bên phải (không chồng chữ lên biển hiệu) */}
      <section data-tone="dark" className="section-y relative overflow-hidden border-b border-cream/10 bg-brown-deep text-cream">
        <div className="pointer-events-none absolute top-1/2 right-[18%] size-[640px] translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(211,152,44,0.16),transparent)]" />
        <div className="container-frame relative grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow text-sand">Ghé Ngọc An</p>
            <h2 className="display-lg mt-5 text-balance">
              {SLOGANS.fresh.split("–")[0]}– <em className="font-normal text-sand italic">{SLOGANS.fresh.split("–")[1].trim()}</em>
            </h2>
            <p className="mt-6 flex max-w-md items-start gap-3 text-[15px] leading-relaxed text-pretty text-cream/75">
              <Icon name="pin" className="mt-1 size-4 shrink-0 text-sand" />
              {SITE.contact.address}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/san-pham" variant="light">
                Mua sắm ngay <Icon name="arrow" className="size-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>
              <Button data-consult variant="outline-light">
                Nhận tư vấn
              </Button>
            </div>
          </div>
          <Reveal className="relative lg:col-span-7">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]">
              <Image
                src="/images/brand/mockup-5.jpg"
                alt="Mặt tiền Ngọc An Farmers Market"
                fill
                sizes="(min-width:1024px) 56vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
