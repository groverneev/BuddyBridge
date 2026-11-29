"use client";

import { PublicVolunteer } from "@/lib/types";
import VolunteerCard from "@/components/VolunteerCard";
import PageHeader from "@/components/PageHeader";

export default function HelpersClient({
  volunteers,
}: {
  volunteers: PublicVolunteer[];
}) {
  return (
    <>
      <PageHeader
        eyebrow="Find a helper"
        title="Our helpers"
        lede="Choose a volunteer and tell us what you need. We’ll call or email you within 24 hours to confirm. It’s always free."
      />

      <div className="mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-16">
        {volunteers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center">
            <p className="text-xl text-ink">No helpers are available right now</p>
            <p className="mt-2 text-lg text-ink-2">
              New volunteers join regularly, so please check back soon.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {volunteers.map((volunteer) => (
              <VolunteerCard key={volunteer.id} volunteer={volunteer} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
