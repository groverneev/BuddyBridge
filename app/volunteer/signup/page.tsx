"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "@/components/HoverLink";
import { Check, ShieldCheck, Clock, HeartHandshake } from "lucide-react";
import { submitToFormspree } from "@/lib/formspree";
import BridgeMark from "@/components/BridgeMark";

const expectations = [
  {
    icon: HeartHandshake,
    title: "Help a neighbor",
    text: "Trash bins, tech questions, garden chores, and good conversation.",
  },
  {
    icon: ShieldCheck,
    title: "Outdoors only",
    text: "Every visit happens outside the home, for everyone’s safety.",
  },
  {
    icon: Clock,
    title: "Earn service hours",
    text: "60 Link-Points equal one verified service hour.",
  },
];

function SignupSuccess() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center md:py-32">
      <div className="rise-in">
        <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-accent-soft text-accent">
          <Check className="size-8" strokeWidth={2} />
        </span>
        <h1 className="mt-8 font-display text-[44px] leading-tight tracking-[-0.02em] text-ink">
          Welcome to BuddyBridge
        </h1>
        <p className="mt-4 text-xl leading-relaxed text-ink-2">
          Thank you for signing up. We&apos;ll email you soon to say hello and
          set up your helper profile.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/helpers" className="btn btn-primary">
            Meet the other helpers
          </Link>
          <Link href="/conduct" className="btn btn-secondary">
            Read the code of conduct
          </Link>
        </div>
      </div>
    </div>
  );
}

function SignupForm() {
  const searchParams = useSearchParams();
  const success = searchParams.get("success");
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (success) return <SignupSuccess />;

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setIsPending(true);
    setError(null);
    const err = await submitToFormspree(formData, `New Volunteer Signup - ${formData.get("name")}`);
    setIsPending(false);
    if (err) setError(err);
    else router.push("/volunteer/signup?success=true");
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <div className="rise-in">
        <p className="mb-4 flex items-center gap-2 text-base text-ink-3">
          <BridgeMark className="size-5 text-accent" />
          For students
        </p>
        <h1 className="font-display text-[44px] leading-[1.05] tracking-[-0.02em] text-ink md:text-[64px]">
          Become a volunteer
        </h1>
        <p className="mt-6 max-w-lg text-xl leading-relaxed text-ink-2">
          Join BuddyBridge and help seniors in your community with everyday
          tasks. We&apos;ll be in touch to set up your helper profile.
        </p>

        <ul className="mt-12 space-y-8">
          {expectations.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Icon className="size-[22px]" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-lg font-medium text-ink">{title}</p>
                <p className="mt-1 text-base text-ink-2">{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-base text-ink-2">
          Please read our{" "}
          <Link href="/conduct" className="text-link">
            code of conduct
          </Link>{" "}
          before your first visit.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rise-in h-fit space-y-5 rounded-3xl bg-card p-6 ring-1 ring-line [animation-delay:80ms] md:p-10"
      >
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

        {error && (
          <p role="alert" className="rounded-xl bg-stop-soft px-4 py-3 text-base text-stop">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="name" className="field-label">
            Full name
          </label>
          <input id="name" type="text" name="name" required autoComplete="name" className="field" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="email" className="field-label">
              Email
            </label>
            <input id="email" type="email" name="email" required autoComplete="email" className="field" />
          </div>
          <div>
            <label htmlFor="phone" className="field-label">
              Phone <span className="optional">Optional</span>
            </label>
            <input id="phone" type="tel" name="phone" autoComplete="tel" className="field" />
          </div>
        </div>

        <div>
          <label htmlFor="bio" className="field-label">
            About you
          </label>
          <textarea
            id="bio"
            name="bio"
            required
            rows={4}
            className="field"
            placeholder="What you enjoy, and why you want to volunteer"
          />
        </div>

        <button type="submit" disabled={isPending} className="btn btn-primary w-full">
          {isPending ? "Signing up…" : "Sign up as a volunteer"}
        </button>
      </form>
    </div>
  );
}

export default function VolunteerSignupPage() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <SignupForm />
    </Suspense>
  );
}
