import { Star } from "lucide-react";

import {
  CONTAINER,
  GOOGLE_RATING,
  GOOGLE_RATING_BEST,
  GOOGLE_REVIEW_COUNT,
  SECTION_PADDING,
} from "@/lib/site";

// Copy: docs/lace-sadrzaj-seo.md §7.
// The rating shown here is the same figure the LocalBusiness aggregateRating
// carries (§10). If one changes, both change — structured data that disagrees
// with the visible page is a manual-action risk.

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

        <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-muted-text">
          <span aria-hidden="true" className="flex gap-0.5">
            {Array.from({ length: Number(GOOGLE_RATING_BEST) }, (_, i) => (
              <Star key={i} className="size-5 fill-brand text-brand" />
            ))}
          </span>
          <span>
            <strong className="font-semibold text-text">
              Ocena na Google-u: {GOOGLE_RATING} / {GOOGLE_RATING_BEST}
            </strong>{" "}
            · {GOOGLE_REVIEW_COUNT} recenzija
          </span>
        </p>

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
