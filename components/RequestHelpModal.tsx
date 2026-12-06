"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { submitToFormspree } from "@/lib/formspree";

export default function RequestHelpModal({
  volunteerId,
  volunteerName,
  open,
  onClose,
}: {
  volunteerId: string;
  volunteerName: string;
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setIsPending(true);
    setError(null);
    const name = formData.get("name");
    const err = await submitToFormspree(formData, `New Help Request - ${name} needs ${volunteerName}`);
    if (err) {
      setError(err);
      setIsPending(false);
      return;
    }
    router.push("/request/success");
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink/40 md:items-center md:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-title"
        className="rise-in max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-paper shadow-[0_24px_64px_-16px_rgba(31,27,22,0.4)] md:rounded-3xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-line bg-paper px-6 pt-6 pb-5 md:px-8">
          <div>
            <h2
              id="request-title"
              className="font-display text-[30px] leading-tight text-ink"
            >
              Ask {volunteerName}
            </h2>
            <p className="mt-1 text-base text-ink-2">
              We’ll get back to you within 24 hours.
            </p>
          </div>
          <button
            onClick={onClose}
            className="-mr-2 flex size-11 shrink-0 items-center justify-center rounded-lg text-ink-2 transition-colors hover:bg-raised hover:text-ink"
            aria-label="Close"
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 px-6 pt-6 pb-8 md:px-8">
          <input type="hidden" name="volunteer" value={`${volunteerName} (${volunteerId})`} />
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-stop-soft px-4 py-3 text-base text-stop"
            >
              {error}
            </p>
          )}

          <div>
            <label htmlFor="name" className="field-label">
              Your name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              autoComplete="name"
              className="field"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="field-label">
                Phone number
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                required
                autoComplete="tel"
                className="field"
                placeholder="(555) 000-0000"
              />
            </div>
            <div>
              <label htmlFor="email" className="field-label">
                Email <span className="optional">Optional</span>
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                className="field"
              />
            </div>
          </div>

          <div>
            <label htmlFor="address" className="field-label">
              Your address
            </label>
            <input
              id="address"
              type="text"
              name="address"
              required
              autoComplete="street-address"
              className="field"
              placeholder="123 Main St, City, State ZIP"
            />
          </div>

          <div>
            <label htmlFor="description" className="field-label">
              What do you need help with?
            </label>
            <textarea
              id="description"
              name="description"
              required
              rows={3}
              className="field"
              placeholder="For example, setting up WhatsApp on my phone"
            />
          </div>

          <div>
            <label htmlFor="preferred_date" className="field-label">
              Preferred day and time
            </label>
            <input
              id="preferred_date"
              type="text"
              name="preferred_date"
              required
              className="field"
              placeholder="For example, Saturday at 2 pm"
            />
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary sm:flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="btn btn-primary sm:flex-[2]"
            >
              {isPending ? "Sending…" : "Send request"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
