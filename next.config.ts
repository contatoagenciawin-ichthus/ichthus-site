import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: "/branding/bruna-camargo", destination: "/branding/bruna-camargo.html" }];
  },
  async headers() {
    return [{
      source: "/branding/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
    }];
  },
};

export default nextConfig;
