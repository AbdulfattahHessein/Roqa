import type { RatingSummary } from "@/domain/rating";
import { RatingStars } from "./rating-stars";

export function ReviewSummary({ rating }: { rating: RatingSummary }) {
  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-white p-5 sm:grid-cols-[auto_1fr]">
      <div className="flex flex-col items-center justify-center gap-1 sm:w-32">
        <p className="text-3xl font-semibold text-ink">{rating.count ? rating.average : "—"}</p>
        <RatingStars average={rating.average} count={rating.count} showValue={false} />
        <p className="text-xs text-muted">{rating.count} تقييم</p>
      </div>
      <div className="flex flex-col gap-1.5">
        {[5, 4, 3, 2, 1].map((star) => {
          const value = rating.distribution[star as 1 | 2 | 3 | 4 | 5];
          const percent = rating.count ? Math.round((value / rating.count) * 100) : 0;
          return (
            <div key={star} className="flex items-center gap-3 text-xs text-muted">
              <span className="w-8">{star} ★</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand">
                <div className="h-full rounded-full bg-rose" style={{ width: `${percent}%` }} />
              </div>
              <span className="w-8 text-left">{value}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
