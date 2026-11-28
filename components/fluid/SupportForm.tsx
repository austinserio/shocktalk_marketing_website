"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

/*
  Visual match of the Squarespace form on /support (underline inputs, small
  "(required)" captions). Submits to /api/support, which emails connect@ via
  Cloudflare Email Service (free to verified destination addresses).
*/
export function SupportForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError(null);

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fname: data.get("fname"),
          lname: data.get("lname"),
          email: data.get("email"),
          message: data.get("message"),
          company: data.get("company"),
        }),
      });
      const payload = (await res.json().catch(() => null)) as {
        error?: string;
      } | null;
      if (!res.ok) {
        setStatus("error");
        setError(payload?.error ?? "Something went wrong. Please try again.");
        trackEvent("support_form_submit", { status: "error" });
        return;
      }
      form.reset();
      setStatus("sent");
      trackEvent("support_form_submit", { status: "success" });
    } catch {
      setStatus("error");
      setError("Something went wrong. Please try again.");
      trackEvent("support_form_submit", { status: "error" });
    }
  }

  const caption = (label: string) => (
    <span className="mt-1 flex flex-wrap items-baseline gap-x-[0.5459em] pb-[2px] text-small">
      {label}
      <span className="leading-none">(required)</span>
    </span>
  );

  const title = (label: string) => (
    <span className="flex items-baseline gap-[0.546em] pb-1 leading-[1.8]">
      <span>{label}</span>
      <span className="text-small">(required)</span>
    </span>
  );

  if (status === "sent") {
    return (
      <p className="leading-[1.8]">
        Thanks — your message was sent. We&apos;ll get back to you soon.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="leading-[1.8]">
      {/* Honeypot for bots; visually collapsed so some bots still fill it. */}
      <label aria-hidden="true" className="pointer-events-none h-0 overflow-hidden opacity-0">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>
      <fieldset className="m-0 mb-5 flex flex-wrap gap-x-[10px] border-0 p-0">
        <legend className="mb-0 w-full p-0 pb-1 leading-[1.8]">Name</legend>
        <label className="grid min-w-0 flex-1">
          {caption("First Name")}
          <input name="fname" required className="form-input" autoComplete="given-name" />
        </label>
        <label className="grid min-w-0 flex-1">
          {caption("Last Name")}
          <input name="lname" required className="form-input" autoComplete="family-name" />
        </label>
      </fieldset>
      <label className="mb-5 grid">
        {title("Email")}
        <input
          name="email"
          type="email"
          required
          className="form-input"
          autoComplete="email"
        />
      </label>
      <label className="mb-5 grid">
        {title("Message")}
        <textarea name="message" required className="form-input h-[100px] resize-y" />
      </label>
      {error ? <p className="mb-5 text-small text-accent">{error}</p> : null}
      <div>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn--medium cursor-pointer border-0 disabled:cursor-wait"
        >
          {status === "sending" ? "Sending…" : "Submit"}
        </button>
      </div>
    </form>
  );
}
