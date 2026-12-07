"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLenis } from "lenis/react";
import { BUDGETS, CATEGORIES, OCCASIONS, PRODUCTS } from "@/data/catalog";
import ProductCard from "./ProductCard";
import ChipOverflow from "./ChipOverflow";
import SortSelect from "./SortSelect";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const SORTS = [
  { key: "featured", label: "Nổi bật" },
  { key: "price-asc", label: "Giá tăng dần" },
  { key: "price-desc", label: "Giá giảm dần" },
  { key: "name", label: "Tên A – Z" },
];

/**
 * Bộ lọc + lưới sản phẩm. Danh mục chỉ 1 tầng: mỗi danh mục là một trang riêng /danh-muc/[slug].
 * - Chip danh mục = điều hướng sang trang danh mục (giữ bộ lọc dịp / ngân sách đang chọn).
 * - Lọc tại chỗ: dịp, ngân sách, tìm kiếm, sắp xếp (URL: ?dip=&gia=&q=).
 * `lockedCategory`: slug danh mục của trang hiện tại.
 */
export default function ShopBrowser({ lockedCategory }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();

  // URL là nguồn dữ liệu duy nhất cho bộ lọc chính (chia sẻ link lọc được)
  const category = lockedCategory || "all";
  const occasion = params.get("dip") || "all";
  const budget = params.get("gia") || "all";
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState(() => params.get("q") || "");

  const setParam = (key, value) => {
    const sp = new URLSearchParams(params.toString());
    if (!value || value === "all") sp.delete(key);
    else sp.set(key, value);
    const qs = sp.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  // Link cũ dạng /san-pham?danh-muc=… → chuyển sang trang danh mục tương ứng
  const legacyCat = !lockedCategory && params.get("danh-muc");
  useEffect(() => {
    if (!legacyCat || !CATEGORIES.some((c) => c.slug === legacyCat)) return;
    const sp = new URLSearchParams(params.toString());
    sp.delete("danh-muc");
    const qs = sp.toString();
    router.replace(`/danh-muc/${legacyCat}${qs ? `?${qs}` : ""}${window.location.hash}`);
  }, [legacyCat, params, router]);

  // Sang trang danh mục (giữ bộ lọc dịp / ngân sách) rồi trượt xuống lưới sản phẩm
  const goCategory = (slug) => {
    if (slug === category) return;
    const sp = new URLSearchParams();
    for (const k of ["dip", "gia"]) if (params.get(k)) sp.set(k, params.get(k));
    const qs = sp.toString();
    router.push(`${slug === "all" ? "/san-pham" : `/danh-muc/${slug}`}${qs ? `?${qs}` : ""}#shop-grid`);
  };
  const setOccasion = (v) => setParam("dip", v);
  const setBudget = (v) => setParam("gia", v);

  const list = useMemo(() => {
    const b = BUDGETS.find((x) => x.slug === budget);
    const q = query.trim().toLowerCase();
    let r = PRODUCTS.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (occasion === "all" || p.occasions.includes(occasion)) &&
        (!b || (p.price >= b.min && p.price < b.max)) &&
        (!q || p.name.toLowerCase().includes(q) || p.origin.toLowerCase().includes(q)),
    );
    if (sort === "price-asc") r = [...r].sort((a, b2) => a.price - b2.price);
    if (sort === "price-desc") r = [...r].sort((a, b2) => b2.price - a.price);
    if (sort === "name") r = [...r].sort((a, b2) => a.name.localeCompare(b2.name, "vi"));
    return r;
  }, [category, occasion, budget, query, sort]);

  const activeCount = [occasion !== "all", budget !== "all", !!query].filter(Boolean).length;

  const reset = () => {
    setQuery("");
    router.replace(pathname, { scroll: false });
  };

  const pick = (setter) => (v) => {
    setter(v);
    const el = document.getElementById("shop-grid");
    if (el && el.getBoundingClientRect().top < 0) lenis?.scrollTo(el, { offset: -160, duration: 1 });
  };

  return (
    <div id="shop-grid" data-scroll-flush className="container-frame pb-[var(--section-y)] [--shop-bar:73px]">
      {/* Thanh lọc — dính khi cuộn */}
      <div className="filter-glass sticky top-(--header-height) z-30 mx-[calc(50%-var(--page-w)/2)] px-[calc(var(--page-w)/2-50%)] py-4 transition-[top] duration-500 ease-soft">
        {/* Trang cửa hàng: chip danh mục (1 tầng, bấm → sang trang danh mục) + tìm kiếm / sắp xếp.
            Trang danh mục: chỉ tìm kiếm + sắp xếp, căn giữa thanh. */}
        <div
          className={cn(
            "flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8",
            lockedCategory ? "items-center justify-center" : "lg:justify-between",
          )}
        >
          {!lockedCategory && (
            <ChipOverflow
              items={[
                { key: "all", label: "Tất cả", active: true, onSelect: () => goCategory("all") },
                ...CATEGORIES.map((c) => ({ key: c.slug, label: c.name, active: false, onSelect: () => goCategory(c.slug) })),
              ]}
            />
          )}
          <div className={cn("flex shrink-0 items-center gap-3", lockedCategory && "w-full max-w-[560px]")}>
            <label className={cn("relative min-w-0 flex-1", !lockedCategory && "lg:flex-none")}>
              <Icon name="search" className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm sản phẩm, xuất xứ…"
                className={cn(
                  "h-10 w-full rounded-full border border-brown/15 bg-white pr-4 pl-10 text-[13px] transition-colors outline-none hover:border-brown/50 focus:border-terracotta",
                  !lockedCategory && "lg:w-60",
                )}
              />
            </label>
            <SortSelect value={sort} onChange={setSort} options={SORTS} className="w-[148px]" />
          </div>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-7 lg:mt-10 lg:grid-cols-[240px_1fr] lg:gap-10 xl:gap-14">
        {/* Cột lọc phụ */}
        <aside className="shop-aside no-scrollbar space-y-6 lg:space-y-9 lg:sticky lg:top-[calc(var(--header-height)+var(--shop-bar)+28px)] lg:max-h-[calc(100svh-var(--header-height)-var(--shop-bar)-28px)] lg:self-start lg:overflow-y-auto lg:pb-10">
          {/* Hàng tiêu đề: cùng chiều cao + cùng đường kẻ với hàng "N sản phẩm" bên phải → hai cột thẳng hàng;
              dính ở đầu cột khi cột lọc cuộn riêng */}
          <div className="sticky top-0 z-10 hidden h-11 items-center justify-between border-b border-line bg-ivory lg:flex">
            <span className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-brown-deep uppercase">
              <Icon name="filter" className="size-3.5" />
              Bộ lọc
            </span>
            {activeCount > 0 && (
              <span className="flex size-5 items-center justify-center rounded-full bg-terracotta text-[10.5px] font-bold text-white">
                {activeCount}
              </span>
            )}
          </div>
          <div>
            <p className="label">Theo dịp</p>
            <div className="no-scrollbar flex gap-2 overflow-x-auto max-lg:-mx-(--gutter) max-lg:px-(--gutter) lg:flex-col lg:gap-0">
              <FilterRow active={occasion === "all"} onClick={() => pick(setOccasion)("all")}>
                Mọi dịp
              </FilterRow>
              {OCCASIONS.map((o) => (
                <FilterRow key={o.slug} active={occasion === o.slug} onClick={() => pick(setOccasion)(o.slug)} date={o.date}>
                  {o.label}
                </FilterRow>
              ))}
            </div>
          </div>
          <div>
            <p className="label">Ngân sách</p>
            <div className="no-scrollbar flex gap-2 overflow-x-auto max-lg:-mx-(--gutter) max-lg:px-(--gutter) lg:flex-col lg:gap-0">
              <FilterRow active={budget === "all"} onClick={() => pick(setBudget)("all")}>
                Mọi mức giá
              </FilterRow>
              {BUDGETS.map((b) => (
                <FilterRow key={b.slug} active={budget === b.slug} onClick={() => pick(setBudget)(b.slug)}>
                  {b.label}
                </FilterRow>
              ))}
            </div>
          </div>
          <div className="hidden rounded-2xl border border-line bg-linen p-5 text-[13px] text-brown lg:block">
            <p className="font-display text-lg text-brown-deep">Cần mẫu riêng?</p>
            <p className="mt-1.5 text-muted">Giỏ quà, mâm lễ thiết kế theo yêu cầu — đặt trước tối thiểu 1 ngày.</p>
            <a href="tel:0945188819" className="mt-3 inline-flex items-center gap-2 font-semibold text-terracotta">
              <Icon name="phone" className="size-4" /> 0945 188 819
            </a>
          </div>
        </aside>

        <div>
          <div className="mb-6 flex h-11 items-center lg:mb-8 justify-between border-b border-line text-[13px] text-muted">
            <p>
              <span className="font-semibold text-brown-deep">{list.length}</span> sản phẩm
              {occasion !== "all" && (
                <>
                  {" "}
                  cho dịp <span className="text-terracotta">{OCCASIONS.find((o) => o.slug === occasion)?.label}</span>
                </>
              )}
            </p>
            {activeCount > 0 && (
              <button type="button" onClick={reset} className="flex items-center gap-1.5 text-brown hover:text-rust">
                <Icon name="close" className="size-3.5" /> Xóa bộ lọc ({activeCount})
              </button>
            )}
          </div>

          {list.length ? (
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-4 sm:gap-y-12 md:grid-cols-3 md:gap-x-6">
              {list.map((p, i) => (
                <ProductCard key={p.slug} product={p} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-line text-center">
              <p className="font-display text-2xl text-brown-deep">Chưa có sản phẩm phù hợp</p>
              <p className="mt-2 text-sm text-muted">Thử bỏ bớt bộ lọc, hoặc nhắn Zalo để Ngọc An thiết kế riêng.</p>
              <button
                type="button"
                onClick={reset}
                className="mt-6 text-sm font-semibold text-terracotta transition-colors hover:text-rust"
              >
                Xem tất cả sản phẩm
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FilterRow({ active, onClick, date, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "group/row relative flex shrink-0 items-center justify-between gap-3 rounded-full border px-4 py-2 text-left text-[13.5px] transition-all duration-300 ease-soft",
        // Máy tính: hàng danh sách; mục đang chọn nổi bật bằng chính nó — vạch nhấn trái trượt vào, chữ đậm + lùi vào, dấu tick
        "lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-2.5",
        "lg:before:absolute lg:before:top-1/2 lg:before:left-0 lg:before:h-[55%] lg:before:w-[3px] lg:before:-translate-y-1/2 lg:before:rounded-full lg:before:bg-terracotta lg:before:transition-all lg:before:duration-300 lg:before:ease-soft",
        active
          ? "border-brown bg-brown text-cream lg:bg-transparent lg:pl-3.5 lg:font-semibold lg:text-terracotta lg:before:scale-y-100 lg:before:opacity-100"
          : "border-brown/15 text-brown hover:text-terracotta lg:before:scale-y-0 lg:before:opacity-0 lg:hover:pl-1.5",
      )}
    >
      <span className="whitespace-nowrap">{children}</span>
      <span className="hidden items-center gap-2 lg:flex">
        {date && <span className={cn("text-[10.5px] font-bold", active ? "text-terracotta" : "text-sand")}>{date}</span>}
        <Icon
          name="check"
          strokeWidth={2.4}
          className={cn(
            "size-3.5 text-terracotta transition-all duration-300 ease-soft",
            active ? "scale-100 opacity-100" : "w-0 scale-50 opacity-0",
          )}
        />
      </span>
    </button>
  );
}
