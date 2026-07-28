// Contact details from docs/lace-sadrzaj-seo.md §9. Kept in one place so the
// phone number cannot drift between the hero, FAQ, contact block, footer and
// the mobile sticky bar.

export const PHONE_TEL = "+381604631539";
export const PHONE_DISPLAY = "060 463 1539";
export const EMAIL = "zivinarskafarmalace@gmail.com";

export const BUSINESS_NAME = "Živinarska farma Laće";
export const ADDRESS_STREET = "Vuka Karadžića bb, 18212 Tešica";
export const ADDRESS_REGION = "Opština Aleksinac, Nišavski okrug, Srbija";

export const OPENING_HOURS = "08–16h, svakog dana";
// schema.org form of OPENING_HOURS, for the LocalBusiness JSON-LD (§10).
export const OPENING_HOURS_SCHEMA = "Mo-Su 08:00-16:00";
export const PIB = "112780044";
export const MATICNI_BROJ = "66349934";

// Google rating (§7). The visible figures and the aggregateRating in the
// LocalBusiness JSON-LD (§10) must always agree — structured data that
// contradicts the page is a manual-action risk. Change them here, once.
export const GOOGLE_RATING = "5,0"; // as displayed, Serbian decimal comma
export const GOOGLE_RATING_SCHEMA = "5"; // as sent to schema.org
export const GOOGLE_RATING_BEST = "5";
export const GOOGLE_REVIEW_COUNT = 28;

// Shared layout rhythm — one place so section spacing cannot drift.
export const CONTAINER = "mx-auto w-full max-w-6xl px-5 md:px-8";
export const SECTION_PADDING = "py-20 md:py-28";
