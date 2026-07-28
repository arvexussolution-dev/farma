import { Phone } from "lucide-react";

import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/site";

// Roughly half the leads for this business arrive by phone, so the number is
// permanently reachable on mobile. Hidden from md up, where the header CTA and
// the contact section carry it instead.

export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 bg-brand pb-[env(safe-area-inset-bottom)] md:hidden">
      <a
        href={`tel:${PHONE_TEL}`}
        className="flex min-h-14 items-center justify-center gap-2.5 px-5 text-base font-semibold text-text"
      >
        <Phone aria-hidden="true" className="size-5" />
        Pozovite: {PHONE_DISPLAY}
      </a>
    </div>
  );
}
