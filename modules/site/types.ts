import { z } from "zod";

const text = z.string().trim().min(1);

export const siteSchema = z.object({
  navigation: z.object({ services: text, process: text, contact: text }),
  contact: z.object({ title: text, email: z.email(), back: text }),
});

export type SiteData = z.infer<typeof siteSchema>;
