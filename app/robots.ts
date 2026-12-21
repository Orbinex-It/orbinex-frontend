import { routes } from "@/lib/seo/pages";
import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/seo.config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: routes.excluded,
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
