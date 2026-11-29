"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type PilotPhoto = { src: string; alt: string };

export default function PilotClient({ photos }: { photos: PilotPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? null : photos[index];

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, close, step]);

  if (photos.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line-strong px-6 py-16 text-center text-lg text-ink-2">
        Photos from the pilot are on their way.
      </p>
    );
  }

  const controlClass =
    "flex size-12 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20";

  return (
    <>
      <div className="columns-2 gap-4 md:columns-3">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-raised transition-opacity hover:opacity-90"
            onClick={() => setIndex(i)}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={0}
              height={0}
              sizes="(min-width: 768px) 33vw, 50vw"
              style={{ width: "100%", height: "auto" }}
            />
          </button>
        ))}
      </div>

      {selected && index !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#12110f]/95 p-4 md:p-20"
          onClick={close}
        >
          <button
            onClick={close}
            className={`${controlClass} absolute top-4 right-4`}
            aria-label="Close"
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className={`${controlClass} absolute left-4`}
            aria-label="Previous photo"
          >
            <ChevronLeft className="size-6" strokeWidth={1.5} />
          </button>

          <Image
            key={selected.src}
            src={selected.src}
            alt={selected.alt}
            width={0}
            height={0}
            sizes="100vw"
            style={{ maxWidth: "100%", maxHeight: "80vh", width: "auto", height: "auto" }}
            className="rise-in rounded-xl"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className={`${controlClass} absolute right-4`}
            aria-label="Next photo"
          >
            <ChevronRight className="size-6" strokeWidth={1.5} />
          </button>

          <p className="absolute bottom-4 text-sm tabular-nums text-white/60">
            {index + 1} of {photos.length}
          </p>
        </div>
      )}
    </>
  );
}
