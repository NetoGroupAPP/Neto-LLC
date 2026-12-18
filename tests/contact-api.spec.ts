import { test, expect } from "@playwright/test";
import { NextRequest } from "next/server";
import { POST } from "../src/app/api/contact/route";
const valid = {
  name: "Test Person",
  email: "test@example.com",
  organization: "Test Organization",
  phone: "",
  interest: "technology",
  message: "Synthetic test inquiry. Do not send to a real provider.",
  website: "",
  startedAt: Date.now() - 5000,
};
function request(data: unknown, ip: string) {
  return new NextRequest("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      origin: "http://localhost:3000",
      "content-type": "application/json",
      "x-forwarded-for": ip,
    },
    body: JSON.stringify(data),
  });
}
test.describe("contact handler with local development limiter and mocked email transport", () => {
  const saved = { ...process.env };
  test.beforeEach(() => {
    Object.assign(process.env, {
      NODE_ENV: "development",
      SITE_URL: "http://localhost:3000",
    });
    delete process.env.RESEND_API_KEY;
    delete process.env.CONTACT_FROM_EMAIL;
    delete process.env.CONTACT_TO_EMAIL;
  });
  test.afterEach(() => {
    for (const key of [
      "NODE_ENV",
      "SITE_URL",
      "RESEND_API_KEY",
      "CONTACT_FROM_EMAIL",
      "CONTACT_TO_EMAIL",
    ]) {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    }
  });
  test("server validates inputs and rejects bot traps and implausible timing", async () => {
    expect(
      (
        await POST(
          request({ ...valid, email: "not-an-email" }, "invalid-email"),
        )
      ).status,
    ).toBe(400);
    expect(
      (await POST(request({ ...valid, website: "spam.example" }, "honeypot")))
        .status,
    ).toBe(400);
    expect(
      (await POST(request({ ...valid, startedAt: Date.now() }, "too-fast")))
        .status,
    ).toBe(400);
    expect(
      (
        await POST(
          request({ ...valid, startedAt: Date.now() + 50000 }, "future"),
        )
      ).status,
    ).toBe(400);
  });
  test("expired timestamps and oversized streams are rejected", async () => {
    const expired = await POST(
      request({ ...valid, startedAt: Date.now() - 86400001 }, "expired"),
    );
    expect(expired.status).toBe(400);
    const oversized = request(
      { ...valid, message: "x".repeat(20001) },
      "stream",
    );
    oversized.headers.delete("content-length");
    expect((await POST(oversized)).status).toBe(413);
    const badType = request(valid, "content");
    badType.headers.set("content-type", "application/jsonp");
    expect((await POST(badType)).status).toBe(415);
  });
  test("missing delivery credentials returns unavailable, never success", async () => {
    const response = await POST(request(valid, "missing-credentials"));
    expect(response.status).toBe(503);
    expect(await response.json()).not.toHaveProperty("success");
  });
  test("rate limiting rejects a sixth request", async () => {
    for (let i = 0; i < 5; i++)
      expect((await POST(request(valid, "rate-test"))).status).toBe(503);
    expect((await POST(request(valid, "rate-test"))).status).toBe(429);
  });
  test("only confirmed provider acceptance returns success; provider failures remain errors", async () => {
    Object.assign(process.env, {
      RESEND_API_KEY: "test-only-key",
      CONTACT_FROM_EMAIL: "test@example.com",
      CONTACT_TO_EMAIL: "recipient@example.com",
    });
    const original = globalThis.fetch;
    try {
      globalThis.fetch = async (_input, init) => {
        expect(String(_input)).toBe("https://api.resend.com/emails");
        const payload = JSON.parse(String(init?.body));
        expect(payload.reply_to).toBe(valid.email);
        expect(payload.text).toContain(valid.message);
        expect(payload).not.toHaveProperty("html");
        return new Response(JSON.stringify({ id: "mock-email-id" }), {
          status: 200,
        });
      };
      const delivered = await POST(request(valid, "provider-success"));
      expect(delivered.status).toBe(200);
      expect(await delivered.json()).toEqual({ success: true });
      globalThis.fetch = async () => new Response("{}", { status: 401 });
      expect((await POST(request(valid, "provider-failure"))).status).toBe(502);
      globalThis.fetch = async () => new Response("{}", { status: 200 });
      expect((await POST(request(valid, "provider-missing-id"))).status).toBe(
        502,
      );
      globalThis.fetch = async () => {
        throw new Error("synthetic timeout");
      };
      expect((await POST(request(valid, "provider-timeout"))).status).toBe(502);
    } finally {
      globalThis.fetch = original;
    }
  });
});
