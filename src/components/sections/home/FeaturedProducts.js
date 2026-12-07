"use client";

import { useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/catalog";
import ProductCard from "@/components/product/ProductCard";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const TABS = [
  { key: "hot", label: "Bán chạy", filter: (p) => p.badge === "Bán chạy" || p.slug === "hop-qua-hoa-trai-cay" },
  { key: "hoa-tuoi", label: "Hoa tươi", filter: (p) => p.category === "hoa-tuoi" },
  { key: "trai-cay", label: "Trái cây", filter: (p) => p.category === "trai-cay" },
  { key: "nutrition", label: "OCOP & Dinh dưỡng", filter: (p) => p.category === "nutrition" },
];

export default function FeaturedProducts() {
  const [tab, setTab] = useState("hot");
  const active = TABS.find((t) => t.key === tab);
  const list = PRODUCTS.filter(active.filter).slice(0, 4);

  return (
    <section className="section-y bg-linen">
      <div className="container-frame">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <SectionHeading eyebrow="Được chọn nhiều nhất" title={<>Tươi mới <em>mỗi ngày</em></>} />
          <div className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:px-0" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.key}
                role="tab"
                type="button"
                aria-selected={tab === t.key}
                onClick={() => setTab(t.key)}
                className={cn(
                  "h-10 shrink-0 rounded-full border px-5 text-[13px] font-medium transition-all duration-300",
                  tab === t.key ? "border-brown bg-brown text-cream" : "border-brown/20 text-brown hover:border-brown",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div key={tab} className="mt-12 grid animate-fade-up grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Link href={tab === "hot" ? "/san-pham" : `/danh-muc/${tab}`} className="group flex items-center gap-2 border-b border-brown/30 pb-1 text-sm font-semibold text-brown hover:border-terracotta hover:text-terracotta">
            Xem thêm {active.label.toLowerCase()} <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
