export interface StockableVariant {
  stock: number;
}

export type StockStatus = "in_stock" | "low_stock" | "out_of_stock";

/** Threshold is a rule, not a magic number scattered across components. */
export const LOW_STOCK_THRESHOLD = 5;

export function stockStatus(variants: readonly StockableVariant[]): StockStatus {
  const total = variants.reduce((sum, v) => sum + Math.max(0, v.stock), 0);
  if (total <= 0) return "out_of_stock";
  if (total <= LOW_STOCK_THRESHOLD) return "low_stock";
  return "in_stock";
}

export const STOCK_LABEL: Record<StockStatus, string> = {
  in_stock: "متوفر",
  low_stock: "آخر الكمية",
  out_of_stock: "خلص من المخزن",
};
