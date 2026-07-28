"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

// Fields, placeholders and options: docs/lace-sadrzaj-seo.md §9.
//
// Visually complete, does not submit. When submission is wired up it needs the
// three §9 messages:
//   success:    "Hvala. Vaš upit je primljen — javljamo se u najkraćem roku."
//   error:      "Slanje nije uspelo. Pozovite nas na 060 463 1539 ili pokušajte ponovo."
//   phone validation: "Unesite broj telefona na koji možemo da vas dobijemo."
//
// TODO: [POTVRDITI] — consent checkbox for data processing (ZZPL). §9 makes it
// conditional on the client confirming whether a privacy policy exists, so it
// is not rendered yet.

const FREQUENCIES = [
  "Jednokratno",
  "Nedeljno",
  "Dva puta nedeljno",
  "Mesečno",
  "Dogovorno",
];

const FIELD_CLASS =
  "h-12 rounded-lg border-border-strong bg-cream text-base placeholder:text-muted-text/70";

export function KontaktForma() {
  return (
    <form
      className="flex flex-col gap-5"
      // No action/onSubmit yet — the form is a static skeleton.
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="flex flex-col gap-2">
        <Label htmlFor="naziv" className="text-sm text-text">
          Ime i prezime / naziv firme
        </Label>
        <Input
          id="naziv"
          name="naziv"
          type="text"
          required
          autoComplete="organization"
          placeholder="Npr. Pekara Klas d.o.o."
          className={FIELD_CLASS}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="telefon" className="text-sm text-text">
          Telefon
        </Label>
        <Input
          id="telefon"
          name="telefon"
          type="tel"
          required
          autoComplete="tel"
          placeholder="06X XXX XXXX"
          className={FIELD_CLASS}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email" className="text-sm text-text">
          E-mail
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="vasa@adresa.rs"
          className={FIELD_CLASS}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="mesto" className="text-sm text-text">
          Mesto isporuke
        </Label>
        <Input
          id="mesto"
          name="mesto"
          type="text"
          required
          autoComplete="address-level2"
          placeholder="Grad ili opština"
          className={FIELD_CLASS}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="kolicina" className="text-sm text-text">
          Potrebna količina
        </Label>
        <Input
          id="kolicina"
          name="kolicina"
          type="text"
          required
          placeholder="Npr. 5.000 komada nedeljno"
          className={FIELD_CLASS}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="ucestalost" className="text-sm text-text">
          Učestalost isporuke
        </Label>
        <Select name="ucestalost" required>
          <SelectTrigger
            id="ucestalost"
            className="h-12 w-full rounded-lg border-border-strong bg-cream text-base data-[size=default]:h-12"
          >
            <SelectValue placeholder="Izaberite učestalost" />
          </SelectTrigger>
          <SelectContent>
            {FREQUENCIES.map((frequency) => (
              <SelectItem key={frequency} value={frequency}>
                {frequency}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="poruka" className="text-sm text-text">
          Poruka
        </Label>
        <Textarea
          id="poruka"
          name="poruka"
          rows={4}
          placeholder="Dodatne informacije o saradnji"
          className="min-h-28 rounded-lg border-border-strong bg-cream text-base placeholder:text-muted-text/70"
        />
      </div>

      {/* Honeypot — §9 requires it. Hidden from sight, from screen readers and
          from the tab order; only a bot fills it in. */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor="adresa-firme">Ne popunjavajte ovo polje</label>
        <input
          id="adresa-firme"
          name="adresa-firme"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <Button type="submit" className="mt-2 h-12 w-full px-6 text-base">
        Zatražite ponudu
      </Button>
    </form>
  );
}
