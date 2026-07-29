"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useMediaQuery } from "@/lib/use-media-query";

// The three quality cards. Copy lives in components/sections/kvalitet.tsx,
// which owns it; this file only adds the reveal.
//
// The cards are in the server-rendered markup at full opacity — GSAP only ever
// hides them to animate them back in. Without JavaScript, or under
// prefers-reduced-motion, they simply stand there.

gsap.registerPlugin(ScrollTrigger);

export type KvalitetCard = {
  title: string;
  text: string;
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const REVEAL_SECONDS = 0.5;
const REVEAL_EASE = "power2.out";
const REVEAL_SHIFT = 24; // px, transform only
const REVEAL_STAGGER = 0.1;

// Fires when the list is a little above the fold, so the cards are already
// settled by the time they are properly in view.
const REVEAL_START = "top 85%";

export function KvalitetCards({ cards }: { cards: KvalitetCard[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const list = listRef.current;
    if (!list) return;

    // Already on screen when this runs: leave it alone. Hiding it first and
    // fading it back in would read as a flash, not a reveal.
    if (list.getBoundingClientRect().top < window.innerHeight * 0.85) return;

    const context = gsap.context(() => {
      gsap.from(gsap.utils.toArray<HTMLElement>("li", list), {
        opacity: 0,
        y: REVEAL_SHIFT,
        duration: REVEAL_SECONDS,
        ease: REVEAL_EASE,
        stagger: REVEAL_STAGGER,
        scrollTrigger: { trigger: list, start: REVEAL_START, once: true },
      });
    }, list);

    return () => context.revert();
  }, [prefersReducedMotion]);

  return (
    <ul
      ref={listRef}
      className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3"
    >
      {cards.map((card) => (
        <li key={card.title} className="flex">
          <Card className="w-full bg-cream py-6">
            <CardHeader className="px-6">
              <h3 className="font-display text-xl leading-snug font-semibold text-text">
                {card.title}
              </h3>
            </CardHeader>
            <CardContent className="px-6">
              <p className="text-base leading-relaxed text-muted-text">
                {card.text}
              </p>
            </CardContent>
          </Card>
        </li>
      ))}
    </ul>
  );
}
