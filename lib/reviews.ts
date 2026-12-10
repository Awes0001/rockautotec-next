// Customer review rules shared by the public form, the API and tests (no server-only imports).

export const REVIEW_LIMITS = { name: 60, title: 100, body: 2000, vehicle: 80, part: 120, orderNumber: 40 } as const;
export const REVIEW_MIN_BODY = 20;

/** Minimum number of approved reviews before the homepage shows a review grid instead of the invitation. */
export const REVIEWS_MIN_TO_SHOW = 1;

export const REVIEW_CONSENT_TEXT =
  "I agree that Elite Enterprizes may publish my first name and last initial, my rating, my review and the vehicle/part I mention. My email and order number are never published.";

/** Public name: first name plus last initial ("Maria G."). Never the full surname or email. */
export function displayName(firstName: string, lastName: string): string {
  const first = firstName.trim().replace(/\s+/g, " ");
  const initial = lastName.trim().charAt(0).toUpperCase();
  return initial ? `${first} ${initial}.` : first;
}

export function isValidRating(value: unknown): value is 1 | 2 | 3 | 4 | 5 {
  return typeof value === "number" && Number.isInteger(value) && value >= 1 && value <= 5;
}

export interface ReviewInput {
  firstName: string;
  lastName: string;
  email: string;
  rating: number;
  title: string;
  body: string;
  vehicle: string;
  partPurchased: string;
  orderNumber: string;
  consent: boolean;
}

/** Returns a customer-facing error message, or null when the review may be accepted for moderation. */
export function reviewProblem(r: ReviewInput, emailOk: boolean): string | null {
  if (!r.firstName || !r.lastName) return "Please enter your first and last name.";
  if (!emailOk) return "Please enter a valid email address.";
  if (!isValidRating(r.rating)) return "Please choose a rating from 1 to 5 stars.";
  if (r.body.length < REVIEW_MIN_BODY) return `Please write at least ${REVIEW_MIN_BODY} characters about your experience.`;
  if (!r.consent) return "Please confirm that we may publish your review.";
  return null;
}

export function formatReviewDate(d: Date | string): string {
  return new Date(d).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "America/Chicago" });
}
