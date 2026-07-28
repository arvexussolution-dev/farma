import Image from "next/image";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { CONTAINER, SECTION_PADDING } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §3.

const CARDS = [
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

        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CARDS.map((card) => (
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

        <p className="mt-12 max-w-2xl font-display text-xl leading-snug text-balance text-text md:text-2xl">
          Cilj nam nije samo da jaja proizvedemo, već da ih sačuvamo u uslovima
          koji čuvaju svežinu do trenutka isporuke.
        </p>
      </div>
    </section>
  );
}
