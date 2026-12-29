import { z } from "zod";
import { contact } from "@/modules/contact/data/contact";
import { createHash } from "node:crypto";

export const runtime = "nodejs";
const options: readonly string[] = contact.form.options;
const schema = z
  .object({
    name: z
      .string()
      .trim()
      .min(1)
      .max(70)
      .regex(/^[^\r\n]+$/),
    email: z.string().trim().max(150).email(),
    services: z
      .array(z.string().refine((s) => options.includes(s)))
      .max(options.length),
    message: z.string().trim().min(1).max(1200),
    website: z.literal("").optional(),
  })
  .strict();

const attempts = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < 600000);
  if (recent.length >= 4) return true;
  if (attempts.size >= 2000) attempts.delete(attempts.keys().next().value!);
  attempts.set(key, [...recent, now]);
  return false;
}
function fail(status: number) {
  return Response.json({ ok: false }, { status });
}
export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return fail(415);
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail(403);
  if (Number(request.headers.get("content-length")) > 16384) return fail(413);
  const raw = await request.text();
  if (raw.length > 16384) return fail(413);
  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return fail(400);
  }
  const result = schema.safeParse(input);
  if (!result.success) return fail(400);
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return fail(503);
  const { name, email, services, message } = result.data;
  if (limited(email.toLowerCase())) return fail(429);
  const payload = JSON.stringify({
    from:
      process.env.CONTACT_FROM?.trim() || "Orbinex IT <onboarding@resend.dev>",
    to: [contact.email],
    reply_to: email,
    subject: contact.form.subject,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Services: ${services.join(", ") || "Not specified"}`,
      "",
      "Project details:",
      message,
    ].join("\n"),
  });
  const id = createHash("sha256")
    .update(payload + Math.floor(Date.now() / 600000))
    .digest("hex");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
        "Idempotency-Key": id,
      },
      body: payload,
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok || !(await response.json()).id) return fail(502);
    return Response.json({ ok: true });
  } catch {
    return fail(502);
  }
}
