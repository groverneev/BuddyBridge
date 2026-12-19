import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/HoverLink";
import PageHeader from "@/components/PageHeader";
import BridgeMark from "@/components/BridgeMark";

function Turn({ children }: { children: React.ReactNode }) {
  return (
    <p className="pt-6 font-display text-[28px] leading-snug tracking-[-0.01em] text-ink md:text-[32px]">
      {children}
    </p>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-4 py-6" aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      <BridgeMark className="size-6 text-ink-3" />
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

export const metadata: Metadata = {
  title: "Our story — BuddyBridge",
  description:
    "Why BuddyBridge started: seniors who need a hand with everyday tasks, and teens looking for real connection beyond their screens.",
  alternates: { canonical: "/our-story" },
};

export default function OurStoryPage() {
  return (
    <>
      <PageHeader eyebrow="Our story" title="It started on a sidewalk in Saratoga" />

      <article className="mx-auto max-w-[680px] space-y-6 px-6 py-16 text-xl leading-[1.7] text-ink-2 md:py-20">
        <p>
          An elderly neighbor had collapsed while taking out his trash, alone.
          As my father and I rushed to help, one thought kept running through
          my mind.
        </p>

        <blockquote className="border-l-2 border-accent py-1 pl-6 font-display text-[28px] leading-snug text-ink md:text-[32px]">
          Why did an 85-year-old have to do this by himself?
        </blockquote>

        <p>
          He recovered. But I couldn&apos;t shake the frustration. In a
          neighborhood full of capable teenagers, why wasn&apos;t anyone lending
          a hand?
        </p>

        <Divider />

        <Turn>Then I noticed something else.</Turn>

        <p>
          My generation lives in a social media first world, connected online
          but often isolated in real life. We rarely talk to anyone outside our
          age group. Researchers call it a &ldquo;crisis of connection,&rdquo;
          and I see it every day.
        </p>

        <Turn>That&apos;s when it clicked.</Turn>

        <p>
          Seniors need a hand with everyday tasks. Teens need meaningful
          connection beyond their screens. What if we could bring them
          together?
        </p>

        <Divider />

        <p>
          <span className="font-medium text-ink">BuddyBridge</span> is that
          bridge: a simple way for students to help seniors in their community
          with things like setting up email, carrying groceries, or just sharing
          a conversation. There are no apps to download and no complicated
          technology involved. We are simply neighbors helping neighbors.
        </p>

        <p>
          We&apos;re not trying to replace family or professional care.
          We&apos;re here for the small stuff that makes daily life a little
          easier and a little less lonely for everyone.
        </p>

        <div className="flex items-center gap-4 pt-6">
          <Image
            src="/neev.jpg"
            alt=""
            width={56}
            height={56}
            className="size-14 rounded-full object-cover"
          />
          <p className="text-lg leading-tight text-ink">
            Neev Grover
            <span className="block text-base text-ink-3">Founder</span>
          </p>
        </div>
      </article>

      <section className="border-t border-line bg-card">
        <div className="mx-auto flex max-w-[680px] flex-col gap-6 px-6 py-16 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-[28px] leading-tight text-ink">
            Be part of the next chapter
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/helpers" className="btn btn-primary">
              Find a helper
            </Link>
            <Link href="/volunteer/signup" className="btn btn-secondary">
              Volunteer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
