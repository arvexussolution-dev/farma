import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { KontaktForma } from "@/components/sections/kontakt-forma";
import {
  ADDRESS_REGION,
  ADDRESS_STREET,
  BUSINESS_NAME,
  CONTAINER,
  EMAIL,
  OPENING_HOURS,
  PHONE_DISPLAY,
  PHONE_TEL,
  SECTION_PADDING,
} from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §9.

export function Kontakt() {
  return (
    <section id="kontakt" className={`bg-surface ${SECTION_PADDING}`}>
      <div className={CONTAINER}>
        <h2 className="max-w-3xl font-display text-3xl leading-tight font-semibold text-balance text-text md:text-5xl">
          Zatražite ponudu za redovnu isporuku
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-text md:text-lg">
          Bilo da vam je potrebna redovna isporuka, veća količina ili više
          informacija o saradnji — javite nam se i dogovorićemo detalje.
        </p>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="font-display text-xl leading-snug font-semibold text-text md:text-2xl">
              Podaci
            </h3>

            <address className="mt-5 flex flex-col gap-4 text-base not-italic">
              <div className="flex gap-3">
                <MapPin
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-brand-text"
                />
                <span className="text-muted-text">
                  <span className="block font-medium text-text">
                    {BUSINESS_NAME}
                  </span>
                  {ADDRESS_STREET}
                  <br />
                  {ADDRESS_REGION}
                </span>
              </div>

              <div className="flex gap-3">
                <Phone
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-brand-text"
                />
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="font-medium text-brand-text"
                >
                  {PHONE_DISPLAY}
                </a>
              </div>

              <div className="flex gap-3">
                <Mail
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-brand-text"
                />
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-medium break-all text-brand-text"
                >
                  {EMAIL}
                </a>
              </div>

              <div className="flex gap-3">
                <Clock
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-brand-text"
                />
                <span className="text-muted-text">
                  <span className="block font-medium text-text">
                    Radno vreme
                  </span>
                  {OPENING_HOURS}
                </span>
              </div>
            </address>

            {/* TODO: embed the Google Maps widget pointing at Vuka Karadžića bb,
                18212 Tešica. Map imagery is never used as a site asset — only
                the widget itself belongs here. */}
            <div className="mt-8 flex aspect-[4/3] w-full items-center justify-center rounded-xl border-2 border-dashed border-border-strong">
              <p className="px-6 text-center text-sm text-muted-text">
                Google mapa — u pripremi
              </p>
            </div>
          </div>

          <div>
            <h3 className="font-display text-xl leading-snug font-semibold text-text md:text-2xl">
              Pošaljite upit
            </h3>
            <div className="mt-5">
              <KontaktForma />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
