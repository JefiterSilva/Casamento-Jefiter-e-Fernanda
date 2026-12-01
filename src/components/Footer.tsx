import Image from "next/image";
import { wedding } from "@/content/wedding";

export function Footer() {
  const monogram = `${wedding.couple.partnerA} e ${wedding.couple.partnerB}`;

  return (
    <footer className="border-t border-ink/10 bg-cream px-2 py-3 text-center md:py-24">
      <p className="font-script text-[1.24rem] leading-none mb-2 text-sage-deep md:text-[1.85rem]">
        Com amor
      </p>
      <div className="footer-sign mx-auto mt-3 md:mt-5">
        <p className="footer-names font-script text-[clamp(1.7rem,6.2vw,3.5rem)] leading-[1.12] text-sage-deep">
          {monogram}
        </p>
        <span className="footer-flourish">
          <Image
            src="/fotos/footer-callas.png"
            alt=""
            width={2048}
            height={683}
            sizes="(min-width: 768px) 300px, 130px"
            className="footer-ornament"
          />
        </span>
      </div>
    </footer>
  );
}
