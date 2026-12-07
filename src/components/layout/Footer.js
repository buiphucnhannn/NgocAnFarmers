import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/constants/site";
import { FOOTER_LINKS } from "@/constants/navigation";
import { CATEGORIES } from "@/data/catalog";
import Icon from "@/components/ui/Icon";
import HomeLink from "@/components/ui/HomeLink";

const HEAD = "mb-4 text-[11px] font-semibold tracking-[0.22em] text-cream uppercase";
const LINK = "transition-colors hover:text-sand";

export default function Footer() {
  const { contact, socials } = SITE;

  const socialLinks = [
    { href: socials.facebook, label: "Facebook", icon: <Icon name="facebook" className="size-4" /> },
    { href: socials.tiktok, label: "TikTok", icon: <Icon name="tiktok" className="size-4" /> },
    { href: contact.zalo, label: "Zalo", icon: <span className="text-[10px] font-bold">Zalo</span> },
  ];

  return (
    <footer className="relative overflow-hidden bg-brown-deep text-[13.5px] text-cream/70">
      <div className="container-frame grid grid-cols-2 gap-x-6 gap-y-10 pt-14 pb-12 lg:grid-cols-12 lg:gap-8">
        {/* Thương hiệu */}
        {/* 1024–1279px: khối thương hiệu nằm riêng một hàng → 3 cột còn lại đủ rộng, link không xuống dòng */}
        {/* Điện thoại / tablet: căn giữa logo, mô tả và mạng xã hội */}
        <div className="col-span-2 flex flex-col items-center text-center lg:block lg:col-span-4 lg:pr-10 lg:text-left lg:max-xl:col-span-12 lg:max-xl:flex lg:max-xl:flex-row lg:max-xl:items-center lg:max-xl:gap-10">
          <HomeLink
            aria-label={`${SITE.name} – Về đầu trang chủ`}
            className="inline-block transition-opacity duration-300 hover:opacity-80"
          >
            <Image src="/images/brand/logo-full-light.png" alt={SITE.name} width={1609} height={732} className="h-auto w-40" />
          </HomeLink>
          <p className="mt-5 max-w-[320px] leading-relaxed lg:max-xl:mt-0 lg:max-xl:max-w-[440px]">
            Hoa tươi, trái cây Việt, đặc sản OCOP, quà tặng – mâm lễ và cây xanh phong thủy — tuyển chọn tận tâm, đủ đầy ở một nơi.
          </p>
          <div className="mt-6 flex gap-2.5 lg:max-xl:mt-0 lg:max-xl:ml-auto">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex size-9 items-center justify-center rounded-full border border-cream/20 transition-colors hover:border-sand hover:text-sand"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Danh mục */}
        <div className="lg:col-span-2 lg:max-xl:col-span-3">
          <p className={HEAD}>Danh mục</p>
          <ul className="space-y-2">
            {CATEGORIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/danh-muc/${c.slug}`} className={LINK}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Hỗ trợ */}
        <div className="lg:col-span-2 lg:max-xl:col-span-3">
          <p className={HEAD}>Hỗ trợ</p>
          <ul className="space-y-2">
            {FOOTER_LINKS.support.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={LINK}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/gioi-thieu" className={LINK}>
                Về Ngọc An
              </Link>
            </li>
            <li>
              <button type="button" data-consult className={LINK}>
                Đăng ký tư vấn
              </button>
            </li>
          </ul>
        </div>

        {/* Ghé cửa hàng: bản đồ + liên hệ */}
        <div className="col-span-2 lg:col-span-4 lg:max-xl:col-span-6">
          <p className={HEAD}>Ghé cửa hàng</p>
          <div className="relative h-[150px] overflow-hidden rounded-xl bg-brown ring-1 ring-cream/10">
            <iframe
              title="Bản đồ Ngọc An Farmers Market"
              src={contact.mapEmbed}
              className="pointer-events-none absolute inset-0 size-full border-0 grayscale-[30%] sepia-[20%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* iframe không nhận chuột (để lăn chuột qua bản đồ vẫn cuộn trang); bấm vào bản đồ → mở Google Maps */}
            <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" aria-label="Mở bản đồ lớn" className="absolute inset-0" />
            <a
              href={contact.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-2.5 bottom-2.5 inline-flex h-8 items-center gap-1.5 rounded-full bg-brown-deep/90 px-3.5 text-[12px] font-semibold text-cream shadow-lg backdrop-blur transition-colors hover:bg-terracotta"
            >
              <Icon name="pin" className="size-3.5" /> Chỉ đường
            </a>
          </div>
          <ul className="mt-4 space-y-2">
            <li className="flex gap-2.5">
              <Icon name="pin" className="mt-[3px] size-3.5 shrink-0 text-sand" />
              <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className={LINK}>
                {contact.address}
              </a>
            </li>
            <li className="flex flex-wrap gap-x-6 gap-y-2">
              <span className="flex gap-2.5">
                <Icon name="phone" className="mt-[3px] size-3.5 shrink-0 text-sand" />
                <a href={`tel:${contact.phone}`} className={LINK}>
                  {contact.phoneDisplay} (Zalo)
                </a>
              </span>
              <span className="flex gap-2.5">
                <Icon name="clock" className="mt-[3px] size-3.5 shrink-0 text-sand" />
                {contact.openingHours}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/10">
        <div className="container-frame flex flex-col justify-between gap-2 py-5 text-[12px] text-cream/45 md:flex-row md:items-center">
          <p>© Ngọc An Farmers Market · Ảnh sản phẩm mang tính minh họa.</p>
          <p>Thanh toán: Tiền mặt · Chuyển khoản · MoMo · ZaloPay · Quẹt thẻ</p>
        </div>
      </div>
    </footer>
  );
}
