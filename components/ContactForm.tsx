"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { submitToFormspree } from "@/lib/formspree";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setError(null);
    const err = await submitToFormspree(formData, `BuddyBridge Contact - ${formData.get("name")}`);
    if (err) {
      setError(err);
      setStatus("idle");
      return;
    }
    form.reset();
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="rise-in mx-auto max-w-xl rounded-3xl bg-card p-10 text-center ring-1 ring-line">
        <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Check className="size-7" strokeWidth={2} />
        </span>
        <h2 className="mt-6 font-display text-[32px] leading-tight text-ink">Message sent</h2>
        <p className="mt-3 text-lg text-ink-2">Thank you for reaching out. We&apos;ll reply by email soon.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary mt-8">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rise-in mx-auto max-w-xl space-y-5 rounded-3xl bg-card p-6 ring-1 ring-line md:p-10"
    >
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      {error && (
        <p role="alert" className="rounded-xl bg-stop-soft px-4 py-3 text-base text-stop">
          {error}
        </p>
      )}

      <div>
        <label htmlFor="name" className="field-label">
          Your name
        </label>
        <input id="name" type="text" name="name" required autoComplete="name" className="field" />
      </div>

      <div>
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <input id="email" type="email" name="email" required autoComplete="email" className="field" />
      </div>

      <div>
        <label htmlFor="message" className="field-label">
          Message
        </label>
        <textarea id="message" name="message" required rows={5} className="field" />
      </div>

      <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full">
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
