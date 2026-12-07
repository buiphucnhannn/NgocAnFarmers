import { SITE } from "@/constants/site";

/**
 * Tạo metadata cho từng trang:
 *   export const metadata = buildMetadata({ title: "Giới thiệu", path: "/gioi-thieu" });
 */
export function buildMetadata({ title, description = SITE.description, path = "/" } = {}) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: title ?? SITE.name, description, url: path },
  };
}
