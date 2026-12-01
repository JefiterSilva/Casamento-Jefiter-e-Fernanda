import {
  Cake,
  Church,
  PartyPopper,
  UtensilsCrossed,
  Wine,
  Camera,
  type LucideIcon,
} from "lucide-react";
import type { CSSProperties } from "react";
import type { TimelineIconName, WeddingContent } from "@/content/types";
import { Reveal } from "./Reveal";
import { TimelineTrack } from "./TimelineTrack";

const icons: Record<TimelineIconName, LucideIcon> = {
  church: Church,
  wine: Wine,
  utensils: UtensilsCrossed,
  cake: Cake,
  camera: Camera,
  party: PartyPopper,
};

const REEL = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

type TimelineProps = {
  timeline: WeddingContent["timeline"];
};

function parseTimeDigits(time: string): [number, number, number, number] {
  const [hours = "00", minutes = "00"] = time.split(":");
  const hh = hours.padStart(2, "0");
  const mm = minutes.padStart(2, "0");
  return [Number(hh[0]), Number(hh[1]), Number(mm[0]), Number(mm[1])];
}

function DigitReel({
  from,
  to,
  index,
}: {
  from: number;
  to: number;
  index: number;
}) {
  return (
    <span
      className="timeline-digit"
      data-i={index}
      style={{ "--from": String(from), "--to": String(to) } as CSSProperties}
    >
      <span className="timeline-digit-reel">
        {REEL.map((digit) => (
          <span key={digit}>{digit}</span>
        ))}
      </span>
    </span>
  );
}

function TimelineClock({
  time,
  fromTime,
  delay,
}: {
  time: string;
  fromTime: string;
  delay: number;
}) {
  const to = parseTimeDigits(time);
  const from = parseTimeDigits(fromTime);

  return (
    <time
      dateTime={time}
      className="timeline-clock"
      style={{ "--stagger": `${delay}ms` } as CSSProperties}
    >
      <span className="sr-only">{time}</span>
      <span className="timeline-clock-face" aria-hidden="true">
        <DigitReel from={from[0]} to={to[0]} index={0} />
        <DigitReel from={from[1]} to={to[1]} index={1} />
        <span className="timeline-colon">:</span>
        <DigitReel from={from[2]} to={to[2]} index={2} />
        <DigitReel from={from[3]} to={to[3]} index={3} />
      </span>
    </time>
  );
}

export function Timeline({ timeline }: TimelineProps) {
  return (
    <section id="cronograma" className="scroll-mt-28 px-5 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal className="timeline-heading">
          <p className="text-[0.7rem] tracking-[0.28em] text-sage-deep uppercase">
            {timeline.eyebrow}
          </p>
          <h2 className="mt-3 font-serif text-4xl text-sage-deep md:text-6xl">
            {timeline.title}
          </h2>
        </Reveal>

        <TimelineTrack>
          {timeline.events.map((event, index) => {
            const Icon = icons[event.icon];
            const fromTime =
              index === 0
                ? "00:00"
                : (timeline.events[index - 1]?.time ?? "00:00");
            const hourDelay = index * 200;

            return (
              <li key={event.title} className="timeline-event">
                <span className="timeline-node flex size-10 items-center justify-center rounded-full bg-cream ring-1 ring-sage/70">
                  <Icon className="size-4 text-sage-deep" aria-hidden />
                </span>
                <div className="timeline-copy">
                  <TimelineClock
                    time={event.time}
                    fromTime={fromTime}
                    delay={hourDelay}
                  />
                  <Reveal delay={hourDelay + 160}>
                    <h3 className="mt-1 font-serif text-3xl text-ink">
                      {event.title}
                    </h3>
                  </Reveal>
                </div>
              </li>
            );
          })}
        </TimelineTrack>
      </div>
    </section>
  );
}
