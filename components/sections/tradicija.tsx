import Image from "next/image";

import { CONTAINER, SECTION_PADDING } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §6.

export function Tradicija() {
  return (
    <section id="tradicija" className={`bg-cream ${SECTION_PADDING}`}>
      <div className={CONTAINER}>
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="font-display text-3xl leading-tight font-semibold text-balance text-text md:text-5xl">
              Dvadeset godina porodičnog iskustva u živinarstvu
            </h2>
            <p className="mt-6 text-base leading-relaxed text-muted-text md:text-lg">
              Živinarska farma Laće nastavlja porodično znanje i iskustvo u
              uzgoju živine koje traje više od 20 godina.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-text">
              Danas tu tradiciju razvijamo kroz veći kapacitet, pažljivije
              organizovan proces, novu opremu i odgovoran odnos prema svakom
              kupcu. Iza proizvodnje stoji tim ljudi koji svakodnevno vodi
              računa o farmama, kvalitetu, pakovanju i isporuci.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-text">
              Za nas je važno da svaki kupac zna odakle proizvod dolazi i da
              može da računa na stabilnu saradnju.
            </p>
          </div>

          <Image
            src="/img/silosi-hrane.webp"
            alt="Silosi za hranu pored proizvodnog objekta farme u Tešici"
            width={2400}
            height={1800}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-auto w-full rounded-xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}
