// Real client reviews only. Copy them word for word from Google (or with the
// client's written OK) and keep the name the way they signed it.
export type Review = {
  quote: string;
  name: string;
  /** Business or role, e.g. "Owner, Next Level Detailing". */
  role: string;
  /** Star rating they gave on Google, 1–5. */
  stars?: number;
};

export const reviews: Review[] = [];

// Share link from Google Business Profile ("Ask for reviews"). Opens the review
// form for NXT Level Builds directly.
export const GOOGLE_REVIEW_URL = 'https://g.page/r/Cb4f9R9czrS_EBM/review';
