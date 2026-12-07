import { cn } from "@/lib/utils";

/**
 * Huy hiệu OCOP nhỏ ở góc ảnh sản phẩm (yêu cầu riêng của chủ shop).
 * CHỈ hiển thị cho sản phẩm có `ocop: true` — tức đã đạt chứng nhận thật.
 * Khi có file biểu trưng OCOP chính thức, thay phần SVG bằng <Image>.
 */
export default function OcopBadge({ stars = 3, size = "md", className }) {
  const dim = size === "lg" ? "size-16" : "size-12";
  return (
    <span
      className={cn(
        "inline-flex flex-col items-center justify-center rounded-full border-2 border-white bg-[#c8102e] text-white shadow-md",
        dim,
        className,
      )}
      title={`Sản phẩm đạt chuẩn OCOP ${stars} sao`}
    >
      <span className={cn("leading-none font-extrabold tracking-tight", size === "lg" ? "text-[13px]" : "text-[10px]")}>
        OCOP
      </span>
      <span className="mt-0.5 flex gap-px text-[#ffd34d]" aria-hidden="true">
        {Array.from({ length: stars }).map((_, i) => (
          <svg key={i} viewBox="0 0 10 10" className={size === "lg" ? "size-2" : "size-1.5"}>
            <path fill="currentColor" d="m5 .5 1.3 2.8 3 .4-2.2 2.1.6 3L5 7.4 2.3 8.8l.6-3L.7 3.7l3-.4L5 .5Z" />
          </svg>
        ))}
      </span>
    </span>
  );
}
