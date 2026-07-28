import Image from "next/image";

import { CONTAINER, SECTION_PADDING } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §4. Alt text: §12 + new entries pending
// approval into §12.

export function Otprema() {
  return (
    <section id="otprema" className={`bg-cream ${SECTION_PADDING}`}>
      <div className={CONTAINER}>
        <h2 className="max-w-3xl font-display text-3xl leading-tight font-semibold text-balance text-text md:text-5xl">
          Od hladnjače do vašeg magacina
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-text md:text-lg">
          Nakon pakovanja jaja se čuvaju u hladnjači i pripremaju za otpremu.
          Pre svake isporuke sprovodimo internu proveru spremnosti proizvoda za
          transport.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Image
            src="/img/otprema-hladnjaca.webp"
            alt="Prostor za otpremu ispred hladnjače, sa paletama jaja i ambalažom"
            width={2400}
            height={1800}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-auto w-full rounded-xl object-cover"
          />
          <Image
            src="/img/hladnjaca.webp"
            alt="Hladnjača za čuvanje jaja pre isporuke"
            width={2400}
            height={1800}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="h-auto w-full rounded-xl object-cover"
          />
        </div>

        <div className="mt-14 max-w-2xl">
          <h3 className="font-display text-2xl leading-snug font-semibold text-text md:text-3xl">
            Sopstvena logistika
          </h3>
          <p className="mt-4 text-base leading-relaxed text-muted-text">
            Za distribuciju koristimo sopstveni vozni park — kombije i kamione —
            što nam omogućava bolju organizaciju ruta i veću pouzdanost u
            dogovorenim rokovima.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-text">
            Za svakodnevni rad farme na raspolaganju su nam i traktori,
            viljuškari, bager i druga mehanizacija neophodna za stabilan
            proizvodni proces.
          </p>
        </div>
      </div>
    </section>
  );
}
