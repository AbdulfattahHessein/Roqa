import type { Money } from "./money";
import { percentOff } from "./money";

/** The only shape a pricing rule needs. Keeps rules testable without a DB row. */
export interface PriceableProduct {
  priceMinor: Money;
  salePriceMinor: Money | null;
  variantPriceDeltaMinor?: Money;
}

export interface PriceBreakdown {
  regular: Money;
  final: Money;
  discountPercent: number;
  onSale: boolean;
}

/**
 * A pricing rule answers one question: "what is the price for this context?".
 * Rules are tried in order; the first non-null answer wins. Adding a new rule
 * (member discount, coupon, bundle price) is a new function in this list,
 * not another if-branch inside the pricing code.
 */
export type PricingRule = (product: PriceableProduct) => Money | null;

export const salePriceRule: PricingRule = (p) => p.salePriceMinor ?? null;
export const listPriceRule: PricingRule = (p) => p.priceMinor;

export const DEFAULT_PRICING_RULES: readonly PricingRule[] = [salePriceRule, listPriceRule];

export function resolvePrice(
  product: PriceableProduct,
  rules: readonly PricingRule[] = DEFAULT_PRICING_RULES,
): PriceBreakdown {
  const base = rules.reduce<Money | null>((acc, rule) => acc ?? rule(product), null);
  const final = (base ?? 0) + (product.variantPriceDeltaMinor ?? 0);
  const onSale = final < product.priceMinor;
  return {
    regular: product.priceMinor,
    final,
    onSale,
    discountPercent: onSale ? percentOff(product.priceMinor, final) : 0,
  };
}
