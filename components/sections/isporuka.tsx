import Image from "next/image";

import { Button } from "@/components/ui/button";
import { CONTAINER, SECTION_PADDING } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §5.

const CITIES = [
  "Novi Sad",
  "Beograd",
  "Kragujevac",
  "Kruševac",
  "Aleksinac",
  "Tešica (farma)",
  "Niš",
  "Leskovac",
  "Vranje",
];

export function Isporuka() {
  return (
    <section id="isporuka" className={`bg-forest ${SECTION_PADDING}`}>
      <div className={CONTAINER}>
        <h2 className="max-w-3xl font-display text-3xl leading-tight font-semibold text-balance text-cream md:text-5xl">
          Isporuka jaja širom Srbije
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 md:text-lg">
          Iz Tešice, u blizini Aleksinca, organizujemo isporuke na široj
          teritoriji Srbije — od Novog Sada, preko centralne Srbije, do Vranja i
          juga zemlje.
        </p>

        {/* TODO: replace with the animated SVG map of Serbia — cities light up
            on scroll (GSAP ScrollTrigger, with a static all-lit fallback under
            prefers-reduced-motion). */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-[3fr_2fr] md:gap-12">
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-xl border-2 border-dashed border-cream/40 md:aspect-[16/10]">
            <p className="px-6 text-center text-sm text-cream/60">
              Mapa isporuke — u pripremi
            </p>
          </div>

          <div>
            <h3 className="font-display text-xl leading-snug font-semibold text-cream md:text-2xl">
              Gradovi koje pokrivamo
            </h3>
            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-2">
              {CITIES.map((city) => (
                <li
                  key={city}
                  className="rounded-lg bg-cream/10 px-3 py-1.5 text-sm text-cream/90"
                >
                  {city === "Tešica (farma)" ? <strong>{city}</strong> : city}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-base leading-relaxed text-cream/85">
              Za redovne kupce i veće količine dogovaramo dinamiku isporuke
              prema realnim potrebama i lokaciji.
            </p>
          </div>
        </div>

        <Image
          src="/img/utovarivac.webp"
          alt="Teleskopski utovarivač ispred hangara sa hranom na farmi u Tešici"
          width={2400}
          height={1800}
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="mt-12 aspect-[16/9] h-auto w-full rounded-xl object-cover"
        />

        <Button asChild className="mt-10 h-12 w-full px-6 text-base sm:w-auto">
          <a href="#kontakt">Proverite isporuku za vašu lokaciju</a>
        </Button>
      </div>
    </section>
  );
}
