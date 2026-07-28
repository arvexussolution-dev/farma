import Image from "next/image";

import { CONTAINER, SECTION_PADDING } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §2. Alt text: §12.
// Later this section becomes pinned, one step per scroll beat. The static
// stacked layout below is what reduced-motion users keep seeing.

const STEPS = [
  {
    number: "01",
    title: "Prijem i uzgoj",
    text: "Odvojena farma za prijem i uzgoj jednodnevnih pilića, sa uslovima prilagođenim najosetljivijoj fazi.",
    src: "/img/prilaz-farmi.webp",
    alt: "Hala živinarske farme Laće u Tešici kod Aleksinca, spoljni pogled",
    width: 2400,
    height: 1800,
  },
  {
    number: "02",
    title: "Nega koka nosilja",
    text: "Farma koka nosilja pod svakodnevnom brigom i nadzorom, uz kontrolisanu ishranu i redovno održavanje prostora.",
    src: "/img/kompleks-farme.webp",
    alt: "Kompleks živinarske farme Laće u Tešici — proizvodni objekti, silosi i mehanizacija",
    width: 2400,
    height: 1800,
  },
  {
    number: "03",
    title: "Ishrana i skladištenje",
    text: "Hrana se pažljivo bira i čuva u za to namenjenim prostorima, odvojeno od proizvodnih objekata.",
    src: "/img/hangar-hrana.webp",
    alt: "Hangar za skladištenje hrane za živinu",
    width: 2400,
    height: 1800,
  },
  {
    number: "04",
    title: "Pakovanje i hladnjača",
    text: "Nakon prikupljanja jaja se pakuju i čuvaju u hladnjači do otpreme, uz internu kontrolu spremnosti pre transporta.",
    src: "/img/jaja-sortiranje.webp",
    alt: "Pakovanja svežih jaja spremna za otpremu",
    width: 1448,
    height: 1086,
  },
  {
    number: "05",
    title: "Isporuka",
    text: "Sopstveni vozni park, od kombija do kamiona, i rute planirane prema dogovorenoj dinamici isporuke.",
    src: "/img/vozni-park.webp",
    alt: "Kamion za isporuku jaja Živinarske farme Laće",
    width: 2400,
    height: 1800,
  },
];

export function Proces() {
  return (
    <section id="proces" className={`bg-cream ${SECTION_PADDING}`}>
      <div className={CONTAINER}>
        <h2 className="max-w-3xl font-display text-3xl leading-tight font-semibold text-balance text-text md:text-5xl">
          Kako nastaje jaje sa naše farme
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-text md:text-lg">
          Za nas proizvodnja jaja ne počinje pakovanjem. Počinje prijemom
          jednodnevnih pilića, nastavlja se kroz svakodnevnu negu i ishranu, a
          završava se tek kada jaja bezbedno stignu do kupca.
        </p>

        <ol className="mt-16 flex flex-col gap-16 md:gap-24">
          {STEPS.map((step, index) => (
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

        <Image
          src="/img/pakerna-traka.webp"
          alt="Traka za pakovanje jaja u pakernoj hali farme u Tešici"
          width={2400}
          height={1800}
          sizes="(max-width: 1152px) 100vw, 1152px"
          className="mt-16 aspect-[16/9] h-auto w-full rounded-xl object-cover md:mt-24"
        />

        <p className="mt-12 max-w-2xl font-display text-xl leading-snug text-balance text-text md:text-2xl">
          Pet faza, jedan odgovoran tim. Zato u svakom trenutku znamo gde je
          koja isporuka.
        </p>
      </div>
    </section>
  );
}
