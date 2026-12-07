import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { SITE, SLOGANS } from "@/constants/site";
import Icon from "@/components/ui/Icon";
import PauseOffscreen from "@/components/ui/PauseOffscreen";

/**
 * 7 ảnh tượng trưng 7 dịch vụ, ghép thành một bức collage không khung:
 * các ảnh chồng mép lên nhau, viền mờ dần (mask) hòa vào nền nâu và hòa vào nhau.
 * `box`: [trái, trên, rộng, cao] tính theo % vùng collage. `at`: [x, y] % trong ảnh — chỗ đặt nhãn, ngay cạnh vật tượng trưng.
 * Nhãn xếp theo lưới đều của cả collage: 3 cột tâm 20% / 50% / 80%; hàng trên 34%, hàng dưới 86%; cột phải cách đều 34 → 60 → 86%.
 * Đổi ảnh: sửa `src` (và chỉnh `at` cho khớp vật thể mới).
 */
const TILES = [
  // Cột 1
  { label: "Hoa tươi", at: [50, 74], href: "/danh-muc/hoa-tuoi", src: "/images/services/flowers.jpg", box: [0, 2, 40, 58], pos: "50% 38%" },
  {
    label: "Đặc sản OCOP",
    at: [50, 53.5],
    href: "/danh-muc/nutrition",
    src: "/images/services/ocop.jpg",
    box: [0, 48, 40, 56],
    pos: "50% 74%",
    tone: "brightness-[.8] sepia-[.2]",
  },
  // Cột 2
  {
    label: "Trái cây Việt",
    at: [50, 71],
    href: "/danh-muc/trai-cay",
    src: "/images/services/fruit.jpg",
    box: [30, 0, 40, 48],
    pos: "50% 45%",
  },
  {
    label: "Quà tặng",
    at: [50, 73.5],
    href: "/danh-muc/qua-tang-mam-le",
    src: "/images/services/gifts.jpg",
    box: [30, 36, 40, 68],
    pos: "50% 50%",
  },
  // Cột 3
  {
    label: "Cây phong thủy",
    at: [50, 81],
    href: "/danh-muc/cay-xanh",
    src: "/images/services/plants.jpg",
    box: [60, 0, 40, 42],
    pos: "50% 62%",
    tone: "brightness-[.8] sepia-[.2]",
  },
  {
    label: "Mâm lễ",
    at: [45, 75],
    href: "/danh-muc/qua-tang-mam-le",
    src: "/images/services/offering.jpg",
    box: [60, 30, 40, 40],
    pos: "75% 22%",
  },
  {
    label: "Nhà Ngọc An",
    at: [50, 61],
    href: "/danh-muc/nha-ngoc-an",
    src: "/images/services/homemade.jpg",
    box: [60, 58, 40, 46],
    pos: "50% 60%",
  },
];

/**
 * Hero trang chủ: collage 7 dịch vụ hòa vào nền bên phải (tràn cả dưới header),
 * chữ trên nền nâu đậm bên trái. Cao đúng 1 màn hình (h-hero).
 */
export default function HomeHero() {
  return (
    <section data-hero="dark" className="h-hero relative overflow-hidden bg-brown-deep text-cream">
      {/* Collage dịch vụ — 3 cột đều nhau, ảnh chồng mép và mờ dần vào nhau */}
      <div className="hero-collage absolute inset-0">
        {TILES.map((t, i) => {
          const [l, top, w, h] = t.box;
          const [ax, ay] = t.at;
          return (
            <Fragment key={t.label}>
              {/* Vùng bấm = phần ảnh rõ nét ở giữa, nằm trên lớp ảnh (không bị mask làm mờ) */}
              <Link
                href={t.href}
                tabIndex={-1}
                aria-label={t.label}
                style={{ left: `${l + w * 0.2}%`, top: `${top + h * 0.2}%`, width: `${w * 0.6}%`, height: `${h * 0.6}%` }}
                className="group/tile peer/tile absolute z-10 hidden lg:block"
              >
                {/* Nhãn đặt ngay cạnh vật tượng trưng; quầng tối mềm phía sau giúp chữ nổi trên mọi ảnh */}
                <span
                  style={{ left: `${((ax - 20) / 60) * 100}%`, top: `${((ay - 20) / 60) * 100}%`, "--delay": `${700 + i * 90}ms` }}
                  className="tile-label absolute flex -translate-x-1/2 -translate-y-1/2 animate-fade-up items-center gap-2 text-[12.5px] font-bold tracking-[0.22em] whitespace-nowrap text-cream uppercase transition-colors duration-300 group-hover/tile:text-white"
                >
                  <span className="relative">
                    {t.label}
                    <span className="absolute inset-x-0 -bottom-1.5 h-px origin-left scale-x-0 bg-sand transition-transform duration-500 ease-soft group-hover/tile:scale-x-100" />
                  </span>
                  <Icon name="arrow" className="size-3.5 transition-transform duration-300 ease-soft group-hover/tile:translate-x-1.5" />
                </span>
              </Link>
              <div
                style={{ left: `${l}%`, top: `${top}%`, width: `${w}%`, height: `${h}%`, "--delay": `${150 + i * 110}ms` }}
                className="feather pointer-events-none absolute animate-fade-up overflow-hidden transition-[filter] duration-700 peer-hover/tile:brightness-110"
              >
                <Image
                  src={t.src}
                  alt=""
                  fill
                  priority={i < 4}
                  quality={85}
                  sizes="(min-width:1024px) 26vw, 50vw"
                  style={{ objectPosition: t.pos, animationDelay: `${-i * 3}s` }}
                  className={`animate-drift object-cover ${t.tone ?? ""}`}
                />
              </div>
            </Fragment>
          );
        })}
        {/* Hòa mép trái collage vào vùng chữ + viền tối ấm */}
        <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[18%] bg-gradient-to-r from-brown-deep to-transparent lg:block" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_50%,transparent_45%,rgba(74,46,29,0.5)_100%)]" />
      </div>

      {/* Lớp phủ: mobile phủ toàn bộ; mép trên làm dịu cho header */}
      <div className="absolute inset-0 bg-brown-deep/75 lg:hidden" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brown-deep/80 to-transparent" />

      <div className="container-frame hero-pad pointer-events-none relative flex h-full flex-col">
        <div className="flex flex-1 flex-col justify-center py-8">
          <div className="pointer-events-auto max-w-[560px] lg:max-w-(--hero-text-w)">
            <p className="eyebrow animate-fade-up text-sand">Ngọc An Farmers Market</p>
            <h1
              className="mt-5 animate-fade-up font-display text-[clamp(2.3rem,4vw,3.9rem)] leading-[1.16] font-medium tracking-[-0.01em]"
              style={{ "--delay": "120ms" }}
            >
              Vào Ngọc An –<br />
              <em className="font-normal text-sand italic">chạm Bình An</em>
            </h1>
            <p className="mt-5 max-w-[470px] animate-fade-up text-[15px] leading-relaxed text-cream/75" style={{ "--delay": "240ms" }}>
              Hoa tươi mỗi sáng, trái cây Việt chuẩn xuất khẩu, đặc sản OCOP, giỏ quà – mâm lễ và cây xanh phong thủy — đủ đầy ở một nơi,
              tuyển chọn tận tâm cho mọi dịp trao gửi yêu thương.
            </p>
          </div>
        </div>

        {/* Cam kết giao hàng */}
        <ul
          className="pointer-events-auto grid max-w-[560px] animate-fade-up grid-cols-2 gap-4 border-t border-cream/15 pt-5 pb-[clamp(24px,4.5vh,44px)] text-[12.5px] max-lg:pr-14 sm:gap-6 sm:text-[13px] sm:max-lg:pr-16 lg:max-w-(--hero-text-w)"
          style={{ "--delay": "480ms" }}
        >
          <li className="flex items-start gap-2 sm:gap-3">
            <Icon name="truck" className="mt-0.5 size-4 shrink-0 text-sand sm:size-5" />
            <span>
              <span className="block font-semibold text-cream">Giao hỏa tốc</span>
              <span className="whitespace-nowrap">{SITE.shipping.expressMinutes}</span> <span className="whitespace-nowrap">nội thành</span>
            </span>
          </li>
          <li className="flex items-start gap-2 sm:gap-3">
            <Icon name="leaf" className="mt-0.5 size-4 shrink-0 text-sand sm:size-5" />
            <span>
              <span className="block font-semibold text-cream">Tươi mỗi ngày</span>
              Tuyển chọn tận tâm
            </span>
          </li>
        </ul>
      </div>
      <p className="sr-only">{SLOGANS.welcome}</p>
      <PauseOffscreen />
    </section>
  );
}
