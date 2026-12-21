import { z } from "zod";

const text = z.string().trim().min(1);
const item = z.object({ title: text, description: text });
const section = z.object({ label: text, title: text });

export const homeSchema = z.object({
  hero: section.extend({
    highlight: text, description: text, primary: text, secondary: text,
  }),
  services: section.extend({
    items: z.array(item.extend({ icon: z.enum(["web", "mobile", "systems"]) })).min(1),
  }),
  process: section.extend({ steps: z.array(item).min(1) }),
});

export type HomeData = z.infer<typeof homeSchema>;
