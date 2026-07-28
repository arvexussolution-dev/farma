import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { CONTAINER, PHONE_DISPLAY, PHONE_TEL, SECTION_PADDING } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §8 — all eight questions are confirmed and
// published. The ninth ("Koji je minimalni iznos porudžbine?") was dropped from
// the source: there is no defined minimum, so there is nothing to state.
//
// FAQPage JSON-LD, when it is added, is generated from all eight.
//
// Radix renders each AccordionTrigger inside an <h3>, so the h2 -> h3 order
// holds without extra markup.

const PhoneLink = () => (
  <a href={`tel:${PHONE_TEL}`} className="text-brand-text">
    {PHONE_DISPLAY}
  </a>
);

export function Faq() {
  return (
    <section id="faq" className={`bg-cream ${SECTION_PADDING}`}>
      <div className={CONTAINER}>
        <h2 className="max-w-3xl font-display text-3xl leading-tight font-semibold text-balance text-text md:text-5xl">
          Česta pitanja o isporuci i saradnji
        </h2>

        <Accordion
          type="single"
          collapsible
          className="mt-12 max-w-3xl border-t border-border"
        >
          <AccordionItem value="lokacija">
            <AccordionTrigger className="py-5 font-display text-base md:text-lg">
              Da li isporučujete jaja na moju lokaciju?
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-text">
              <p>
                Isporuke organizujemo na široj teritoriji Srbije, od Novog Sada
                do Vranja. Za konkretnu lokaciju i količine kontaktirajte nas na{" "}
                <PhoneLink /> ili putem forme.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="porudzbina">
            <AccordionTrigger className="py-5 font-display text-base md:text-lg">
              Kako mogu da naručim jaja?
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-text">
              <p>
                Pozovite nas ili pošaljite upit putem forme. Nakon toga
                dogovaramo količine, pakovanje i dinamiku isporuke.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="redovna-isporuka">
            <AccordionTrigger className="py-5 font-display text-base md:text-lg">
              Da li je moguća redovna isporuka?
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-text">
              <p>
                Da. Za poslovne kupce dogovaramo kontinuiranu isporuku prema
                potrebama i lokaciji.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="cuvanje">
            <AccordionTrigger className="py-5 font-display text-base md:text-lg">
              Kako čuvate jaja pre isporuke?
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-text">
              <p>
                Nakon pakovanja jaja se čuvaju u hladnjači i pripremaju za
                otpremu, uz internu proveru pre isporuke.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="pakovanja">
            <AccordionTrigger className="py-5 font-display text-base md:text-lg">
              Koja pakovanja su dostupna?
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-text">
              <p>
                Pakovanja i raspoložive količine definišu se prema aktuelnoj
                ponudi i potrebama kupca.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="lokacija-farme">
            <AccordionTrigger className="py-5 font-display text-base md:text-lg">
              Gde se nalazi farma?
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-text">
              <p>
                U Tešici kod Aleksinca, Vuka Karadžića bb, 18212 Tešica,
                Nišavski okrug.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="poslovni-kupci">
            <AccordionTrigger className="py-5 font-display text-base md:text-lg">
              Da li radite sa prodavnicama, pekarama i ugostiteljima?
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-text">
              <p>
                Da, sarađujemo sa prodavnicama, pekarama i ugostiteljima. Za
                uslove veleprodaje javite se na <PhoneLink />.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="rok-odgovora">
            <AccordionTrigger className="py-5 font-display text-base md:text-lg">
              Koliko brzo dobijam odgovor na upit?
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-text">
              <p>Na upite odgovaramo u roku od 24 sata.</p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
