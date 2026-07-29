import Image from "next/image";

import {
  KvalitetCards,
  type KvalitetCard,
} from "@/components/sections/kvalitet-cards";
import { CONTAINER, SECTION_PADDING } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §3.
// KvalitetCards renders the three cards and staggers them in on scroll.

const CARDS: KvalitetCard[] = [
  {
    title: "Higijena i održavanje",
    text: "Redovno čišćenje i održavanje objekata kao stalan deo rada, ne kao povremena akcija.",
  },
  {
    title: "Kontrolisana ishrana",
    text: "Hrana se pažljivo bira i skladišti u namenskim prostorima, odvojeno od proizvodnje.",
  },
  {
    title: "Solarna energija",
    text: "Deo potreba farme pokrivamo solarnim panelima — stabilnije funkcionisanje i manji otisak.",
  },
];

export function Kvalitet() {
  return (
    <section id="kvalitet" className={`bg-surface ${SECTION_PADDING}`}>
      <div className={CONTAINER}>
        <h2 className="max-w-3xl font-display text-3xl leading-tight font-semibold text-balance text-text md:text-5xl">
          Zašto se kvalitet vidi u sistemu rada
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-text md:text-lg">
          Dobar proizvod dolazi iz dobrog sistema. Na farmama u Tešici posebnu
          pažnju posvećujemo higijeni, redovnom održavanju prostora, kvalitetnoj
          ishrani i svakodnevnoj nezi grla.
        </p>

        <Image
          src="/img/pakerna-hala.webp"
          alt="Pakerna hala živinarske farme Laće u Tešici, unutrašnji pogled"
          width={1448}
          height={1086}
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="mt-12 aspect-[16/9] h-auto w-full rounded-xl object-cover"
        />

        <KvalitetCards cards={CARDS} />

        <p className="mt-12 max-w-2xl font-display text-xl leading-snug text-balance text-text md:text-2xl">
          Cilj nam nije samo da jaja proizvedemo, već da ih sačuvamo u uslovima
          koji čuvaju svežinu do trenutka isporuke.
        </p>
      </div>
    </section>
  );
}
