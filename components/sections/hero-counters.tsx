"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { useMediaQuery } from "@/lib/use-media-query";

// The hero number strip. Copy lives in components/sections/hero.tsx, which owns
// it; docs/lace-sadrzaj-seo.md §1 calls it "traka sa brojevima (counters na
// scroll)" and defines the three values.
//
// Two of the three are numbers and count up. The third reads
// "Novi Sad → Vranje", is not a number, and is left alone.
//
// Why the countable values ship hidden
// ------------------------------------
// The final value has to be in the server-rendered HTML or a visitor without
// JavaScript loses it. But the earliest a client component can touch that HTML
// is hydration, measured here at 196–286ms after first paint — long enough that
// "50.000+" is painted for a dozen frames before snapping to 0 and counting
// back up, which reads as a glitch rather than an effect.
//
// So the countable values carry visibility:hidden from the server and this
// component reveals them: instantly at their final value under reduced motion,
// or zeroed and counting otherwise. The <noscript> block puts them back for a
// visitor with scripting off, who never reaches this component at all.

gsap.registerPlugin(ScrollTrigger);

export type HeroCounter = {
  /** Verbatim from §1 — what the server renders and what a static page shows. */
  value: string;
  label: string;
  /** Present only when the value is a number worth counting to. */
  countTo?: number;
  suffix?: string;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const COUNT_SECONDS = 1.6;
const COUNT_EASE = "power2.out";

// Used both as the ScrollTrigger start and as the on-load in-view test, so a
// strip that is already visible and one that has to be scrolled to begin at the
// same place.
const COUNT_START = "top 95%";
const IN_VIEW_FRACTION = 0.95;

const COUNTER_ATTR = "data-hero-counter";

// Serbian thousands separator is a dot. Done by hand rather than through Intl
// so the server and the client can never disagree about the format.
const formatNumber = (value: number) =>
  Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

// GSAP's own guard: useLayoutEffect on the client so the reveal lands in the
// same commit as hydration, useEffect on the server where it is a no-op.
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroCounters({ counters }: { counters: HeroCounter[] }) {
  const listRef = useRef<HTMLDListElement>(null);
  const valueRefs = useRef<(HTMLElement | null)[]>([]);
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);

  useIsomorphicLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const countable = counters
      .map((counter, index) => ({ counter, element: valueRefs.current[index] }))
      .filter(
        (entry): entry is { counter: HeroCounter; element: HTMLElement } =>
          entry.counter.countTo !== undefined && entry.element !== null,
      );

    // Read the query here, not from the hook. useSyncExternalStore reports
    // false on the server and therefore on the first client commit too, and
    // this is a layout effect — by the time the real value arrived the DOM
    // would already have been written. prefersReducedMotion stays in the
    // dependency list so toggling the OS setting still re-runs this.
    if (window.matchMedia(REDUCED_MOTION_QUERY).matches) {
      countable.forEach(({ element }) => {
        element.style.visibility = "visible";
      });
      return;
    }

    const context = gsap.context(() => {
      // On a normal load the strip is already on screen, so the count runs at
      // once. A short viewport that pushes it under the fold waits for scroll —
      // which is what §1 asks for — and stays hidden until then.
      const startsOnScreen =
        list.getBoundingClientRect().top < window.innerHeight * IN_VIEW_FRACTION;

      const scrollTrigger = startsOnScreen
        ? undefined
        : { trigger: list, start: COUNT_START, once: true };

      countable.forEach(({ counter, element }) => {
        const state = { value: 0 };
        const suffix = counter.suffix ?? "";

        const write = () => {
          element.textContent = formatNumber(state.value) + suffix;
          element.style.visibility = "visible";
        };

        if (startsOnScreen) write();

        gsap.fromTo(
          state,
          { value: 0 },
          {
            value: counter.countTo,
            duration: COUNT_SECONDS,
            ease: COUNT_EASE,
            immediateRender: false,
            onStart: write,
            onUpdate: write,
            scrollTrigger,
          },
        );
      });
    }, list);

    return () => {
      context.revert();
      // revert() undoes what GSAP set, but textContent written in onUpdate is
      // not part of that — put the copy back by hand, visible either way.
      countable.forEach(({ counter, element }) => {
        element.textContent = counter.value;
        element.style.visibility = "visible";
      });
    };
  }, [counters, prefersReducedMotion]);

  return (
    <>
      <dl
        ref={listRef}
        className="mt-14 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-cream/20 pt-8 sm:grid-cols-3"
      >
        {counters.map((counter, index) => {
          const countable = counter.countTo !== undefined;
          return (
            <div key={counter.label}>
              <dt
                ref={(element) => {
                  valueRefs.current[index] = element;
                }}
                {...(countable ? { [COUNTER_ATTR]: "" } : {})}
                style={countable ? { visibility: "hidden" } : undefined}
                className="font-display text-2xl leading-tight font-semibold tabular-nums text-brand md:text-3xl"
              >
                {counter.value}
              </dt>
              <dd className="mt-1 text-sm text-cream/75">{counter.label}</dd>
            </div>
          );
        })}
      </dl>

      {/* Scripting off: nothing below ever runs, so hand the numbers back. */}
      <noscript>
        <style>{`[${COUNTER_ATTR}]{visibility:visible!important}`}</style>
      </noscript>
    </>
  );
}
