"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { CONTAINER } from "@/lib/site";
import { useMediaQuery } from "@/lib/use-media-query";

// The five process steps. Copy and alt text live in components/sections/proces.tsx,
// which owns them; this file only decides how they are laid out and animated.
//
// Three presentations, chosen at runtime:
//   pinned  — 768px and up with motion allowed: the stage holds for five
//             screens of scrolling and the steps swap one at a time
//   reveal  — below 768px: an ordinary stacked list, each item fading in
//   static  — prefers-reduced-motion: the same stacked list, no animation
//
// Both media queries report false on the server, so the stacked list is what
// gets rendered without JavaScript and what a phone gets on first paint.

gsap.registerPlugin(ScrollTrigger);

export type ProcesStep = {
  number: string;
  title: string;
  text: string;
  src: string;
  alt: string;
  width: number;
  height: number;
};

const DESKTOP_QUERY = "(min-width: 768px)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

// Pinned sections refresh top-down; the hero above this one holds 1.
const PIN_REFRESH_PRIORITY = 0;

const TRANSITION_SECONDS = 0.5;
const TRANSITION_EASE = "power2.out";
const TRANSITION_SHIFT = 24; // px, transform only

export function ProcesSteps({ steps }: { steps: ProcesStep[] }) {
  const isDesktop = useMediaQuery(DESKTOP_QUERY);
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);

  if (isDesktop && !prefersReducedMotion) {
    return <PinnedSteps steps={steps} />;
  }

  return <StackedSteps steps={steps} animate={!prefersReducedMotion} />;
}

function PinnedSteps({ steps }: { steps: ProcesStep[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const textRefs = useRef<(HTMLLIElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // The rendered index drives the indicator; the ref is what the scroll
  // callback compares against, so it never reads a stale render.
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const context = gsap.context(() => {
      const texts = textRefs.current;
      const images = imageRefs.current;

      // Step one is on; the rest wait one shift below, hidden from the
      // accessibility tree too (autoAlpha sets visibility, not just opacity).
      gsap.set([texts[0], images[0]], { autoAlpha: 1, y: 0 });
      gsap.set(texts.slice(1), { autoAlpha: 0, y: TRANSITION_SHIFT });
      gsap.set(images.slice(1), { autoAlpha: 0 });

      const goTo = (index: number, direction: number) => {
        const previous = activeRef.current;
        activeRef.current = index;
        setActive(index);

        // Text: the old step leaves against the scroll direction, the new one
        // arrives from the side the scroll came from.
        gsap.to(texts[previous], {
          autoAlpha: 0,
          y: -TRANSITION_SHIFT * direction,
          duration: TRANSITION_SECONDS,
          ease: TRANSITION_EASE,
          overwrite: true,
        });
        gsap.fromTo(
          texts[index],
          { autoAlpha: 0, y: TRANSITION_SHIFT * direction },
          {
            autoAlpha: 1,
            y: 0,
            duration: TRANSITION_SECONDS,
            ease: TRANSITION_EASE,
            overwrite: true,
          },
        );

        // Images hold their position and only cross-fade.
        gsap.to(images[previous], {
          autoAlpha: 0,
          duration: TRANSITION_SECONDS,
          ease: TRANSITION_EASE,
          overwrite: true,
        });
        gsap.to(images[index], {
          autoAlpha: 1,
          duration: TRANSITION_SECONDS,
          ease: TRANSITION_EASE,
          overwrite: true,
        });
      };

      ScrollTrigger.create({
        trigger: stage,
        start: "top top",
        // One viewport of scrolling per step.
        end: () => `+=${window.innerHeight * steps.length}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        // Second pinned section on the page, so it re-measures after the hero
        // has re-applied its pin — see PIN_REFRESH_PRIORITY in hero-frames.tsx.
        // 0 is the default, stated here so the ordering is visible from both
        // ends; sections added below this one go negative.
        refreshPriority: PIN_REFRESH_PRIORITY,
        onUpdate: (self) => {
          const index = Math.min(
            steps.length - 1,
            Math.floor(self.progress * steps.length),
          );
          if (index === activeRef.current) return;
          goTo(index, index > activeRef.current ? 1 : -1);
        },
      });
    }, stage);

    return () => context.revert();
  }, [steps.length]);

  return (
    <div ref={stageRef} className="flex h-svh items-center">
      <div className={CONTAINER}>
        <div className="grid grid-cols-2 items-center gap-14">
          {/* Every step sits in the same grid cell, so the column is as tall as
              the tallest one and nothing reflows when they swap. */}
          <ol className="grid">
            {steps.map((step, index) => (
              <li
                key={step.number}
                ref={(element) => {
                  textRefs.current[index] = element;
                }}
                className="col-start-1 row-start-1"
              >
                <p className="font-display text-5xl leading-none font-semibold text-brand-text md:text-6xl">
                  {step.number}
                </p>
                <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-text md:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-muted-text">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="grid">
            {steps.map((step, index) => (
              <div
                key={step.src}
                ref={(element) => {
                  imageRefs.current[index] = element;
                }}
                className="col-start-1 row-start-1 aspect-[4/3] overflow-hidden rounded-xl"
              >
                <Image
                  src={step.src}
                  alt={step.alt}
                  width={step.width}
                  height={step.height}
                  sizes="50vw"
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* The step number above already says where we are, so the bars are
            decoration and stay out of the accessibility tree. */}
        <div aria-hidden="true" className="mt-12 flex items-center gap-2">
          {steps.map((step, index) => (
            <span
              key={step.number}
              className={`h-1 w-12 rounded-full transition-colors duration-300 motion-reduce:transition-none ${
                index === active ? "bg-brand" : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StackedSteps({
  steps,
  animate,
}: {
  steps: ProcesStep[];
  animate: boolean;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (!animate) return;
    const list = listRef.current;
    if (!list) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("li", list).forEach((item) => {
        // Anything already on screen when this runs is left alone — fading it
        // out first and back in would be a flash, not a reveal.
        if (item.getBoundingClientRect().top < window.innerHeight * 0.85) return;

        gsap.from(item, {
          opacity: 0,
          y: TRANSITION_SHIFT,
          duration: TRANSITION_SECONDS,
          ease: TRANSITION_EASE,
          scrollTrigger: { trigger: item, start: "top 85%", once: true },
        });
      });
    }, list);

    return () => context.revert();
  }, [animate]);

  return (
    <div className={CONTAINER}>
      <ol ref={listRef} className="mt-16 flex flex-col gap-16 md:gap-24">
        {steps.map((step, index) => (
          <li
            key={step.number}
            className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14"
          >
            <div className={index % 2 === 1 ? "md:order-2" : undefined}>
              <Image
                src={step.src}
                alt={step.alt}
                width={step.width}
                height={step.height}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="h-auto w-full rounded-xl object-cover"
              />
            </div>
            <div className={index % 2 === 1 ? "md:order-1" : undefined}>
              <p className="font-display text-5xl leading-none font-semibold text-brand-text md:text-6xl">
                {step.number}
              </p>
              <h3 className="mt-4 font-display text-2xl leading-snug font-semibold text-text md:text-3xl">
                {step.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-text">
                {step.text}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
