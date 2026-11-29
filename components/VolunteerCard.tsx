"use client";

import { useState } from "react";
import Image from "next/image";
import { PublicVolunteer } from "@/lib/types";
import RequestHelpModal from "@/components/RequestHelpModal";

export default function VolunteerCard({ volunteer }: { volunteer: PublicVolunteer }) {
  const [modalOpen, setModalOpen] = useState(false);
  const firstName = volunteer.name.split(" ")[0];

  return (
    <>
      <article className="flex flex-col rounded-2xl bg-card p-3 ring-1 ring-line">
        <div className="aspect-[4/3] overflow-hidden rounded-xl bg-raised">
          {volunteer.photo_url ? (
            <Image
              src={volunteer.photo_url}
              alt={volunteer.name}
              width={480}
              height={360}
              unoptimized
              className="size-full object-cover object-top"
            />
          ) : (
            <div className="flex size-full items-center justify-center font-display text-6xl text-ink-3">
              {volunteer.name.charAt(0)}
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
          <h2 className="font-display text-[28px] leading-tight text-ink">
            {volunteer.name}
          </h2>
          <p className="mt-3 line-clamp-5 flex-1 text-base leading-relaxed text-ink-2">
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
