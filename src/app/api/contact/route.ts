import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";
import { createHash, randomUUID } from "node:crypto";
import { maxFormAge } from "@/lib/contactTiming";
import { contactSchema } from "@/lib/validation";
export const runtime = "nodejs";
const localLimits = new Map<string, { count: number; reset: number }>();
const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? new Redis({
        url: process.env.UPSTASH_REDIS_REST_URL,
        token: process.env.UPSTASH_REDIS_REST_TOKEN,
      })
    : null;
const limiter = redis
  ? new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      prefix: "neto:contact",
      analytics: false,
    })
  : null;
function reply(error: string, status: number, reason?: string) {
  // Retain a useful operational signal without recording payloads or provider errors.
  if (status >= 500) console.error("contact_unavailable", { status, reason });
  return NextResponse.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
function hasDeliveryConfig() {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() &&
    process.env.CONTACT_FROM_EMAIL?.trim() &&
    process.env.CONTACT_TO_EMAIL?.trim(),
  );
}
function hasProductionLimit() {
  return Boolean(limiter && process.env.RATE_LIMIT_SALT?.trim());
}

// Public configuration signal only. No messages, quota consumption or provider calls.
export function GET() {
  return NextResponse.json(
    { configured: hasProductionLimit() && hasDeliveryConfig() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const allowed = process.env.SITE_URL || "https://netollc.com";
  const dev = process.env.NODE_ENV === "development";
  if (
    !origin ||
    !(
      origin === allowed ||
      (dev && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin))
    )
  )
    return reply(
      "This request could not be verified. Please reload the website.",
      403,
    );
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return reply("Please send a valid form.", 415);
  if (Number(request.headers.get("content-length") || 0) > 20000)
    return reply("Your message is too long.", 413);
  // Production requires durable rate limits across workers. Only trust forwarded IPs behind a host that overwrites them.
  if (!dev && !hasProductionLimit())
    return reply(
      "Contact is temporarily unavailable. Please explore our venture websites to reach the relevant team.",
      503,
      "rate_configuration",
    );
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const key = createHash("sha256")
    .update(ip + (process.env.RATE_LIMIT_SALT || "local-development"))
    .digest("hex");
  try {
    if (limiter) {
      const result = await limiter.limit(key);
      // Upstash can return success on timeout. No quota decision means no send.
      if (result.reason === "timeout")
        return reply(
          "Contact is temporarily unavailable. Please try again later.",
          503,
          "rate_timeout",
        );
      if (!result.success)
        return reply("Too many messages. Please try again in 10 minutes.", 429);
    } else {
      const now = Date.now();
      for (const [k, v] of localLimits)
        if (v.reset < now) localLimits.delete(k);
      const entry = localLimits.get(key) || { count: 0, reset: now + 600000 };
      entry.count++;
      localLimits.set(key, entry);
      if (entry.count > 5)
        return reply("Too many messages. Please try again in 10 minutes.", 429);
    }
  } catch {
    return reply(
      "Contact is temporarily unavailable. Please try again later.",
      503,
      "rate_provider",
    );
  }
  let body: unknown;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply("Please send a valid form.", 400);
    const chunks: Uint8Array[] = [];
    let size = 0;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 20000) {
        await reader.cancel();
        return reply("Your message is too long.", 413);
      }
      chunks.push(value);
    }
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    return reply("Please send a valid form.", 400);
  }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return reply(parsed.error.issues[0].message, 400);
  const data = parsed.data;
  const age = Date.now() - data.startedAt;
  if (data.website || age < 0 || age > maxFormAge)
    return reply("Please reload the page and complete the form again.", 400);
  if (age < 2500)
    return reply(
      "Please review your message and try again in a few seconds.",
      400,
    );
  if (!hasDeliveryConfig())
    return reply(
      "Contact delivery is not available yet. Please reach the relevant team through our venture websites.",
      503,
      "delivery_configuration",
    );
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      signal: AbortSignal.timeout(10000),
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "Idempotency-Key": randomUUID(),
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: `Neto website inquiry: ${data.interest}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nOrganization: ${data.organization}\nPhone: ${data.phone || "Not provided"}\nInterest: ${data.interest}\n\n${data.message}`,
      }),
    });
    if (!response.ok)
      return reply(
        "Your message could not be delivered. Please try again later.",
        502,
        "provider_rejected",
      );
    const result = await response.json();
    if (typeof result?.id !== "string" || !result.id.trim())
      return reply(
        "Delivery could not be confirmed. Please try again later.",
        502,
        "missing_confirmation",
      );
    return NextResponse.json(
      { success: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return reply(
      "Delivery is taking longer than expected. Please try again later.",
      502,
      "provider_unavailable",
    );
  }
}
