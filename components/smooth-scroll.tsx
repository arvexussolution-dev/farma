"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// Lenis needs its own stylesheet: `html.lenis, html.lenis body { height: auto }`
// overrides the h-full / min-h-full utilities on <html> and <body> in layout.tsx,
// which would otherwise clamp the scroll container. External package stylesheets
// may be imported from any component in app/ (next/dist/docs § External stylesheets).
import "lenis/dist/lenis.css";

// Every scroll animation on this site hangs off this one ScrollTrigger instance.
gsap.registerPlugin(ScrollTrigger);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// GSAP's own defaults, restored on teardown.
const LAG_SMOOTHING_THRESHOLD = 500;
const LAG_SMOOTHING_ADJUSTED = 33;

/**
 * Global smooth scroll. Renders nothing — it only owns the Lenis instance and
 * keeps ScrollTrigger in sync with it.
 *
 * Under prefers-reduced-motion Lenis is never instantiated: the browser's own
 * scrolling stays untouched and ScrollTrigger falls back to native scroll
 * events. The media query is subscribed to rather than read once, so toggling
 * the OS setting starts or stops smooth scroll without a reload.
 */
export function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia(REDUCED_MOTION_QUERY);

    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;

    const start = () => {
      if (lenis) return;

      lenis = new Lenis();
      lenis.on("scroll", ScrollTrigger.update);

      // One clock for both libraries — GSAP's ticker drives Lenis, so a scrubbed
      // animation and the scroll position cannot drift apart by a frame.
      const instance = lenis;
      raf = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    };

    const stop = () => {
      if (!lenis) return;

      if (raf) gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(LAG_SMOOTHING_THRESHOLD, LAG_SMOOTHING_ADJUSTED);
      lenis.destroy();

      lenis = null;
      raf = null;
    };

    const sync = () => (query.matches ? stop() : start());

    sync();
    query.addEventListener("change", sync);

    return () => {
      query.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return null;
}
