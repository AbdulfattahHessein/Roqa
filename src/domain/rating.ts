export interface RatedReview {
  rating: number;
  isApproved: boolean;
}

export interface RatingSummary {
  average: number;
  count: number;
  /** index 1..5 -> number of reviews with that rating */
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

/** Aggregated on read from approved reviews only: nothing is stored twice. */
export function aggregateRating(reviews: readonly RatedReview[]): RatingSummary {
  const distribution: RatingSummary["distribution"] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let sum = 0;
  let count = 0;

  for (const review of reviews) {
    if (!review.isApproved) continue;
    const bucket = Math.min(5, Math.max(1, Math.round(review.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[bucket] += 1;
    sum += bucket;
    count += 1;
  }

  return {
    average: count === 0 ? 0 : Math.round((sum / count) * 10) / 10,
    count,
    distribution,
  };
}
