import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/HoverLink";
import {
  ArrowRight,
  BrushCleaning,
  Dog,
  Droplets,
  Flower2,
  Laptop,
  Trash2,
} from "lucide-react";
import heroPicture from "@/public/HomepagePicture.jpg";
import BridgeMark from "@/components/BridgeMark";

const tasks = [
  { icon: Trash2, title: "Moving trash cans", description: "Heavy bins to the curb on trash day" },
  { icon: Laptop, title: "Tech help", description: "WhatsApp, FaceTime, scanning documents" },
  { icon: BrushCleaning, title: "Walkway sweeping", description: "Clearing leaves and pine needles" },
  { icon: Flower2, title: "Flower planting", description: "Digging and planting in the garden" },
  { icon: Droplets, title: "Garden watering", description: "Watering front porch plants" },
  { icon: Dog, title: "Dog walking", description: "Neighborhood walks for furry friends" },
];

const steps = [
  {
    title: "Choose a helper",
    description:
      "Browse our volunteers and pick someone. Each one has a short profile so you can get to know them first.",
  },
  {
    title: "Tell us what you need",
    description:
      "Share what you need help with and when. The form is short and takes a couple of minutes.",
  },
  {
    title: "We’ll be there",
    description:
      "We match you with your volunteer and follow up by phone or email to confirm everything.",
  },
];

const reviews = [
  {
    quote:
      "I was nervous about having a stranger help me, but Neev was amazing. He was so kind that I felt completely at ease right away.",
    name: "Mr. Roberts",
  },
  {
    quote:
      "Neev comes by every week to take out the trash. It’s a small thing, but it really means a lot to me.",
    name: "Trimual Kumar",
  },
  {
    quote:
      "I didn’t expect how sweet Meher would be. She would stop for a little chat on my porch for a couple of minutes and it would brighten my day.",
    name: "Mr. Jain",
  },
];

const faces = [
  { src: "/neev.jpg", name: "Neev" },
  { src: "/meher.jpg", name: "Meher" },
  { src: "/anika.jpg", name: "Anaika" },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Tells Google the site's name and who runs it, so results show "BuddyBridge"
// rather than the bare domain.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://buddybridge.us/#website",
      name: "BuddyBridge",
      url: "https://buddybridge.us/",
      publisher: { "@id": "https://buddybridge.us/#organization" },
    },
    {
      "@type": "Organization",
      "@id": "https://buddybridge.us/#organization",
      name: "BuddyBridge",
      url: "https://buddybridge.us/",
      logo: "https://buddybridge.us/icon.svg",
      description:
        "A free service connecting seniors with trusted local teen volunteers for everyday help.",
    },
  ],
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mb-4 flex items-center gap-2 text-base text-ink-3">
      <BridgeMark className="size-5 text-accent" />
      {children}
    </p>
  );
}

export default function HomePage() {
  const [featured, ...otherReviews] = reviews;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-12 pb-20 md:px-8 lg:min-h-[min(calc(100svh-72px),880px)] lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-16">
        <div className="rise-in">
          <p className="mb-6 text-lg text-ink-2">
            Neighbors helping neighbors
          </p>
          <h1 className="font-display text-[44px] leading-[1.04] tracking-[-0.02em] text-ink sm:text-[56px] lg:text-[72px] lg:tracking-[-0.03em]">
            A neighbor’s hand for the everyday things
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink-2">
            Trash day, a new phone, a garden that needs water. Local teen
            volunteers are here to help, and it never costs a thing.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href="/helpers" className="btn btn-primary">
              Request help
              <ArrowRight className="size-5" strokeWidth={1.75} />
            </Link>
            <Link href="/volunteer/signup" className="btn btn-secondary">
              Become a volunteer
            </Link>
          </div>
        </div>

        <figure className="rise-in relative mx-auto w-full max-w-md lg:max-w-none [animation-delay:80ms]">
          <div className="overflow-hidden rounded-[20px] bg-raised shadow-[0_24px_48px_-24px_rgba(31,27,22,0.35)]">
            <Image
              src={heroPicture}
              alt="Neev, a BuddyBridge volunteer, standing with a senior neighbor beside the trash bins he brought to the curb"
              className="aspect-[4/5] w-full object-cover object-top"
              sizes="(min-width: 1024px) 520px, 100vw"
              priority
            />
          </div>

          <div className="absolute -bottom-8 left-4 w-[272px] rounded-2xl bg-card p-5 shadow-[0_12px_32px_-8px_rgba(31,27,22,0.28)] ring-1 ring-line sm:-left-8 lg:-left-12">
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-3">Weekly visit</span>
              <span className="flex items-center gap-1.5 text-sm text-accent">
                <span className="size-2 rounded-full bg-accent" />
                Done
              </span>
            </div>
            <p className="mt-2 text-lg font-medium leading-snug text-ink">
              Bins out to the curb
            </p>
            <div className="mt-4 flex items-center gap-3 border-t border-line pt-4">
              <Image
                src="/neev.jpg"
                alt=""
                width={36}
                height={36}
                className="size-9 rounded-full object-cover"
              />
              <p className="text-[15px] leading-tight text-ink-2">
                Neev
                <span className="block text-ink-3">Every trash day</span>
              </p>
            </div>
          </div>
        </figure>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:px-8 md:py-28 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <SectionLabel>What we do</SectionLabel>
            <h2 className="font-display text-[36px] leading-[1.1] tracking-[-0.02em] md:text-[44px]">
              Small jobs that make a big difference
            </h2>
            <p className="mt-4 text-lg text-ink-2">
              All outdoors, all free, all done by a volunteer you can meet first.
            </p>
          </div>
          <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-12">
            {tasks.map(({ icon: Icon, title, description }) => (
              <li
                key={title}
                className="flex gap-4 border-b border-line py-6"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon className="size-[22px]" strokeWidth={1.5} />
                </span>
                <div>
                  <p className="text-lg font-medium text-ink">{title}</p>
                  <p className="mt-1 text-base text-ink-2">{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28">
        <SectionLabel>How it works</SectionLabel>
        <h2 className="max-w-2xl font-display text-[36px] leading-[1.1] tracking-[-0.02em] md:text-[44px]">
          Three steps, no apps to download
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="relative">
              <div className="mb-6 flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-line-strong bg-card font-display text-2xl tabular-nums text-accent">
                  {i + 1}
                </span>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden h-px flex-1 border-t border-dashed border-line-strong md:block"
                  />
                )}
              </div>
              <h3 className="text-xl font-medium text-ink">{step.title}</h3>
              <p className="mt-2 text-lg text-ink-2">{step.description}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-4 md:px-8">
        <div className="mx-auto grid max-w-6xl items-center gap-12 rounded-3xl bg-accent-dark px-6 py-16 text-white md:px-16 md:py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="mb-4 text-base text-white/70">Our volunteers</p>
            <h2 className="font-display text-[36px] leading-[1.1] tracking-[-0.02em] md:text-[44px]">
              Students from your neighborhood who want to give back
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
              Our volunteers are local high school and college students. Each
              one creates a profile so you can get to know them before you ask
              for help. Every service is free. They do this because they care.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/helpers"
                className="btn bg-white text-accent-dark hover:bg-paper"
              >
                Meet the helpers
              </Link>
              <Link
                href="/volunteer/signup"
                className="btn text-white ring-1 ring-white/30 hover:bg-white/10"
              >
                Become a volunteer
              </Link>
            </div>
          </div>

          <ul className="grid grid-cols-3 gap-3 sm:gap-4">
            {faces.map((face, i) => (
              <li key={face.name} className={i === 1 ? "translate-y-6" : ""}>
                <Image
                  src={face.src}
                  alt={face.name}
                  width={220}
                  height={280}
                  className="aspect-[4/5] w-full rounded-2xl object-cover"
                />
                <p className="mt-3 text-center text-base text-white/80">
                  {face.name}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:px-8 md:py-28">
        <SectionLabel>What seniors are saying</SectionLabel>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <figure>
            <blockquote className="font-display text-[30px] leading-[1.3] tracking-[-0.01em] text-ink md:text-[40px]">
              “{featured.quote}”
            </blockquote>
            <figcaption className="mt-6 text-lg text-ink-2">
              {featured.name}
            </figcaption>
          </figure>
          <div className="divide-y divide-line border-y border-line">
            {otherReviews.map((review) => (
              <figure key={review.name} className="py-8">
                <blockquote className="text-lg leading-relaxed text-ink">
                  “{review.quote}”
                </blockquote>
                <figcaption className="mt-3 text-base text-ink-3">
                  {review.name}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-28">
          <p className="mb-6 text-base text-ink-3">Our story</p>
          <p className="font-display text-[32px] leading-[1.2] tracking-[-0.01em] text-ink md:text-[44px]">
            It started on a sidewalk in Saratoga, when an elderly neighbor
            collapsed while taking out his trash.
          </p>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink-2">
            That moment sparked a simple idea. Seniors need a hand, teens need
            meaningful connection. What if we brought them together?
          </p>
          <Link href="/our-story" className="text-link mt-8 text-lg">
            Read the full story
            <ArrowRight className="size-5" strokeWidth={1.75} />
          </Link>
        </div>
      </section>
    </>
  );
}
