import Image from "next/image";

import {
  ADDRESS_REGION,
  ADDRESS_STREET,
  BUSINESS_NAME,
  CONTAINER,
  EMAIL,
  MATICNI_BROJ,
  OPENING_HOURS,
  PHONE_DISPLAY,
  PHONE_TEL,
  PIB,
} from "@/lib/site";

// Opening hours and the company registration numbers are confirmed (§9).

export function SiteFooter() {
  return (
    <footer className="bg-forest-deep py-14 text-cream md:py-16">
      <div className={CONTAINER}>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <Image
              src="/logo.svg"
              alt={BUSINESS_NAME}
              width={990}
              height={1001}
              className="h-16 w-auto"
            />
            <p className="mt-5 font-display text-lg font-semibold">
              {BUSINESS_NAME}
            </p>
            <p className="mt-2 text-sm text-cream/70">
              Proizvodnja jaja u Tešici kod Aleksinca
            </p>
          </div>

          <address className="flex flex-col gap-3 text-sm not-italic text-cream/80">
            <span>
              {ADDRESS_STREET}
              <br />
              {ADDRESS_REGION}
            </span>
            <a href={`tel:${PHONE_TEL}`} className="font-medium text-cream">
              {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="font-medium break-all text-cream"
            >
              {EMAIL}
            </a>
            <span>
              <span className="block font-medium text-cream">Radno vreme</span>
              {OPENING_HOURS}
            </span>
          </address>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-cream/15 pt-6 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}
          </p>
          <p>
            PIB {PIB} · Matični broj {MATICNI_BROJ}
          </p>
        </div>
      </div>
    </footer>
  );
}
