import type { Metadata } from "next";
import Link from "@/components/HoverLink";
import { ArrowRight, Camera, Check, X } from "lucide-react";
import PageHeader from "@/components/PageHeader";

const greenZone = [
  "Moving trash and recycling bins to and from the curb",
  "Sweeping walkways, driveways, or porches",
  "Raking leaves or clearing pine needles",
  "Harvesting fruit, using standing-height pickers only",
  "Watering outdoor plants",
];

const redZone = [
  { title: "No ladders", detail: "Keep boots on the ground at all times" },
  { title: "No power tools", detail: "No lawnmowers, chainsaws, or trimmers" },
  { title: "No heavy lifting", detail: "Do not lift items over 30 lbs" },
  { title: "No chemicals", detail: "No pesticides, weed killers, or fertilizers" },
  { title: "No driving", detail: "Do not drive the senior or use their vehicle" },
  { title: "No entering the home", detail: "Under any circumstances" },
];

const conductRules = [
  {
    title: "Punctuality",
    description:
      "If you claim a time window, you must fulfill it. If an emergency arises, notify the coordinator and cancel in advance.",
  },
  {
    title: "Privacy",
    description:
      "You may not share the senior's name, address, or personal details on social media. Photos uploaded for verification remain private within the BuddyBridge system.",
  },
  {
    title: "Respect",
    description:
      "Treat all neighbors with patience and kindness. Many seniors may move slowly or repeat themselves. Always listen respectfully.",
  },
];

function Section({
  number,
  title,
  intro,
  children,
}: {
  number: string;
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="grid gap-8 border-t border-line py-16 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <div>
        <p className="font-display text-xl tabular-nums text-accent">{number}</p>
        <h2 className="mt-2 font-display text-[32px] leading-tight tracking-[-0.01em] text-ink">
          {title}
        </h2>
      </div>
      <div className="max-w-2xl">
        <p className="text-xl leading-relaxed text-ink-2">{intro}</p>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

export const metadata: Metadata = {
  title: "Volunteer code of conduct — BuddyBridge",
  description:
    "How BuddyBridge keeps seniors and teen volunteers safe: outdoor-only tasks, no entering homes, and clear rules for every visit.",
};

export default function ConductPage() {
  return (
    <>
      <PageHeader
        eyebrow="For volunteers"
        title="Code of conduct"
        lede="How we keep everyone safe and our volunteers accountable."
      />

      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <Section
          number="01"
          title="The safety boundary"
          intro={
            <>
              For the safety of both our volunteers and our senior neighbors,
              BuddyBridge operates under a strict{" "}
              <span className="font-medium text-ink">outdoors-only</span> mandate.
            </>
          }
        >
          <div className="rounded-2xl bg-stop-soft p-6">
            <p className="text-lg font-medium text-stop">The red line</p>
            <p className="mt-1 text-lg text-ink">
              Volunteers are strictly prohibited from entering a senior&apos;s
              residence, including their house, garage, or shed, for any reason.
            </p>
          </div>
          <dl className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="text-lg font-medium text-ink">The protocol</dt>
              <dd className="mt-2 text-lg text-ink-2">
                All interactions, like handing over mail, confirming a task, or
                chatting, happen outside the door or in the yard.
              </dd>
            </div>
            <div>
              <dt className="text-lg font-medium text-ink">The script</dt>
              <dd className="mt-2 text-lg text-ink-2">
                If invited inside, even for water or snacks, politely decline:
                <span className="mt-3 block rounded-xl bg-card px-4 py-3 text-ink ring-1 ring-line">
                  &ldquo;Thank you so much, but we have strict outdoor-only
                  safety rules.&rdquo;
                </span>
              </dd>
            </div>
          </dl>
        </Section>

        <Section
          number="02"
          title="Approved tasks"
          intro="Volunteers may only do tasks in the green zone. Anything in the red zone is off-limits."
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-card p-6 ring-1 ring-line">
              <p className="flex items-center gap-2 text-lg font-medium text-accent">
                <span className="size-2.5 rounded-full bg-accent" />
                Green zone, allowed
              </p>
              <ul className="mt-4 space-y-3">
                {greenZone.map((item) => (
                  <li key={item} className="flex gap-3 text-base text-ink">
                    <Check className="mt-1 size-[18px] shrink-0 text-accent" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl bg-card p-6 ring-1 ring-line">
              <p className="flex items-center gap-2 text-lg font-medium text-stop">
                <span className="size-2.5 rounded-full bg-stop" />
                Red zone, prohibited
              </p>
              <ul className="mt-4 space-y-3">
                {redZone.map((item) => (
                  <li key={item.title} className="flex gap-3 text-base">
                    <X className="mt-1 size-[18px] shrink-0 text-stop" strokeWidth={2} />
                    <span className="text-ink">
                      {item.title}
                      <span className="block text-ink-3">{item.detail}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>

        <Section
          number="03"
          title="Verification and hours"
          intro={
            <>
              We take the integrity of your service hours seriously. To receive
              official credit, follow the{" "}
              <span className="font-medium text-ink">Link-Point system</span>.
            </>
          }
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-card p-6 ring-1 ring-line">
              <Camera className="size-6 text-ink-3" strokeWidth={1.5} />
              <p className="mt-4 text-lg font-medium text-ink">Photo proof required</p>
              <p className="mt-2 text-base text-ink-2">
                Upload a clear photo of the completed task, like bins at the
                curb, to unlock your points.
              </p>
            </div>
            <div className="flex flex-col justify-between rounded-2xl bg-accent-dark p-6 text-white">
              <p className="text-base text-white/70">Exchange rate</p>
              <div className="mt-4">
                <p className="font-display text-[56px] leading-none tabular-nums">
                  60
                  <span className="ml-2 text-xl text-white/70">Link-Points</span>
                </p>
                <p className="mt-3 text-lg">
                  = 1 verified service hour, officially logged and recognized
                </p>
              </div>
            </div>
          </div>
        </Section>

        <Section
          number="04"
          title="Professionalism"
          intro="You are an ambassador for your school and your generation. Act accordingly."
        >
          <dl className="divide-y divide-line border-y border-line">
            {conductRules.map((rule) => (
              <div key={rule.title} className="grid gap-2 py-6 sm:grid-cols-[160px_1fr] sm:gap-6">
                <dt className="text-lg font-medium text-ink">{rule.title}</dt>
                <dd className="text-lg text-ink-2">{rule.description}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <div className="border-t border-line py-16">
          <Link href="/volunteer/signup" className="btn btn-primary">
            I&apos;m in, sign me up
            <ArrowRight className="size-5" strokeWidth={1.75} />
          </Link>
        </div>
      </div>
    </>
  );
}
