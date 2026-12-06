"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useTransition, useState } from "react";
import Link from "@/components/HoverLink";
import { Check, ImagePlus, ShieldCheck, Clock, HeartHandshake } from "lucide-react";
import { volunteerSignup } from "@/app/actions/volunteer-signup";
import SpamCheck from "@/components/SpamCheck";
import BridgeMark from "@/components/BridgeMark";

async function compressImage(file: File): Promise<File> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const MAX = 1200;
        let { width, height } = img;
        if (width > MAX || height > MAX) {
          if (width >= height) {
            height = Math.round((height / width) * MAX);
            width = MAX;
          } else {
            width = Math.round((width / height) * MAX);
            height = MAX;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d")!.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) =>
            resolve(
              blob
                ? new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), {
                    type: "image/jpeg",
                  })
                : file
            ),
          "image/jpeg",
          0.82
        );
      };
      img.src = e.target!.result as string;
    };
    reader.readAsDataURL(file);
  });
}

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
  const [isPending, startTransition] = useTransition();
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (success) return <SignupSuccess />;

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const photo = formData.get("photo") as File | null;
    if (photo && photo.size > 0) {
      const compressed = await compressImage(photo);
      formData.set("photo", compressed, compressed.name);
    }
    setError(null);
    startTransition(async () => {
      const result = await volunteerSignup(null, formData);
      if (result?.error) setError(result.error);
    });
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
          <span className="field-label">
            Profile photo <span className="optional">Optional</span>
          </span>
          <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-line-strong bg-white px-4 py-4 transition-colors hover:border-accent focus-within:border-accent">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-raised text-ink-2">
              <ImagePlus className="size-[22px]" strokeWidth={1.5} />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base text-ink">
                {photoName ?? "Choose a photo"}
              </span>
              <span className="block text-sm text-ink-3">
                A friendly face helps seniors feel at ease
              </span>
            </span>
            <input
              type="file"
              name="photo"
              accept="image/*"
              className="sr-only"
              onChange={(e) => setPhotoName(e.target.files?.[0]?.name ?? null)}
            />
          </label>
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

        <SpamCheck />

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
