import ProductCard from "./ProductCard";

/** Bản tĩnh hiển thị trong lúc bộ lọc (client) đang tải. */
export default function ProductGridFallback({ products }) {
  return (
    <div className="container-frame pb-[var(--section-y)]">
      <div className="h-[73px] border-b border-line" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[240px_1fr] xl:gap-14">
        <div />
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6">
          {products.slice(0, 9).map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
