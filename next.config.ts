import { discoverPages } from "./lib/seo/routes";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: { SEO_ROUTES: JSON.stringify(discoverPages("app")) },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5000",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "5000",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
    ],
  },
};

export default nextConfig;
