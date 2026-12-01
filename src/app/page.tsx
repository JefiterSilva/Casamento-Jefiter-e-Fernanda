import { DressCode } from "@/components/DressCode";
import { Gift } from "@/components/Gift";
import { Hero } from "@/components/Hero";
import { Rsvp } from "@/components/Rsvp";

import { SiteHeader } from "@/components/SiteHeader";
import { Timeline } from "@/components/Timeline";
import { Venue } from "@/components/Venue";
import { wedding } from "@/content/wedding";
import { Footer } from "@/components/Footer";

export default function Home() {
  const monogram = `${wedding.couple.partnerA[0]} e ${wedding.couple.partnerB[0]}`;

  return (
    <>
      <SiteHeader monogram={monogram} />
      <main>
        <Hero couple={wedding.couple} />
        <Venue venue={wedding.venue} />
        <Timeline timeline={wedding.timeline} />
        <DressCode dressCode={wedding.dressCode} />
        <Gift gift={wedding.gift} />
        <Rsvp rsvp={wedding.rsvp} />
      </main>
      <Footer />
    </>
  );
}
