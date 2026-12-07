import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, OCCASIONS, getCategory, getProduct, getRelated } from "@/data/catalog";
import { CARE_GUIDE, COMPLAINT_WINDOW, HIGHLIGHTS, describe } from "@/data/content";
import { SITE } from "@/constants/site";
import { buildMetadata } from "@/lib/seo";
import { formatPrice } from "@/lib/utils";
import ProductCard from "@/components/product/ProductCard";
import ProductPurchase from "@/components/product/ProductPurchase";
import ProductGallery from "@/components/product/ProductGallery";
import Disclosure from "@/components/ui/Disclosure";
import StickyCenter from "@/components/ui/StickyCenter";
import Icon from "@/components/ui/Icon";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    ...buildMetadata({ title: p.name, description: describe(p, p.category), path: `/san-pham/${slug}` }),
    openGraph: { images: [p.image] },
  };
}

/**
 * Trang không tự đọc params (giữ App Shell dùng chung cho mọi link → điều hướng tức thì);
 * phần phụ thuộc slug nằm trong <Suspense>.
 */
export default function ProductPage({ params }) {
  return (
    <Suspense fallback={<section className="min-h-screen bg-ivory" />}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}

async function ProductPageContent({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = getRelated(product, 4);
  const occasions = OCCASIONS.filter((o) => product.occasions.includes(o.slug));
  const images = product.images ?? [product.image];
  const highlights = HIGHLIGHTS[product.category] ?? [];
  const [lead, ...rest] = category.slogan.split(" – ");
  const tail = rest.join(" – ");
  const url = `${SITE.url}/san-pham/${slug}`;

  // Thông số theo thuộc tính sản phẩm của Ngọc An
  const specs = [
    ["Danh mục", category.name],
    ["Xuất xứ", product.origin],
    ["Đơn vị bán", product.unit],
    product.ocop && ["Chứng nhận", `OCOP ${product.ocopStars} sao`],
    occasions.length > 0 && ["Phù hợp dịp", occasions.map((o) => o.label).join(", ")],
  ].filter(Boolean);

  const sections = [
    ["Mô tả sản phẩm", <p key="d">{describe(product, product.category)}</p>],
    [
      "Thông tin sản phẩm",
      <dl key="s" className="divide-y divide-line rounded-2xl border border-line bg-white/60">
        {specs.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[130px_1fr] gap-4 px-5 py-3">
            <dt className="text-muted">{k}</dt>
            <dd className="font-medium text-brown-deep">{v}</dd>
          </div>
        ))}
      </dl>,
    ],
    ["Bảo quản", <p key="b">{CARE_GUIDE[product.category]}</p>],
    [
      "Giao hàng",
      <p key="g">
        Giao hỏa tốc nội thành TP.HCM {SITE.shipping.expressMinutes} với mẫu có sẵn. Miễn phí giao đơn từ{" "}
        {formatPrice(SITE.shipping.freeThreshold)} trong bán kính {SITE.shipping.freeRadiusKm}km; ngoài bán kính tính theo biểu phí đối tác
        (Grab, Ahamove…). Mẫu thiết kế riêng vui lòng đặt trước tối thiểu 1 ngày.
      </p>,
    ],
    [
      "Đổi trả",
      <p key="r">
        {COMPLAINT_WINDOW[product.category] ?? COMPLAINT_WINDOW.default} Sản phẩm hư hỏng do vận chuyển, lỗi chất lượng hoặc giao sai mẫu:
        đổi mới tương đương hoặc hoàn 100% giá trị trong 12 giờ.{" "}
        <Link href="/chinh-sach" className="font-medium text-terracotta transition-colors hover:text-rust">
          Xem chính sách
        </Link>
      </p>,
    ],
  ];

  // Dữ liệu có cấu trúc cho Google (Product + Breadcrumb)
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      url,
      sku: slug,
      image: images.map((i) => new URL(i, SITE.url).href),
      description: describe(product, product.category),
      brand: { "@type": "Brand", name: SITE.name },
      category: category.name,
      countryOfOrigin: "VN",
      offers: {
        "@type": "Offer",
        url,
        price: product.price,
        priceCurrency: "VND",
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@type": "Organization", name: SITE.name },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Trang chủ", "/"],
        ["Cửa hàng", "/san-pham"],
        [category.name, `/danh-muc/${category.slug}`],
        [product.name, `/san-pham/${slug}`],
      ].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + path })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      <section className="bg-ivory pt-[calc(var(--nav-height)+28px)] pb-[var(--section-y)]">
        <div className="container-frame">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[12.5px] text-muted">
            <Link href="/" className="transition-colors hover:text-terracotta">
              Trang chủ
            </Link>
            <span className="text-brown/30">/</span>
            <Link href="/san-pham" className="transition-colors hover:text-terracotta">
              Cửa hàng
            </Link>
            <span className="text-brown/30">/</span>
            <Link href={`/danh-muc/${category.slug}`} className="transition-colors hover:text-terracotta">
              {category.name}
            </Link>
            <span className="text-brown/30">/</span>
            <span className="text-brown-deep">{product.name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16 xl:gap-20">
            {/* Ảnh: dính khi cuộn, luôn nằm giữa vùng nhìn thấy */}
            <StickyCenter>
              <ProductGallery
                images={images}
                name={product.name}
                badge={product.badge}
                ocopStars={product.ocop ? product.ocopStars : null}
              />
            </StickyCenter>

            <div className="lg:py-4">
              <p className="eyebrow">
                {category.name} · {product.origin}
              </p>
              <h1 className="mt-4 font-display text-[clamp(2rem,3.2vw,2.9rem)] leading-[1.15] font-medium text-brown-deep">
                {product.name}
              </h1>
              <p className="mt-3 font-display text-[1.2rem] text-brown/80 italic">
                {lead}
                {tail && (
                  <>
                    {" "}
                    –<br className="sm:hidden" /> <span className="text-terracotta">{tail}</span>
                  </>
                )}
              </p>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y border-line py-5">
                <span className="font-display text-[2.2rem] leading-none text-terracotta">{formatPrice(product.price)}</span>
                <span className="text-sm text-muted">/ {product.unit}</span>
                <span className="w-full text-[12px] text-muted">
                  Giá tham khảo, có thể thay đổi theo mùa vụ — Ngọc An xác nhận trước khi chốt đơn.
                </span>
              </div>

              {product.ocop && (
                <p className="mt-5 inline-flex items-center gap-2 rounded-lg bg-linen px-3 py-2 text-[13px] text-brown">
                  <Icon name="shield" className="size-4 text-[#c8102e]" />
                  Sản phẩm đạt chuẩn OCOP {product.ocopStars} sao
                </p>
              )}

              {highlights.length > 0 && (
                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-[14px] text-ink/85">
                      <Icon name="check" className="mt-0.5 size-4 shrink-0 text-olive" strokeWidth={2.2} />
                      {h}
                    </li>
                  ))}
                </ul>
              )}

              {occasions.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[12.5px] text-muted">Phù hợp dịp:</span>
                  {occasions.map((o) => (
                    <Link
                      key={o.slug}
                      href={`/san-pham?dip=${o.slug}#shop-grid`}
                      className="rounded-full border border-brown/15 px-3 py-1 text-[12px] text-brown transition-colors hover:border-brown hover:bg-brown hover:text-cream"
                    >
                      {o.label}
                    </Link>
                  ))}
                </div>
              )}

              <div className="mt-8">
                <ProductPurchase product={product} />
              </div>

              <div className="mt-10 divide-y divide-line border-y border-line">
                {sections.map(([title, body], i) => (
                  <Disclosure key={title} summary={title} defaultOpen={i === 0}>
                    {body}
                  </Disclosure>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-y border-t border-line bg-linen">
          <div className="container-frame">
            <div className="flex items-center justify-between gap-6">
              <h2 className="display-md text-brown-deep">
                Có thể bạn <em className="font-normal text-terracotta italic">cũng thích</em>
              </h2>
              <Link
                href={`/danh-muc/${category.slug}`}
                className="group hidden items-center gap-2 text-sm font-semibold text-brown hover:text-terracotta sm:flex"
              >
                Xem {category.name.toLowerCase()} <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
