import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, getProductsByCategory } from "@/data/catalog";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

// Giữ 2 tiếng cuối dính nhau (vd "Mâm lễ", "Vật dụng") → không rớt 1 chữ xuống dòng
const keepTail = (name) => name.replace(/ (\S+)$/, " $1");

const MAIN = ["hoa-tuoi", "trai-cay", "nutrition", "qua-tang-mam-le"];

export default function CategoryShowcase() {
  const main = MAIN.map((s) => CATEGORIES.find((c) => c.slug === s));
  const more = CATEGORIES.filter((c) => !MAIN.includes(c.slug));

  return (
    <section className="section-y bg-ivory">
      <div className="container-frame">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <SectionHeading
            eyebrow="Đủ đầy ở một nơi"
            title={
              <>
                Khám phá <span className="whitespace-nowrap">thế giới</span> <em className="whitespace-nowrap">Ngọc An</em>
              </>
            }
            description="Hoa, trái cây, đặc sản, quà tặng và cây xanh — trọn vẹn mọi dịp."
          />
          <Link href="/san-pham" className="group flex items-center gap-2 text-sm font-semibold text-brown hover:text-terracotta">
            Xem tất cả sản phẩm <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
          {main.map((c, i) => (
            <Reveal key={c.slug} delay={i * 90}>
              <Link
                href={`/danh-muc/${c.slug}`}
                className="group relative block aspect-[3/4] max-h-[400px] sm:aspect-[5/4] lg:aspect-[4/5] w-full overflow-hidden rounded-2xl bg-linen"
              >
                <Image
                  src={c.cover}
                  alt={c.name}
                  fill
                  sizes="(min-width:1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-[1.07]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-brown-deep/85 via-brown-deep/10 to-transparent" />
                {c.icon && (
                  <span className="absolute top-3 left-3 flex size-11 items-center sm:top-4 sm:left-4 sm:size-14 justify-center rounded-full bg-ivory/95 shadow">
                    <Image src={c.icon} alt="" width={40} height={40} className="h-6 w-auto sm:h-8" />
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 p-4 sm:p-5 md:p-6">
                  <span className="block text-[10.5px] font-semibold tracking-[0.2em] text-sand uppercase max-sm:hidden">{c.en}</span>
                  <span className="mt-1 block font-display text-[1.2rem] leading-tight text-cream sm:text-[clamp(1.3rem,2vw,1.85rem)]">
                    {keepTail(c.name)}
                  </span>
                  <span className="mt-2 flex items-center gap-2 text-[12.5px] text-cream/80 sm:mt-3">
                    {getProductsByCategory(c.slug).length} sản phẩm
                    <Icon
                      name="arrow"
                      className="size-4 -translate-x-1 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                    />
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:mt-6 md:gap-6 lg:grid-cols-3">
          {more.map((c, i) => (
            <Reveal key={c.slug} delay={i * 90}>
              <Link href={`/danh-muc/${c.slug}`} className="group flex h-28 items-stretch overflow-hidden rounded-2xl bg-linen">
                <span className="relative block w-[38%] shrink-0 overflow-hidden rounded-xl sm:w-[30%] lg:w-[42%]">
                  <Image
                    src={c.cover}
                    alt={c.name}
                    fill
                    sizes="200px"
                    className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-110"
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col justify-center px-4 sm:px-5">
                  <span className="font-display text-lg text-brown-deep group-hover:text-terracotta max-sm:text-balance sm:text-xl">
                    {keepTail(c.name)}
                  </span>
                  <span className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-muted">{keepTail(c.slogan)}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
