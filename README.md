# Ngọc An Farmers Market — Website demo

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · JavaScript · Lenis smooth scroll.
Brief: `docs/demo.docx` · Chính sách: `docs/Chính sách bán hàng ….docx`

## Chạy dự án

```bash
npm install
cp .env.example .env.local
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Các trang

| URL | Nội dung |
|---|---|
| `/` | Trang chủ: hero mosaic 7 dịch vụ, danh mục, quà theo dịp, sản phẩm nổi bật, OCOP, mâm lễ, ngân sách, nhà làm, quy trình giao |
| `/san-pham` | Cửa hàng — lọc theo danh mục, dịp, ngân sách, tìm kiếm, sắp xếp (`?danh-muc=&dip=&gia=&q=`) |
| `/danh-muc/[slug]` | 7 danh mục, hero riêng từng nhóm |
| `/san-pham/[slug]` | Chi tiết sản phẩm, huy hiệu OCOP, mua ngay / đặt Zalo |
| `/gio-hang`, `/thanh-toan` | Giỏ hàng (localStorage) · đặt hàng: ngày giờ giao, thiệp & lời nhắn, thanh toán, cọc ≥ 2tr |
| `/gioi-thieu` · `/chinh-sach` | Thương hiệu · 10 mục chính sách bán hàng |

Liên hệ + bản đồ nằm trong footer. Tư vấn là popup (`ConsultModal`): phần tử bất kỳ có thuộc tính `data-consult`, hoặc link kết thúc bằng `#tu-van`, sẽ mở popup. Form tư vấn chưa nối backend (TODO).

## Cấu trúc

```
public/images/
  brand/        Logo đã tách nền (thường + bản sáng), icon 4 nhóm, mockup thương hiệu (jpg)
  categories/   Ảnh hero 7 danh mục
  products/     Ảnh sản phẩm (tên file = key `img` trong catalog)
  scenes/       Ảnh khung cảnh cho các section
src/
  app/          Routes
  components/
    layout/     Header (mega menu), MobileMenu, Footer (liên hệ + bản đồ), FloatingContact, ConsultModal, SplitPageShell
    sections/   home/* và các section dùng riêng (PolicyToc)
    product/    ProductCard, ShopBrowser (bộ lọc), ProductPurchase…
    cart/       CartDrawer, CartView, CheckoutForm, QtyStepper, FreeShipProgress
    providers/  SmoothScroll (Lenis), CartProvider
    ui/         Button, Icon, Reveal, SectionHeading, OcopBadge, Container
  constants/    site.js (liên hệ, slogan, phí ship), navigation.js
  data/         catalog.js (danh mục, dịp, sản phẩm), policy.js, content.js
  lib/          utils, seo, cartStore
```

## Quy ước giao diện

- Màu/font/khung trong `@theme` ở `src/app/globals.css` (màu lấy từ logo). Font: Fraunces (tiêu đề) + Be Vietnam Pro.
- Hero mỗi trang dùng `h-hero` = đúng 1 màn hình trừ header, kẹp 600–980px. Section dùng `section-y` (padding có trần).
- Nội dung nằm trong `container-frame` (tối đa 1440px) → thu nhỏ trình duyệt không vỡ bố cục; ảnh nền được phép tràn mép.
- `cacheComponents` đang bật: component dùng `useSearchParams/usePathname` phải bọc `<Suspense>`; không đọc `new Date()` khi render.

## Cần xác nhận với chủ shop trước khi go-live

- Giờ mở cửa, hotline chính thức (`src/constants/site.js`).
- Bảng giá thật (giá hiện là tham khảo) và **danh sách sản phẩm đạt OCOP thật** (`ocop: true` trong `src/data/catalog.js`).
- Ảnh sản phẩm thật — xem `docs/image-credits.md`.
- Biểu trưng OCOP chính thức (đang dùng huy hiệu vẽ bằng code trong `OcopBadge.js`).
