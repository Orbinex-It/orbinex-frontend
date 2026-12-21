import { getPublicContent } from "@/lib/api/public-content";
import fallback from "./data/home.json";
import { homeSchema, type HomeData } from "./types";

export function getHome(): Promise<HomeData> {
  const url = process.env.HOME_API_URL?.trim();
  return getPublicContent(url, homeSchema, fallback);
}
