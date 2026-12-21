import type { ZodType } from "zod";
import type { ApiResponse } from "@/types/api.types";

export async function getPublicContent<T>(
  url: string | undefined,
  schema: ZodType<T>,
  fallback: unknown,
): Promise<T> {
  if (url) {
    try {
      const response = await fetch(url, {
        next: { revalidate: 300 },
        signal: AbortSignal.timeout(5000),
      });
      if (response.ok) {
        const result: ApiResponse<unknown> = await response.json();
        if (result.success === true) return schema.parse(result.data);
      }
    } catch {
      // Keep the site available during API outages.
    }
    console.warn("Public content API unavailable or invalid. Using local content.");
  }
  return schema.parse(fallback);
}
