import { cn } from "@/lib/utils";

/**
 * Tiêu đề section. `title` có thể chứa <em> để nhấn 1 từ bằng chữ nghiêng màu cam đất.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className,
  children,
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow mb-5", align === "center" && "justify-center", light && "text-sand")}>
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "display-lg text-balance [&_em]:font-normal [&_em]:italic",
          light ? "text-cream [&_em]:text-sand" : "text-brown-deep [&_em]:text-terracotta",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-5 text-[15px] leading-relaxed md:text-base", light ? "text-cream/75" : "text-muted")}>
          {description}
        </p>
      )}
      {children}
    </div>
  );
}
