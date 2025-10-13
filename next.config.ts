import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: "export",
    images: {
    unoptimized: true,  // ← これを追加
  },
  /* config options here */
};

export default nextConfig;
