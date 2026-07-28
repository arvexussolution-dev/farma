import { CONTAINER, SECTION_PADDING } from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §7.
// TODO: [POTVRDITI] — "Ocena na Google-u: 5,0 / 5" is unconfirmed and is
// deliberately not rendered. The rating and the review count must be checked
// immediately before launch; an inaccurate aggregateRating in schema markup is
// grounds for a Google manual action, so neither goes in until confirmed.

const REVIEWS = [
  {
    quote: "Uvek sveža jaja, pristupačna cena, ljubazni radnici.",
    author: "Dragan Milenković",
  },
  {
    quote: "Visok nivo kvaliteta i usluge.",
    author: "Bojan Popović",
  },
  {
    quote:
      "Sva čast za ljubaznost, kvalitet i uslugu, vaš trud i rad su na visokom nivou.",
    author: "Aleksandra Dinić",
  },
];

export function Recenzije() {
  return (
    <section id="recenzije" className={`bg-surface ${SECTION_PADDING}`}>
      <div className={CONTAINER}>
        <h2 className="font-display text-3xl leading-tight font-semibold text-balance text-text md:text-5xl">
          Šta kažu naši kupci
        </h2>

        {/* Horizontal scroll comes later; a plain grid is the reduced-motion
            and no-JS baseline. */}
        <ul className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <li key={review.author} className="flex">
              <figure className="flex w-full flex-col justify-between rounded-xl bg-cream p-6 ring-1 ring-border">
                <blockquote className="font-display text-lg leading-snug text-text">
                  „{review.quote}“
                </blockquote>
                <figcaption className="mt-6 text-sm font-medium text-muted-text">
                  — {review.author}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
