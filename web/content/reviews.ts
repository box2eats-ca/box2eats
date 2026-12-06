// Google reviews display data.
//
// Ratings, counts and review content are shown ONLY when the reviews
// integration is configured with real data (brief guardrail). Until then this
// stays null and every rating slot on the site is hidden completely. No
// placeholder score is ever shown on the live site. Phase 3 wires the real
// integration and populates this.

export type GoogleRating = { score: number; count: number; url?: string };

export const GOOGLE_RATING: GoogleRating | null = null;
