import Image from "next/image";
import Slogan from "@/components/ui/Slogan";

/**
 * Bố cục trang tiện ích (giỏ hàng, đặt hàng): cột ảnh dính bên trái cao đúng 1 màn hình,
 * nội dung bên phải. Màn hình đầu tiên luôn lấp đầy viewport.
 */
export default function SplitPageShell({ image, eyebrow, title, quote, children }) {
  return (
    <section data-header="solid" className="min-h-hero relative bg-ivory pt-(--nav-height)">
      <div className="grid lg:grid-cols-12">
        <div className="relative h-[260px] overflow-hidden lg:sticky lg:top-(--header-height) lg:col-span-4 xl:col-span-3 lg:h-[calc(100svh-var(--header-height))] lg:max-h-[980px] lg:min-h-[600px]">
          <Image
            src={image}
            alt=""
            fill
            priority
            sizes="(min-width:1280px) 25vw, (min-width:1024px) 34vw, 100vw"
            className="animate-hero-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/90 via-brown-deep/45 to-brown-deep/5" />
          <div className="absolute inset-x-0 bottom-0 p-[var(--gutter)] text-cream lg:p-10">
            <p className="eyebrow text-sand">{eyebrow}</p>
            <h1 className="display-lg mt-4">{title}</h1>
            {quote && (
              <p className="mt-4 hidden font-display text-lg leading-snug text-cream/80 italic lg:block">
                <Slogan text={quote} quoted />
              </p>
            )}
          </div>
        </div>
        <div className="lg:col-span-8 xl:col-span-9">
          <div className="mx-auto w-full max-w-[1120px] px-[var(--gutter)] py-12 lg:px-12 lg:py-16">{children}</div>
        </div>
      </div>
    </section>
  );
}
