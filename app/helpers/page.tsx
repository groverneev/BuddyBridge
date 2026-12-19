import type { Metadata } from "next";
import VolunteerCard from "@/components/VolunteerCard";
import PageHeader from "@/components/PageHeader";
import { VOLUNTEERS } from "@/lib/volunteers";

export const metadata: Metadata = {
  title: "Our helpers — BuddyBridge",
  description: "Meet BuddyBridge's teen volunteers and ask one of them for a hand.",
  alternates: { canonical: "/helpers" },
};

export default function HelpersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Find a helper"
        title="Our helpers"
        lede="Choose a volunteer and tell us what you need. We’ll call or email you within 24 hours to confirm. It’s always free."
      />

      <div className="mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VOLUNTEERS.map((volunteer) => (
            <VolunteerCard key={volunteer.id} volunteer={volunteer} />
          ))}
        </div>
      </div>
    </>
  );
}
