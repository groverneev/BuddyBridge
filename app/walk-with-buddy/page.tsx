import type { Metadata } from "next";
import Link from "@/components/HoverLink";
import { Check, Footprints } from "lucide-react";
import BridgeMark from "@/components/BridgeMark";

export const metadata: Metadata = {
  title: "Walk with Buddy — BuddyBridge",
  description:
    "A free BuddyBridge program that pairs seniors with a teen volunteer for regular neighborhood walks and good conversation.",
  alternates: { canonical: "/walk-with-buddy" },
};

const steps = [
  {
    title: "Tell us when you walk",
    description:
      "Maybe it’s 5 pm every evening, or Saturday mornings. Share your usual time and route, or let us know you’d like to start.",
  },
  {
    title: "Meet your walking buddy",
    description:
      "We pair you with a nearby volunteer who can join you on a regular schedule, so you see a familiar face each time.",
  },
  {
    title: "Walk and talk",
    description:
      "Walk at your own pace, around your own neighborhood. Talk about anything, or just enjoy the company.",
  },
];

const promises = [
  "Always at your pace, on your usual route",
  "Outdoors in your neighborhood. Volunteers never enter your home",
  "The same buddy each time whenever possible",
  "Completely free, like everything at BuddyBridge",
];

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const walked = new Set(["Mon", "Tue", "Thu", "Fri"]);

export default function WalkWithBuddyPage() {
  return (
    <>
      <header className="border-b border-line">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-16 pb-16 md:px-8 md:pt-24 md:pb-20 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div className="rise-in">
            <p className="mb-4 flex items-center gap-2 text-base text-ink-3">
              <BridgeMark className="size-5 text-accent" />A BuddyBridge program
            </p>
            <h1 className="font-display text-[44px] leading-[1.05] tracking-[-0.02em] text-ink md:text-[64px]">
              Walk with Buddy
            </h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink-2">
              A daily walk is better with company. We pair seniors with a teen
              volunteer for regular walks around the neighborhood.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/helpers" className="btn btn-primary">
                Find a walking buddy
              </Link>
              <Link href="/volunteer/signup" className="btn btn-secondary">
                Walk as a volunteer
              </Link>
            </div>
          </div>

          <div className="rise-in rounded-3xl bg-card p-6 ring-1 ring-line [animation-delay:80ms] md:p-8">
            <div className="flex items-center justify-between">
              <p className="text-base text-ink-3">Evening walk</p>
              <Footprints className="size-5 text-ink-3" strokeWidth={1.5} />
            </div>
            <p className="mt-2 font-display text-[56px] leading-none tabular-nums text-ink">
              5:00 pm
            </p>
            <p className="mt-3 text-lg text-ink-2">
              Around the block, at your pace
            </p>
            <ul className="mt-8 grid grid-cols-7 gap-2" aria-label="An example week">
              {week.map((day) => {
                const done = walked.has(day);
                return (
                  <li key={day} className="flex flex-col items-center gap-2">
                    <span
                      className={`flex size-9 items-center justify-center rounded-full ${
                        done
                          ? "bg-accent text-white"
                          : "border border-dashed border-line-strong"
                      }`}
                    >
                      {done && <Check className="size-4" strokeWidth={2} />}
                    </span>
                    <span className="text-sm text-ink-3">{day}</span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-6 border-t border-line pt-5 text-base text-ink-2">
              Same buddy each time, whenever possible
            </p>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="text-lg font-medium text-ink">Why we started it</h2>
        <div className="max-w-2xl space-y-5 text-xl leading-[1.7] text-ink-2">
          <p>
            When we started BuddyBridge, we thought seniors mostly needed help
            with chores. Over time, we learned that one of the biggest
            challenges isn&apos;t a heavy trash can. It&apos;s loneliness.
          </p>
          <p>
            A neighbor of mine goes for a walk at 5 pm every day. Most days, I
            join. Some evenings we talk the whole way. Other evenings we just
            walk. Either way, that half hour has become one of the best parts of
            my day, and I think it is for my neighbor too.
          </p>
          <p className="pt-2 font-display text-[28px] leading-snug text-ink">
            Walk with Buddy turns that simple habit into something any senior in
            our community can have.
          </p>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-8 md:py-24">
          <h2 className="font-display text-[36px] leading-[1.1] tracking-[-0.02em] md:text-[44px]">
            How it works
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => (
              <li key={step.title}>
                <span className="flex size-12 items-center justify-center rounded-full border border-line-strong bg-paper font-display text-2xl tabular-nums text-accent">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-xl font-medium text-ink">{step.title}</h3>
                <p className="mt-2 text-lg text-ink-2">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:px-8 md:py-24 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <h2 className="text-lg font-medium text-ink">What you can count on</h2>
        <div className="max-w-2xl">
          <ul className="divide-y divide-line border-y border-line">
            {promises.map((item) => (
              <li key={item} className="flex gap-4 py-5 text-xl text-ink">
                <Check
                  className="mt-1 size-5 shrink-0 text-accent"
                  strokeWidth={2}
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg text-ink-2">
            Every volunteer follows our{" "}
            <Link href="/conduct" className="text-link">
              code of conduct
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 md:grid-cols-2 md:px-8 md:pb-28">
        <div className="flex flex-col rounded-3xl bg-accent-dark p-8 text-white md:p-10">
          <h3 className="font-display text-[32px] leading-tight">
            Would you like a walking buddy?
          </h3>
          <p className="mt-3 flex-1 text-lg text-white/80">
            Choose a volunteer and tell us when you usually walk. We&apos;ll
            follow up by phone or email to set it up.
          </p>
          <Link
            href="/helpers"
            className="btn mt-8 self-start bg-white text-accent-dark hover:bg-paper"
          >
            Find a walking buddy
          </Link>
        </div>
        <div className="flex flex-col rounded-3xl bg-card p-8 ring-1 ring-line md:p-10">
          <h3 className="font-display text-[32px] leading-tight text-ink">
            Want to walk with a senior?
          </h3>
          <p className="mt-3 flex-1 text-lg text-ink-2">
            If you&apos;re a teen who can commit to a regular time each week,
            we&apos;d love to have you.
          </p>
          <Link href="/volunteer/signup" className="btn btn-secondary mt-8 self-start">
            Become a volunteer
          </Link>
        </div>
      </section>
    </>
  );
}
