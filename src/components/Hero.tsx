import { getImageProps } from "next/image";
import type { WeddingContent } from "@/content/types";

type HeroProps = {
  couple: WeddingContent["couple"];
};

export function Hero({ couple }: HeroProps) {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: "/fotos/hero-floral-desktop.jpg",
    width: 1536,
    height: 864,
    quality: 75,
  });
  const {
    props: { srcSet: mobileSrcSet, ...mobileImageProps },
  } = getImageProps({
    ...common,
    src: "/fotos/hero-floral-mobile.jpg",
    width: 375,
    height: 667,
    quality: 75,
  });

  return (
    <section
      id="inicio"
      className="hero-shell relative isolate flex min-h-[calc(100svh-7rem)] scroll-mt-28 items-center justify-center py-10 md:min-h-[calc(100svh-3.25rem)] md:py-12"
    >
      <picture className="hero-floral pointer-events-none absolute inset-0 -z-20 overflow-hidden">
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
        <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
        <img
          {...mobileImageProps}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </picture>
      <div className="hero-reading-field pointer-events-none absolute inset-0 -z-10" />

      <div className="hero-copy relative z-10 mx-auto w-full max-w-3xl text-center">
        <div className="hero-blessing mx-auto mb-5 w-[min(23.5rem,100%)] px-1 md:w-[min(38rem,92%)]">
          <p className="hero-blessing-title font-serif text-[0.72rem] font-medium uppercase leading-snug tracking-[0.2em] text-sage-deep md:text-[0.82rem] md:tracking-[0.22em]">
            {couple.blessing}
          </p>
          <div className="hero-parents mt-3  grid grid-cols-[minmax(0,0.92fr)_minmax(0,1.28fr)] items-start gap-x-3 sm:mt-3.5 sm:gap-x-6 md:mt-4 md:gap-x-8">
            <ul className="space-y-[0.18em] text-left font-serif text-[0.84rem] leading-[1.35] font-normal hyphens-none text-sage-deep sm:text-[0.95rem] md:text-[1.05rem]">
              {couple.parents.left.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
            <ul className="space-y-[0.18em] text-right font-serif text-[0.84rem] leading-[1.35] font-normal hyphens-none text-sage-deep sm:text-[0.95rem] md:text-[1.05rem]">
              {couple.parents.right.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="hero-couple mx-auto mt-5 mb-5 w-full sm:mt-8">
          <h1 className="mt-10 whitespace-nowrap font-script text-[clamp(3.55rem,16vw,6rem)] font-normal leading-none tracking-[0.03em] text-[#3d4d3a] max-md:leading-[0.72] md:mt-5 md:text-[clamp(6rem,10vw,9rem)]">
            <span className="max-md:block">{couple.partnerA}</span>
            <span className="mx-[0.18em] text-[0.72em] text-[#485436] max-md:my-[0.12em] max-md:block">
              e
            </span>
            <span className="max-md:block">{couple.partnerB}</span>
          </h1>
          <p className="hero-verse-text mt-10 text-pretty font-serif leading-[1.35] font-normal text-[#0d0f0a]">
            Vamos unir nossos corações para sempre, nesse dia que será o mais
            feliz de nossas vidas.
            <br />
            Ficaríamos honrados com a sua presença.
          </p>
        </div>
        <p className="mt-6 font-serif text-[0.92rem] mb-10 font-medium tracking-[0.035em] text-[#0f110c] sm:mt-10 sm:text-xl md:mt-10 md:text-2xl">
          <time>{couple.dateLabel}</time>
        </p>
        <blockquote className="hero-verse mx-auto mb-2 w-[min(16.25rem,calc(100vw-2.5rem))] px-3 sm:px-5 md:w-80">
          <p className="hero-verse-text text-pretty font-serif leading-[1.35] font-normal text-sage-deep">
            “Para que todos vejam e saibam, considerem e juntamente entendam que
            a mão do Senhor fez isto, e o Santo de Israel o criou.”
          </p>
          <cite className="mt-3 block font-serif text-sm font-semibold not-italic tracking-[0.04em] text-sage-deep">
            - Isaías 41:20
          </cite>
        </blockquote>
      </div>
    </section>
  );
}
