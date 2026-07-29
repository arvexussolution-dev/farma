import Image from "next/image";
import { Phone } from "lucide-react";

import {
  HeroCounters,
  type HeroCounter,
} from "@/components/sections/hero-counters";
import { HeroFrames } from "@/components/sections/hero-frames";
import { Button } from "@/components/ui/button";
import { CONTAINER, PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §1.
//
// Layers, back to front: the poster still (-z-30), the scrubbed frame canvas
// (-z-20, drawn by HeroFrames), the darkening overlay (-z-10), then the copy.
// The poster is not decoration — it is the fallback the canvas fades in over,
// and the only thing shown below 768px, under reduced motion, or if the frame
// sequence fails to preload. The overlay sits above the canvas so the headline
// and the CTAs hold the same contrast through every frame of the scrub.

// §1 calls this "traka sa brojevima (counters na scroll)". value is the copy
// verbatim and what a static page shows; countTo drives the count where the
// value is a number. "Novi Sad → Vranje" is not, so it only arrives.
const COUNTERS: HeroCounter[] = [
  {
    value: "50.000+",
    label: "grla u proizvodnom sistemu",
    countTo: 50000,
    suffix: "+",
  },
  {
    value: "20+",
    label: "godina porodičnog iskustva",
    countTo: 20,
    suffix: "+",
  },
  { value: "Novi Sad → Vranje", label: "područje isporuke" },
];

export function Hero() {
  return (
    // 92svh below 768px leaves a sliver of the next section showing as a scroll
    // hint. From 768px up the hero is pinned and scrubbed, and that same sliver
    // would both sit there for three screens of scrolling and shift by its own
    // height when the pin spacer is inserted — 0.08 of CLS. Full height there.
    <section className="relative isolate flex min-h-[92svh] flex-col justify-end overflow-hidden bg-forest-deep md:min-h-svh">
      <Image
        src="/img/hala-solarni-paneli.webp"
        alt="Solarni paneli na objektu farme u Tešici"
        width={2400}
        height={1800}
        sizes="100vw"
        preload
        className="absolute inset-0 -z-30 h-full w-full object-cover"
      />
      <HeroFrames />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-forest-deep/75"
      />

      <div className={`${CONTAINER} pt-32 pb-14 md:pt-40 md:pb-20`}>
        <h1 className="max-w-4xl font-display text-4xl leading-[1.08] font-semibold text-balance text-cream sm:text-5xl md:text-6xl lg:text-7xl">
          Sveža jaja iz pažljivo vođene proizvodnje
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg">
          Porodična živinarska farma iz Tešice kod Aleksinca. Od prijema
          jednodnevnih pilića do isporuke na vašu adresu — svaki korak vodimo
          sami.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            asChild
            className="h-12 w-full px-6 text-base sm:w-auto"
          >
            <a href="#kontakt">Zatražite ponudu za redovnu isporuku</a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-12 w-full border-cream/60 bg-transparent px-6 text-base text-cream hover:bg-cream/10 hover:text-cream sm:w-auto"
          >
            <a href={`tel:${PHONE_TEL}`}>
              <Phone aria-hidden="true" />
              Pozovite: {PHONE_DISPLAY}
            </a>
          </Button>
        </div>

        <HeroCounters counters={COUNTERS} />

        <p className="mt-10 text-sm text-cream/60 italic">
          Pomerite nadole — od pilića do vašeg magacina
        </p>
      </div>
    </section>
  );
}
