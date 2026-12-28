import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingStars({
  average,
  count,
  size = "sm",
  showValue = true,
}: {
  average: number;
  count: number;
  size?: "sm" | "md";
  showValue?: boolean;
}) {
  const starSize = size === "md" ? "size-4" : "size-3.5";
  return (
    <div className="flex items-center gap-1.5" dir="ltr">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              starSize,
              star <= Math.round(average) ? "fill-rose text-rose" : "fill-line/60 text-line",
            )}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-xs text-muted" dir="rtl">
          {count > 0 ? `${average} (${count})` : "لسه مفيش تقييم"}
        </span>
      )}
    </div>
  );
}
