import { MapPin, Navigation } from "lucide-react";
import Image from "next/image";
import type { WeddingContent } from "@/content/types";
import { Reveal } from "./Reveal";

type VenueProps = {
  venue: WeddingContent["venue"];
};

export function Venue({ venue }: VenueProps) {
  return (
    <section id="local" className="scroll-mt-28 bg-sand px-5 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="text-[0.7rem] tracking-[0.28em] text-sage-deep uppercase">
            {venue.eyebrow}
          </p>
          <h2 className="mt-3 max-w-xl font-serif text-4xl leading-tight text-sage-deep md:text-6xl">
            {venue.title}
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-muted md:text-lg">
            {venue.description}
          </p>
        </Reveal>

        <ul className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0">
          {venue.gallery.map((photo, index) => (
            <li
              key={photo.src}
              className="w-[78%] shrink-0 snap-center sm:w-auto"
            >
              <Reveal delay={index * 90}>
                <div className="relative aspect-4/5 overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 78vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-10">
          <div className="flex flex-col gap-6 border-t border-sage-deep/20 pt-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-serif text-3xl text-ink">{venue.name}</h3>
              <p className="mt-3 flex max-w-md items-start gap-2 text-sm leading-6 text-muted">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-sage-deep"
                  aria-hidden
                />
                <span>{venue.address}</span>
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-5 text-sm text-cream transition-colors hover:bg-ink/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <MapPin className="size-4" aria-hidden />
                Google Maps
              </a>
              <a
                href={venue.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/20 px-5 text-sm text-ink transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <Navigation className="size-4" aria-hidden />
                Waze
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
