import { SITE } from "@/constants/site";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";

export default function sitemap() {
  const pages = ["", "/san-pham", "/gioi-thieu", "/chinh-sach"];
  return [
    ...pages.map((p) => ({ url: `${SITE.url}${p}` })),
    ...CATEGORIES.map((c) => ({ url: `${SITE.url}/danh-muc/${c.slug}` })),
    ...PRODUCTS.map((p) => ({ url: `${SITE.url}/san-pham/${p.slug}` })),
  ];
}
