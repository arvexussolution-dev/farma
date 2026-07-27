// TEMPORARY verification page — design tokens + font diacritics.
// Replaced by the real single-page layout once tokens are signed off.

const DIACRITICS = "č ć š ž đ Č Ć Š Ž Đ";

const TOKENS = [
  { name: "--color-forest", hex: "#004518", swatch: "bg-forest", label: "text-cream" },
  { name: "--color-forest-deep", hex: "#002F10", swatch: "bg-forest-deep", label: "text-cream" },
  { name: "--color-cream", hex: "#FAF7F0", swatch: "bg-cream", label: "text-text" },
  { name: "--color-surface", hex: "#F2EDE3", swatch: "bg-surface", label: "text-text" },
  { name: "--color-border", hex: "#E3DACB", swatch: "bg-border", label: "text-text" },
  { name: "--color-text", hex: "#14180F", swatch: "bg-text", label: "text-cream" },
  { name: "--color-muted", hex: "#5A5A4E", swatch: "bg-muted", label: "text-cream" },
  { name: "--color-accent", hex: "#F78B0D", swatch: "bg-accent", label: "text-text" },
  { name: "--color-accent-text", hex: "#A35A06", swatch: "bg-accent-text", label: "text-cream" },
];

export default function Home() {
  return (
    <main className="flex-1 bg-cream px-6 py-16 text-text sm:px-12">
      <div className="mx-auto flex max-w-5xl flex-col gap-16">
        <section className="flex flex-col gap-6">
          <h1 className="font-display text-5xl leading-tight tracking-tight sm:text-6xl">
            Živinarska farma Laće — čćšžđ ČĆŠŽĐ
          </h1>
          <p className="font-body max-w-2xl text-lg leading-relaxed text-muted">
            Pasus u Manrope sa dijakriticima čćšžđ ČĆŠŽĐ i brojevima 0123456789.
            Đevđelija, Šabac, Čačak, Žitište, Ćuprija — provera svih pet slova u
            reči, ne samo izolovano.
          </p>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-3xl">Dijakritici — poređenje fontova</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-body text-sm uppercase tracking-widest text-muted">
                Fraunces (display)
              </p>
              <p className="font-display mt-3 text-4xl">{DIACRITICS}</p>
              <p className="font-display mt-2 text-4xl">0123456789</p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-body text-sm uppercase tracking-widest text-muted">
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
                  <span className="font-body text-xs text-muted">{token.hex}</span>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className="font-display text-3xl">Narandžasta — popuna vs. tekst</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-body text-sm uppercase tracking-widest text-muted">
                Popuna — <code>--color-accent</code>
              </p>
              <p className="font-body mt-4 inline-block rounded-md bg-accent px-5 py-3 text-text">
                Zatražite ponudu
              </p>
              <p className="font-body mt-4 text-sm text-muted">
                Pozadina dugmeta, ikonice, grafika. Tekst preko nje je
                <code> --color-text</code>, nikad belo.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-surface p-6">
              <p className="font-body text-sm uppercase tracking-widest text-muted">
                Tekst — <code>--color-accent-text</code>
              </p>
              <p className="font-body mt-4 text-2xl text-accent-text">
                Narandžasti tekst na krem podlozi
              </p>
              <p className="font-body mt-4 text-sm text-muted">
                Za narandžasti tekst i linkove na svetloj podlozi.
                <code> --color-accent</code> ovde pada WCAG AA.
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
