// Section order lives in CLAUDE.md § Page structure.

import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Isporuka } from "@/components/sections/isporuka";
import { Kontakt } from "@/components/sections/kontakt";
import { Kvalitet } from "@/components/sections/kvalitet";
import { Otprema } from "@/components/sections/otprema";
import { Proces } from "@/components/sections/proces";
import { Recenzije } from "@/components/sections/recenzije";
import { Tradicija } from "@/components/sections/tradicija";
import { SiteFooter } from "@/components/site-footer";
import { StickyCallBar } from "@/components/sticky-call-bar";

export default function Home() {
  return (
    <>
      {/* pb-14 clears the mobile sticky call bar so it never covers the footer. */}
      <main className="flex-1 pb-14 md:pb-0">
        <Hero />
        <Proces />
        <Kvalitet />
        <Otprema />
        <Isporuka />
        <Tradicija />
        <Recenzije />
        <Faq />
        <Kontakt />
      </main>
      <SiteFooter />
      <StickyCallBar />
    </>
  );
}
