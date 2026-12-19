import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";
import PilotClient, { type PilotPhoto } from "./pilot-client";
import PageHeader from "@/components/PageHeader";

const stats = [
  { value: "14", label: "Completed jobs" },
  { value: "5", label: "Senior households" },
  { value: "100%", label: "Completion rate" },
];

const PHOTO_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

function getPilotPhotos(): PilotPhoto[] {
  const dir = path.join(process.cwd(), "public", "pilot");
  return fs
    .readdirSync(dir)
    .filter((file) => PHOTO_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file, i) => ({
      src: `/pilot/${encodeURIComponent(file)}`,
      alt: `BuddyBridge pilot photo ${i + 1}`,
    }));
}

export const metadata: Metadata = {
  title: "Pilot program — BuddyBridge",
  description:
    "Photos and results from BuddyBridge's pilot, with teen volunteers and senior neighbors connecting in our community.",
  alternates: { canonical: "/pilot" },
};

export default function PilotPage() {
  const photos = getPilotPhotos();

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
          <PilotClient photos={photos} />
        </div>
      </div>
    </>
  );
}
