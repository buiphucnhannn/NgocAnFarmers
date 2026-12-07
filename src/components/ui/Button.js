import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "bg-brown text-cream hover:bg-brown-deep",
  accent: "bg-rust text-white hover:bg-terracotta",
  light: "bg-ivory text-brown hover:bg-white",
  outline: "border border-brown/30 text-brown hover:border-brown hover:bg-brown hover:text-cream",
  "outline-light": "border border-white/50 text-white hover:bg-white hover:text-brown",
  ghost: "text-brown hover:bg-brown/5",
};

const SIZES = {
  sm: "h-10 px-5 text-[13px]",
  md: "h-12 px-5 text-sm sm:px-7", // điện thoại: đệm ngang gọn hơn để 2 nút vừa một hàng
  lg: "h-14 px-7 text-[15px] sm:px-9",
};

/**
 * Có `href` -> <Link> (hoặc <a> với link ngoài/tel:), không có -> <button>.
 */
export default function Button({ href, variant = "primary", size = "md", className, children, external, ...props }) {
  const classes = cn(
    "group/btn inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl font-semibold tracking-wide whitespace-nowrap transition-all duration-300 ease-soft disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  if (href) {
    const isRaw = external || /^(https?:|tel:|mailto:)/.test(href);
    if (isRaw) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
