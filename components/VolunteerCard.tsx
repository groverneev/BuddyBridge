"use client";

import { useState } from "react";
import Image from "next/image";
import type { Volunteer } from "@/lib/volunteers";
import RequestHelpModal from "@/components/RequestHelpModal";

export default function VolunteerCard({ volunteer }: { volunteer: Volunteer }) {
  const [modalOpen, setModalOpen] = useState(false);
  const firstName = volunteer.name.split(" ")[0];

  return (
    <>
      <article className="flex flex-col rounded-2xl bg-card p-3 ring-1 ring-line">
        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-raised">
          <Image
            src={volunteer.photo}
            alt={volunteer.name}
            width={480}
            height={360}
            sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
            className="size-full object-cover object-top"
          />
        </div>
        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <h2 className="font-display text-[28px] leading-tight text-ink">
            {volunteer.name}
          </h2>
          <p className="mt-1 text-base text-ink-3">{volunteer.school}</p>
          <p className="mt-3 flex-1 text-base leading-relaxed text-ink-2">
            {volunteer.bio}
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="btn btn-primary mt-6 w-full"
          >
            Ask {firstName} for help
          </button>
        </div>
      </article>

      <RequestHelpModal
        volunteerId={volunteer.id}
        volunteerName={volunteer.name}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
