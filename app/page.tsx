// TEMPORARY verification page — design tokens + font diacritics.
// Replaced by the real single-page layout once tokens are signed off.

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const DIACRITICS = "č ć š ž đ Č Ć Š Ž Đ";

const TOKENS = [
  { name: "--color-forest", hex: "#004518", swatch: "bg-forest", label: "text-cream" },
  { name: "--color-forest-deep", hex: "#002F10", swatch: "bg-forest-deep", label: "text-cream" },
  { name: "--color-cream", hex: "#FAF7F0", swatch: "bg-cream", label: "text-text" },
  { name: "--color-surface", hex: "#F2EDE3", swatch: "bg-surface", label: "text-text" },
  { name: "--color-border", hex: "#E3DACB", swatch: "bg-border", label: "text-text" },
  { name: "--color-border-strong", hex: "#8F8577", swatch: "bg-border-strong", label: "text-cream" },
  { name: "--color-text", hex: "#14180F", swatch: "bg-text", label: "text-cream" },
  { name: "--color-muted-text", hex: "#5A5A4E", swatch: "bg-muted-text", label: "text-cream" },
  { name: "--color-brand", hex: "#F78B0D", swatch: "bg-brand", label: "text-text" },
  { name: "--color-brand-text", hex: "#A35A06", swatch: "bg-brand-text", label: "text-cream" },
];

export default function Home() {
  return (
    <main className="flex-1 bg-cream px-6 py-16 text-text sm:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-16">
        <section className="flex flex-col gap-6">
          <h1 className="font-display text-5xl leading-tight tracking-tight sm:text-6xl">
            Živinarska farma Laće — čćšžđ ČĆŠŽĐ
          </h1>
          <p className="font-body max-w-2xl text-lg leading-relaxed text-muted-text">
            Pasus u Manrope sa dijakriticima čćšžđ ČĆŠŽĐ i brojevima 0123456789.
            Đevđelija, Šabac, Čačak, Žitište, Ćuprija — provera svih pet slova u
            reči, ne samo izolovano.
          </p>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-3xl">Dijakritici — poređenje fontova</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-body text-sm uppercase tracking-widest text-muted-text">
                Fraunces (display)
              </p>
              <p className="font-display mt-3 text-4xl">{DIACRITICS}</p>
              <p className="font-display mt-2 text-4xl">0123456789</p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-body text-sm uppercase tracking-widest text-muted-text">
                Manrope (body)
              </p>
              <p className="font-body mt-3 text-4xl">{DIACRITICS}</p>
              <p className="font-body mt-2 text-4xl">0123456789</p>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-3xl">Paleta</h2>
          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {TOKENS.map((token) => (
              <li key={token.name} className="flex flex-col gap-3">
                <div
                  className={`${token.swatch} ${token.label} flex aspect-square items-end rounded-lg border border-border p-3`}
                >
                  <span className="font-body text-xs">{token.hex}</span>
                </div>
                <div className="flex flex-col">
                  <code className="font-body text-xs text-text">{token.name}</code>
                  <span className="font-body text-xs text-muted-text">{token.hex}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-3xl">Narandžasta — popuna vs. tekst</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-body text-sm uppercase tracking-widest text-muted-text">
                Popuna — <code>--color-brand</code>
              </p>
              <p className="font-body mt-4 inline-block rounded-md bg-brand px-5 py-3 text-text">
                Zatražite ponudu
              </p>
              <p className="font-body mt-4 text-sm text-muted-text">
                Pozadina dugmeta, ikonice, grafika. Tekst preko nje je
                <code> --color-text</code>, nikad belo.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-body text-sm uppercase tracking-widest text-muted-text">
                Tekst — <code>--color-brand-text</code>
              </p>
              <p className="font-body mt-4 text-2xl text-brand-text">
                Narandžasti tekst na krem podlozi
              </p>
              <p className="font-body mt-4 text-sm text-muted-text">
                Za narandžasti tekst i linkove na svetloj podlozi.
                <code> --color-brand</code> ovde pada WCAG AA.
              </p>
            </div>
          </div>
        </section>

        {/* TEMPORARY — verifies the shadcn semantic variables resolve to the
            farm palette. Delete together with the rest of this page. */}
        <section className="flex flex-col gap-6">
          <h2 className="font-display text-3xl">shadcn na farm paleti</h2>

          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg">Zatražite ponudu</Button>
            <Button size="lg" variant="secondary">
              Pogledajte asortiman
            </Button>
            <Button size="lg" variant="outline">
              Preuzmite cenovnik
            </Button>
          </div>

          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Isporuka širom Srbije</CardTitle>
              <CardDescription>
                Od Novog Sada do Vranja — čćšžđ ČĆŠŽĐ
              </CardDescription>
            </CardHeader>
            <CardContent>
              Kartica koristi <code>--card</code> i <code>--card-foreground</code>,
              a opis <code>--muted-foreground</code>.
            </CardContent>
          </Card>

          <div className="flex max-w-sm flex-col gap-2">
            <Label htmlFor="firma">Naziv firme</Label>
            <Input id="firma" name="firma" placeholder="npr. Pekara Đurđević" />
          </div>
        </section>
      </div>
    </main>
  );
}
