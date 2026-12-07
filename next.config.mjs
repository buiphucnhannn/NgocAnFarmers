/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  devIndicators: false, // ẩn huy hiệu "N" của Next.js ở góc màn hình khi chạy dev
  cacheComponents: true,
  // Next 16 chỉ cho phép quality 75 nếu không khai báo → thêm các mức dùng trong dự án (ảnh hero, lightbox cần nét hơn)
  images: {
    qualities: [75, 85, 90, 92],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
