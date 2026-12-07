import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategory, getProductsByCategory } from "@/data/catalog";
import { buildMetadata } from "@/lib/seo";
import ShopBrowser from "@/components/product/ShopBrowser";
import ProductGridFallback from "@/components/product/ProductGridFallback";
import Icon from "@/components/ui/Icon";
import Reveal from "@/components/ui/Reveal";

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return buildMetadata({ title: c.name, description: `${c.slogan}. ${c.intro}`, path: `/danh-muc/${slug}` });
}

/**
 * Trang không tự đọc params (giữ App Shell dùng chung cho mọi link → điều hướng tức thì);
 * phần phụ thuộc slug nằm trong <Suspense>.
 */
export default function CategoryPage({ params }) {
  return (
    <Suspense fallback={<section data-hero="dark" className="h-hero bg-brown-deep" />}>
      <CategoryPageContent params={params} />
    </Suspense>
  );
}

async function CategoryPageContent({ params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const products = getProductsByCategory(slug);
  const others = CATEGORIES.filter((c) => c.slug !== slug);
  // Tách ở dấu gạch đầu tiên (slogan có thể có nhiều vế)
  const [lead, ...rest] = category.slogan.split(" – ");
  const tail = rest.join(" – ");

  return (
    <>
      {/* HERO: ảnh danh mục full-bleed, chữ neo góc dưới trái */}
      <section data-hero="dark" className="h-hero relative overflow-hidden bg-brown-deep text-cream">
        <Image src={category.image} alt={category.name} fill priority sizes="100vw" className="animate-hero-zoom object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brown-deep via-brown-deep/35 to-brown-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-brown-deep/50 to-transparent" />

        <div className="container-frame hero-pad relative flex h-full flex-col justify-end pb-[clamp(40px,6vh,72px)]">
          <nav aria-label="Breadcrumb" className="mb-auto flex items-center gap-2 pt-8 text-[12.5px] text-cream/70">
            <Link href="/" className="hover:text-cream">
              Trang chủ
            </Link>
            <span>/</span>
            <Link href="/san-pham" className="hover:text-cream">
              Cửa hàng
            </Link>
            <span>/</span>
            <span className="text-cream">{category.name}</span>
          </nav>

          <div className="grid items-end gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="eyebrow animate-fade-up text-sand">{category.en}</p>
              <h1 className="display-xl mt-5 animate-fade-up" style={{ "--delay": "100ms" }}>
                {category.name}
              </h1>
              <p
                className="mt-5 animate-fade-up font-display text-[clamp(1.2rem,1.8vw,1.6rem)] text-cream/90 italic"
                style={{ "--delay": "200ms" }}
              >
                {/* Điện thoại: xuống dòng ngay sau dấu gạch → mỗi vế trọn một cụm */}
                {lead}
                {tail && (
                  <>
                    {" "}
                    –<br className="sm:hidden" /> <span className="text-sand">{tail}</span>
                  </>
                )}
              </p>
              <p className="mt-5 max-w-2xl animate-fade-up text-[15px] leading-relaxed text-cream/75" style={{ "--delay": "300ms" }}>
                {category.intro}
              </p>
            </div>
            <div
              className="flex animate-fade-up items-center gap-5 lg:col-span-4 lg:justify-end lg:pt-[38px]"
              style={{ "--delay": "400ms" }}
            >
              {category.icon && (
                <span className="flex size-20 items-center justify-center rounded-full bg-cream/95">
                  <Image src={category.icon} alt="" width={56} height={56} className="h-12 w-auto" />
                </span>
              )}
              <a href="#shop-grid" className="group flex items-center gap-4">
                <span>
                  <span className="block font-display text-5xl leading-none text-cream">{products.length}</span>
                  <span className="text-[12px] tracking-[0.18em] text-cream/70 uppercase">sản phẩm</span>
                </span>
                <span className="flex size-12 items-center justify-center rounded-full border border-cream/40 transition-colors group-hover:bg-cream group-hover:text-brown-deep">
                  <Icon name="arrow" className="size-4 rotate-90" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-ivory pt-2">
        <Suspense fallback={<ProductGridFallback products={products} />}>
          <ShopBrowser lockedCategory={slug} />
        </Suspense>
      </div>

      {/* Danh mục khác */}
      <section className="section-y border-t border-line bg-linen">
        <div className="container-frame">
          <div className="flex items-center justify-between gap-6">
            <h2 className="display-md text-brown-deep">
              Khám phá <em className="font-normal text-terracotta italic">thêm</em>
            </h2>
            <Link
              href="/san-pham"
              className="group hidden items-center gap-2 text-sm font-semibold text-brown hover:text-terracotta sm:flex"
            >
              Tất cả sản phẩm <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="no-scrollbar -mx-[var(--gutter)] mt-8 flex snap-x scroll-px-(--gutter) gap-4 overflow-x-auto px-[var(--gutter)] sm:mt-10 md:gap-6">
            {others.map((c, i) => (
              <Reveal key={c.slug} delay={i * 60} className="w-[64%] shrink-0 snap-start sm:w-[38%] lg:w-[calc((100%-5*24px)/6)]">
                <Link href={`/danh-muc/${c.slug}`} className="group block">
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-2xl">
                    <Image
                      src={c.cover}
                      alt={c.name}
                      fill
                      sizes="(min-width:1024px) 16vw, 40vw"
                      className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-110"
                    />
                  </span>
                  <span className="mt-3 block font-display text-lg text-brown-deep group-hover:text-terracotta">{c.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
