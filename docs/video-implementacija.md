# Laće — implementacija video sekvenci

Brief za Claude Code. Četiri klipa su generisana (Kling 3.0 Turbo, iz pravih
fotografija farme) i stoje u `video-src/`. Ovaj dokument pokriva pripremu
asseta, komponentu i hero logo sloj.

`video-src/` ide u `.gitignore` — mp4 fajlovi se ne komituju.

## 0. Klipovi i šta svakom treba

| fajl | trajanje | sekcija | tretman |
|---|---|---|---|
| `01-prilaz.mp4` | 8s | hero | vidstab, pa trim |
| `02-pakerna.mp4` | 5s | pakerna hala | trim, pazi na krovnu rešetku |
| `03-hladnjaca.mp4` | 5s | hladnjača | vidstab, pa trim |
| `04-kombi.mp4` | 5s | 5 Isporuka | crop leve ivice, pa trim |

Peti klip (krupan plan jaja na traci) je generisan ali se **ne koristi** —
zamenjen je pakernom halom. Ostaje kao statična fotografija uz tekst o
klasiranju.

## 1. Priprema (ffmpeg)

Radi se nad `.mp4` fajlovima, **pre** vađenja frejmova. Stabilizacija 70
pojedinačnih slika je besmislena i spora.

Prvo proveri da ffmpeg ima vidstab — nije u svakom buildu:

```powershell
ffmpeg -hide_banner -filters | Select-String "vidstab"
```

### 1.1 Stabilizacija — samo 01 i 03

Kling je "hod" pročitao doslovno i dodao blago vertikalno ljuljanje.

```bash
ffmpeg -i video-src/01-prilaz.mp4 -vf vidstabdetect=shakiness=4:result=t.trf -f null -
ffmpeg -i video-src/01-prilaz.mp4 -vf vidstabtransform=input=t.trf:smoothing=30,unsharp=5:5:0.8 work/01-stab.mp4
```

Uzima 3–5% ivica kao rezervu. Na 1080p se ne primeti.

### 1.2 Crop leve ivice — samo 04

Kamera se pomera ulevo, pa uz levu ivicu ulazi prostor koji na izvornoj
fotografiji ne postoji i model ga izmišlja (nešto što liči na drugo vozilo).

```bash
ffmpeg -i video-src/04-kombi.mp4 -vf "crop=iw*0.90:ih:iw*0.10:0,scale=1920:1080" work/04-crop.mp4
```

Ako je pojava uža, `0.94` i `0.06`.

### 1.3 Trim — svi

Kling odluta u drugoj polovini klipa: brzina kamere se menja, a kod
scroll scruba je to vidljivo jer korisnik sam kontroliše tempo. Poslednji
frejm je onaj koji najduže stoji na ekranu, ne najkraće.

```bash
ffmpeg -i work/01-stab.mp4 -t 6 -c copy work/01-final.mp4
```

**Ne pogađaj trajanja.** Gde tačno nastupa prelom vidi se samo okom.
Predlog kao polazna tačka: 01 na 6s, 02 na 3s, 03 na 3s, 04 na 5s.
Javi korisniku trajanja i čekaj potvrdu pre vađenja frejmova.

Kod `02-pakerna` posebno gledaj drvenu krovnu rešetku — gusta mreža tankih
greda je najosetljivija struktura u projektu i prva počinje da "vri".

### 1.4 Vađenje frejmova

Cilj 60–80 frejmova po sekvenci. `fps = broj_frejmova / trajanje`.

```bash
mkdir -p public/seq/01-prilaz
ffmpeg -i work/01-final.mp4 \
  -vf "fps=12,scale=1440:-2" \
  -c:v libwebp -quality 75 -compression_level 6 \
  public/seq/01-prilaz/%04d.webp
```

Šest sekundi na 12 fps = 72 frejma. Za trosekundne klipove `fps=24`.

Posle svake sekvence proveri broj fajlova i ukupnu težinu. Ciljaj ispod
2.5 MB po sekvenci. Prvi frejm iskopiraj u `public/poster/` kao statičnu
zamenu.

## 2. Struktura

```
video-src/            ← .gitignore, izvorni mp4
work/                 ← .gitignore, međufazni fajlovi
public/
  seq/
    01-prilaz/0001.webp … 
    02-pakerna/
    03-hladnjaca/
    04-kombi/
  poster/
    01-prilaz.webp     ← prvi frejm, mobilni i reduced-motion
    …
```

Gde žive finalne sekvence u produkciji je otvorena odluka — repo ili CDN.
Četiri sekvence po nekoliko MB u Git-u znače da svaki klon vuče sve, a Git
binarne fajlove ne komprimuje. Postavi pitanje pre komita.

## 3. Komponenta

Jedna `<ScrubSequence>`, četiri instance. Ne piši četiri odvojene.

Props: `dir`, `frameCount`, `posterSrc`, opciono `pin` i `scrubHeight`.

- Crtanje u `<canvas>`, ne `<img>` — izbegava reflow po frejmu
- GSAP ScrollTrigger sa `scrub: 1`, ne `true` — bez zaglađivanja deluje isprekidano
- `Math.round` na indeks frejma, klampovan na `[0, frameCount - 1]`
- Crtanje kroz `requestAnimationFrame`, ne direktno iz scroll handlera
- `img.decode()` pre prvog crtanja da prvi frejm ne trepne
- `Image` objekti u nizu, ne u state-u — ne treba rerender po frejmu

Fallback (ispod 768px ili `prefers-reduced-motion`): renderuj `posterSrc`
kao statičnu sliku i **ne učitavaj sekvencu uopšte**.

Guard za reduced-motion čitaj kroz `window.matchMedia` unutar layout efekta,
ne kroz `useMediaQuery` — hook na serveru vraća `false` i to preživi prvi
klijentski render. Ista zamka je već rešena u `hero-counters.tsx`.

## 4. Učitavanje

- **Hero** — preload prvih 10 frejmova u `<head>`, ostatak posle load-a
- **Ostale tri** — IntersectionObserver sa `rootMargin: '150% 0px'`
- Dok se učitava, prikaži poster frejm

## 5. Hero logo sloj

Logo **nije** u videu i nikad ne sme da bude. DOM sloj iznad canvasa.

```css
.hero-logo {
  mix-blend-mode: soft-light;
  opacity: 0.85;
  color: #FAF7F0;
}
.hero-scrim {
  background: linear-gradient(180deg, rgba(0,69,24,0.45) 0%, transparent 70%);
  height: 60%;
}
```

- Krem SVG, jednobojan — iz postojećeg fajla zamenom `fill` na `#FAF7F0`.
  Zraci u znaku su pretanki za soft-light, podebljaj ih.
- Široko razmaknuta slova, tanji rez. Zbijeno i podebljano deluje zalepljeno.
- Scrim mora biti dugačak gradijent preko cele gornje polovine. Čim se vidi
  gde prestaje, efekat pada.
- **Mikro-paralaksa**: 8–12 px naniže kroz ceo scroll, sporije od scene.
  Bez ovoga mozak čita logo kao sticker.
- Kroz scroll se blago diže i bledi. Kad kompleks ispuni kadar, gore je prazno.
- Zrno preko celog heroja, i canvas i logo zajedno — vektor je čist, video ima
  šum, zajednički noise ih spaja.

Narandžasta `#F78B0D` se **ne** koristi na nebu — komplementarna je plavom i
uvek odskače. Ostaje za dugmad i header na kremu.

Hero crop je namerno ostavio horizont u donjoj trećini. Gornje dve trećine su
prostor za logo i scrim — ne kadriraj ih drugačije.

## 6. Šta ne raditi

- Ne dodavati petu scrub sekciju
- Ne pećiti logo u video ni u jednoj varijanti
- Ne koristiti `scrub: true`
- Ne učitavati sekvence na mobilnom
- Ne vaditi frejmove pre nego što korisnik potvrdi trajanja
