import Image from "next/image";
import type { WeddingContent } from "@/content/types";
import { Reveal } from "./Reveal";

type DressCodeProps = {
  dressCode: WeddingContent["dressCode"];
};

export function DressCode({ dressCode }: DressCodeProps) {
  return (
    <section
      id="dress-code"
      className="scroll-mt-28 bg-sand px-5 py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <Reveal>
          <p className="text-[0.7rem] tracking-[0.28em] text-sage-deep uppercase ">
            {dressCode.eyebrow}
          </p>
          <p className="mt-4 text-base leading-7 text-muted">
            {dressCode.description}
          </p>
          <p className="mt-3 text-sm leading-6 text-muted">
            {dressCode.avoidNote}
          </p>
          <h2 className="mt-5 font-serif text-3xl text-sage-deep md:text-4xl">
            {dressCode.title}
          </h2>

          <ul className="mt-5 text-base leading-7 text-muted">
            <li>{dressCode.men}</li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <ul className="grid grid-cols-2 gap-4">
            {dressCode.images.map((photo) => (
              <li key={photo.src}>
                <div className="relative aspect-3/4 overflow-hidden ">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 45vw, 20vw"
                    className="object-contain"
                  />
                </div>
              </li>
            ))}
          </ul>
          <ul className="mt-8 grid grid-cols-4 gap-4">
            {dressCode.colors.map((color) => (
              <li
                key={color.hex}
                className="flex flex-col items-center gap-2 text-center"
              >
                <span
                  className="relative size-14 rounded-full border border-ink/10 shadow-sm"
                  style={{ backgroundColor: color.hex }}
                >
                  {color.avoid ? (
                    <span className="absolute top-1/2 left-1/2 h-px w-10 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-ink/70" />
                  ) : null}
                </span>
                <span className="text-[0.68rem] tracking-[0.14em] text-muted uppercase">
                  {color.avoid ? `Evitar ${color.name}` : color.name}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
