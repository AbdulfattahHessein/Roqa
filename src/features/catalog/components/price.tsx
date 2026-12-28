import { formatMoney } from "@/domain/money";
import type { PriceBreakdown } from "@/domain/pricing";
import { cn } from "@/lib/utils";

export function Price({ price, size = "sm" }: { price: PriceBreakdown; size?: "sm" | "lg" }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className={cn("font-semibold text-ink", size === "lg" ? "text-2xl" : "text-base")}>
        {formatMoney(price.final)}
      </span>
      {price.onSale && (
        <>
          <span className="text-sm text-muted line-through">{formatMoney(price.regular)}</span>
          <span className="rounded-full bg-blush px-2 py-0.5 text-xs font-medium text-rose-dark">
            وفري {price.discountPercent}%
          </span>
        </>
      )}
    </div>
  );
}
