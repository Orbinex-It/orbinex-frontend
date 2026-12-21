import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/seo.config";
import { getSeoPages } from "@/lib/seo/pages";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getSeoPages();
  return [...pages.values()]
    .filter(page => !page.noIndex)
    .map(({ path, lastModified }) => ({ url: absoluteUrl(path), lastModified }));
}
