import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Xuất ra HTML/CSS/JS tĩnh vào thư mục `out/` khi chạy `npm run build`
  output: "export",
  // Static export không có server để tối ưu ảnh, nên tắt Image Optimization
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
