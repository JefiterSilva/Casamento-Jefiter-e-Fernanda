"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

type TimelineTrackProps = {
  children: ReactNode;
};

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function TimelineTrack({ children }: TimelineTrackProps) {
  const ref = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      node.classList.add("is-visible");
      node.style.setProperty("--rail-progress", "1");
      return;
    }

    node.classList.add("is-armed");
    node.style.setProperty("--rail-progress", "0");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.22, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);

    let ticking = false;

    const measure = () => {
      ticking = false;
      const nodes = node.querySelectorAll(".timeline-node");
      const first = nodes[0]?.getBoundingClientRect();
      const last = nodes[nodes.length - 1]?.getBoundingClientRect();
      if (!first || !last) return;

      const header = document.querySelector("header");
      const headerBottom = header?.getBoundingClientRect().bottom ?? 80;
      const anchor = Math.max(headerBottom + 40, window.innerHeight * 0.52);
      const start = first.top + first.height / 2;
      const end = last.top + last.height / 2;
      const progress = clamp01((anchor - start) / Math.max(end - start, 1));
      node.style.setProperty("--rail-progress", progress.toFixed(4));
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <ol ref={ref} className="timeline-list">
      <span className="timeline-rail" aria-hidden="true">
        <span className="timeline-rail-fill" />
      </span>
      {children}
    </ol>
  );
}
