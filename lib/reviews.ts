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

// Swap this for the "Get more reviews" share link from Google Business Profile
// (it looks like https://g.page/r/XXXX/review) so the button opens the review
// form directly. Until then it opens a Google search for the business.
export const GOOGLE_REVIEW_URL =
  'https://www.google.com/search?q=NXT+Level+Builds+Daytona+Beach+FL+reviews';
