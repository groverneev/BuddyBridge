"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SiteImageWithUrl } from "@/lib/types";

function getDimensions(image: SiteImageWithUrl) {
  if (image.width && image.height) {
    return { width: image.width, height: image.height };
  }

  return image.path.includes("PORTRAIT")
    ? { width: 900, height: 1200 }
    : { width: 1200, height: 900 };
}

const altFor = (image: SiteImageWithUrl) =>
  image.alt_text || "BuddyBridge pilot gallery photo";

export default function PilotClient({ images }: { images: SiteImageWithUrl[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const selected = index === null ? null : images[index];

  const close = useCallback(() => setIndex(null), []);
  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length]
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

  if (images.length === 0) {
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
        {images.map((image, i) => {
          const { width, height } = getDimensions(image);
          return (
            <button
              key={image.id}
              type="button"
              className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-2xl bg-raised transition-opacity hover:opacity-90"
              onClick={() => setIndex(i)}
            >
              <Image
                src={image.url}
                alt={altFor(image)}
                width={width}
                height={height}
                unoptimized
                style={{ width: "100%", height: "auto" }}
                loading="lazy"
              />
              {image.caption && (
                <span className="block bg-card px-4 py-3 text-left text-base text-ink-2">
                  {image.caption}
                </span>
              )}
            </button>
          );
        })}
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

          <figure className="rise-in" onClick={(e) => e.stopPropagation()}>
            <Image
              src={selected.url}
              alt={altFor(selected)}
              {...getDimensions(selected)}
              unoptimized
              style={{ maxWidth: "100%", maxHeight: "80vh", width: "auto", height: "auto" }}
              className="rounded-xl"
            />
            {selected.caption && (
              <figcaption className="mt-4 text-center text-base text-white/80">
                {selected.caption}
              </figcaption>
            )}
          </figure>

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
            {index + 1} of {images.length}
          </p>
        </div>
      )}
    </>
  );
}
