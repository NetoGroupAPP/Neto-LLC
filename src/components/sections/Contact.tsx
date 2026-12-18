"use client";
import { maxFormAge } from "@/lib/contactTiming";
import { ventures } from "@/data/ventures";
import { useEffect, useState, useRef } from "react";
import {
  ArrowUpRight,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
export function Contact({
  initialInterest = "",
}: {
  initialInterest?: string;
}) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState("");
  const [unavailable, setUnavailable] = useState(false);
  const started = useRef(0);
  const form = useRef<HTMLFormElement>(null);
  const busy = useRef(false);
  // Measure actual elapsed time, including for keyboard and autofill submissions.
  function startIfNeeded() {
    const now = Date.now();
    if (
      !started.current ||
      now < started.current ||
      now - started.current > maxFormAge
    ) {
      started.current = now;
      return true;
    }
    return false;
  }
  useEffect(() => {
    startIfNeeded();
    const controller = new AbortController();
    // Keep the homepage static and check runtime configuration only on approach.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        void fetch("/api/contact?availability", {
          cache: "no-store",
          signal: controller.signal,
        })
          .then(async (response) => {
            if (
              response.ok &&
              (await response.json()).configured === false &&
              !controller.signal.aborted
            )
              setUnavailable(true);
          })
          .catch(() => {
            // An inconclusive check must not block submission. POST is authoritative.
          });
      },
      { rootMargin: "480px" },
    );
    observer.observe(form.current!);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);
  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy.current) return;
    if (startIfNeeded()) {
      setStatus("error");
      setNotice(
        "Your session was refreshed. Please review your message and try again in a few seconds.",
      );
      return;
    }
    busy.current = true;
    setStatus("loading");
    try {
      const data = Object.fromEntries(new FormData(e.currentTarget));
      const { contactSchema } = await import("@/lib/validation");
      const parsed = contactSchema.safeParse({
        ...data,
        startedAt: started.current,
      });
      if (!parsed.success) {
        const next: Record<string, string> = {};
        parsed.error.issues.forEach((i) => {
          next[String(i.path[0])] = i.message;
        });
        setErrors(next);
        setStatus("error");
        setNotice("Please correct the highlighted fields.");
        form.current
          ?.querySelector<HTMLElement>(
            `[name="${String(parsed.error.issues[0].path[0])}"]`,
          )
          ?.focus();
        return;
      }
      setErrors({});
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) {
        setStatus("error");
        setNotice(
          !response.ok && typeof result?.error === "string"
            ? result.error
            : "Delivery could not be confirmed. Please try again.",
        );
        return;
      }
      setUnavailable(false);
      setStatus("success");
      setNotice(
        "Your message has been delivered to our email provider for sending.",
      );
      form.current?.reset();
      started.current = Date.now();
    } catch {
      setStatus("error");
      setNotice(
        "Delivery could not be confirmed. Please check your connection and try again.",
      );
    } finally {
      busy.current = false;
    }
  }
  const field = (
    name: string,
    label: string,
    required = true,
    type = "text",
  ) => (
    <div className="form-field">
      <label htmlFor={`contact-${name}`}>
        {label}
        {!required && <span> (optional)</span>}
      </label>
      <input
        id={`contact-${name}`}
        name={name}
        type={type}
        required={required}
        autoComplete={
          name === "name"
            ? "name"
            : name === "organization"
              ? "organization"
              : name === "phone"
                ? "tel"
                : "email"
        }
        maxLength={
          name === "email"
            ? 254
            : name === "phone"
              ? 30
              : name === "name"
                ? 100
                : 160
        }
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        placeholder={
          name === "name"
            ? "Your full name"
            : name === "email"
              ? "you@company.com"
              : name === "organization"
                ? "Company or organization"
                : "Include country code"
        }
      />
      {errors[name] && (
        <span id={`${name}-error`} className="field-error">
          {errors[name]}
        </span>
      )}
    </div>
  );
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-copy" data-reveal>
          <p className="eyebrow">CONTACT NETO LLC</p>
          <h2>
            {initialInterest === "partnership"
              ? "Discuss a partnership."
              : "Start a conversation."}
          </h2>
          <p id="contact-guidance" aria-live="polite">
            {unavailable && status !== "success"
              ? "The inquiry form is temporarily unavailable. Use the links below to contact a business directly."
              : initialInterest === "partnership"
                ? "Tell us about your organization, the market you serve and the role you would like Neto to play."
                : "Tell us what you want to build or improve. For a specific service, you can also contact the business directly."}
          </p>
          <nav
            className="contact-guide"
            aria-label="Contact a business directly"
          >
            {ventures.map((v) => (
              <a
                key={v.id}
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {v.name}
                <span>
                  {
                    {
                      technology: "Engineering",
                      digital: "Marketing",
                      platform: "App services",
                    }[v.id]
                  }
                </span>
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        </div>
        <noscript>
          <p className="form-note">
            The inquiry form requires JavaScript. You can contact each business
            through its website.
          </p>
        </noscript>
        <form
          aria-describedby="contact-guidance"
          ref={form}
          method="post"
          action="/api/contact"
          onSubmit={submit}
          noValidate
          className="contact-form"
        >
          <div className="form-row">
            {field("name", "Name")}
            {field("email", "Email", true, "email")}
          </div>
          <div className="form-row">
            {field("organization", "Organization")}
            {field("phone", "Phone", false, "tel")}
          </div>
          <div className="form-field">
            <label htmlFor="contact-interest">I&apos;m interested in</label>
            <select
              id="contact-interest"
              name="interest"
              defaultValue={initialInterest}
              required
              aria-invalid={!!errors.interest}
              aria-describedby={errors.interest ? "interest-error" : undefined}
            >
              <option value="" disabled>
                Select an interest
              </option>
              <option value="technology">Technology · Neto Tech</option>
              <option value="digital marketing">
                Digital marketing · Neto Digital
              </option>
              <option value="app">Mobile application · Neto Group App</option>
              <option value="partnership">
                Business partnership · Neto LLC
              </option>
              <option value="general">General inquiry · Neto LLC</option>
            </select>
            {errors.interest && (
              <span className="field-error" id="interest-error">
                {errors.interest}
              </span>
            )}
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Tell us about your idea</label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              minLength={20}
              maxLength={5000}
              placeholder="What would you like to make possible?"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && (
              <span className="field-error" id="message-error">
                {errors.message}
              </span>
            )}
          </div>
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="contact-website">Leave this empty</label>
            <input
              name="website"
              id="contact-website"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <p className="form-note">
            We use the details you share to respond to your inquiry. Please
            don&apos;t include passwords, financial details or sensitive
            documents. Read our <a href="/privacy">privacy notice</a>.
          </p>
          <button
            className="button button-primary submit-button"
            type="submit"
            disabled={status === "loading"}
          >
            {status === "loading" ? (
              <>
                Sending your message <LoaderCircle className="spin" size={17} />
              </>
            ) : (
              <>
                Start a Conversation <ArrowUpRight size={17} />
              </>
            )}
          </button>
          <div
            role="status"
            aria-live="polite"
            className={`form-status ${status}`}
            aria-atomic="true"
          >
            {(status === "success" || status === "error") && (
              <>
                {status === "success" ? (
                  <CheckCircle2 size={19} />
                ) : (
                  <AlertCircle size={19} />
                )}
                <p>{notice}</p>
              </>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
