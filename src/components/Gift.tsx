import type { WeddingContent } from "@/content/types";
import { CopyPhone } from "./CopyPhone";
import { GiftQr } from "./GiftQr";
import { Reveal } from "./Reveal";
import { CopyNib } from "./CopyNib";

type GiftProps = {
  gift: WeddingContent["gift"];
};

export function Gift({ gift }: GiftProps) {
  return (
    <section id="presente" className="scroll-mt-28 px-5 py-8 md:py-28">
      <Reveal className="mx-auto flex max-w-xl flex-col items-center text-center">
        <h2 className="mt-3 font-serif text-4xl text-sage-deep md:text-6xl">
          {gift.title}
        </h2>
        <p className="mt-8 mb-5 text-base leading-7 text-muted">
          {gift.message}
        </p>

        <div className="mt-6">
          <p className="mt-3 text-[0.68rem] tracking-[0.22em] text-sage-deep uppercase">
            NIB
          </p>
          <p className="mt-2 font-serif text-3xl tracking-wide text-ink">
            {gift.nibDisplay}
          </p>
          <div className="mt-6 ">
            <CopyNib nibRaw={gift.nibDisplay} />
          </div>
        </div>

        <p className="mt-10 text-[0.68rem] tracking-[0.22em] text-sage-deep uppercase">
          MB WAY
        </p>

        <p className="mt-2 font-serif text-4xl tracking-wide text-ink">
          {gift.phoneDisplay}
        </p>
        <div className="mt-6 mb-8">
          <CopyPhone phoneRaw={gift.phoneRaw} />
        </div>
      </Reveal>
    </section>
  );
}
