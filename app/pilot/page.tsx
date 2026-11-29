import PilotClient from "./pilot-client";
import PageHeader from "@/components/PageHeader";
import { getSiteImages } from "@/lib/site-images";

export const dynamic = "force-dynamic";

const stats = [
  { value: "14", label: "Completed jobs" },
  { value: "5", label: "Senior households" },
  { value: "100%", label: "Completion rate" },
];

export default async function PilotPage() {
  const images = await getSiteImages("pilot");

  return (
    <>
      <PageHeader
        eyebrow="Our pilot"
        title="BuddyBridge in action"
        lede="Volunteers and seniors connecting in our community."
      />

      <div className="mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-16">
        <dl className="grid grid-cols-3 divide-x divide-line border-y border-line">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-3 px-4 py-8 first:pl-0 md:px-8"
            >
              <dt className="text-base text-ink-2 md:text-lg">{stat.label}</dt>
              <dd className="font-display text-[44px] leading-none tabular-nums text-ink md:text-[64px]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-12">
          <PilotClient images={images} />
        </div>
      </div>
    </>
  );
}
