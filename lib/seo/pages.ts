import { z } from "zod";
import { buildMetadata } from "./metadata";
import type { discoverPages } from "./routes";

export const routes: ReturnType<typeof discoverPages> = JSON.parse(process.env.SEO_ROUTES!);

const pageSchema = z.object({
  path: z.string().regex(/^\/(?:[\p{L}\p{N}_~-]+(?:\/[\p{L}\p{N}_~-]+)*)?$/u),
  title: z.string().trim().min(1).optional(),
  description: z.string().trim().min(1).optional(),
  image: z.string().optional(),
  noIndex: z.boolean().optional(),
  lastModified: z.iso.datetime({ offset: true }).optional(),
});

function matchesRoute(pattern: string, path: string) {
  const segments = path.split("/").slice(1);
  const parts = pattern.split("/").slice(1);
  for (const [index, part] of parts.entries()) {
    if (part.startsWith("[[...")) return true;
    if (!segments[index]) return false;
    if (part.startsWith("[...")) return true;
    if (!part.startsWith("[") && part !== segments[index]) return false;
  }
  return parts.length === segments.length;
}

export async function getSeoPages() {
  const pages = new Map<string, z.infer<typeof pageSchema>>();
  for (const path of routes.pages) pages.set(path, { path });

  const endpoint = process.env.SEO_FEED_URL?.trim();
  if (!endpoint) return pages;
  try {
    const response = await fetch(endpoint, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error();
    const entries = z.array(z.unknown()).parse(await response.json());
    for (const entry of entries) {
      const result = pageSchema.safeParse(entry);
      if (!result.success) continue;
      const { path } = result.data;
      if (routes.excluded.includes(path)) continue;
      if (pages.has(path) || routes.dynamic.some(route => matchesRoute(route, path))) {
        pages.set(path, result.data);
      }
    }
  } catch {
    console.warn("SEO feed unavailable. Using local page defaults.");
  }
  return pages;
}

export async function pageMetadata(path: string) {
  const page = (await getSeoPages()).get(path);
  return buildMetadata({ ...page, path });
}
