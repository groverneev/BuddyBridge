import type { Metadata } from "next";
import Link from "@/components/HoverLink";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Request received — BuddyBridge",
  robots: { index: false, follow: true },
};

export default function RequestSuccessPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center md:py-32">
      <div className="rise-in">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Check className="size-8" strokeWidth={2} />
        </span>
        <h1 className="mt-8 font-display text-[44px] leading-tight tracking-[-0.02em] text-ink">
          Request received
        </h1>
        <p className="mt-4 text-xl leading-relaxed text-ink-2">
          Thank you for reaching out. We&apos;ll call or email you within 24
          hours to confirm everything.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Back to home
          </Link>
          <Link href="/helpers" className="btn btn-secondary">
            See other helpers
          </Link>
        </div>
      </div>
    </div>
  );
}
