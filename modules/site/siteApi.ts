import { getPublicContent } from "@/lib/api/public-content";
import fallback from "./data/site.json";
import { siteSchema, type SiteData } from "./types";

export function getSite(): Promise<SiteData> {
  const url = process.env.SITE_API_URL?.trim() || process.env.HOME_API_URL?.trim();
  return getPublicContent(url, siteSchema, fallback);
}
