/**
 * Money is stored and passed around as integer minor units (piastres).
 * Never a float: 0.1 + 0.2 !== 0.3 and a cosmetics store prices in pounds
 * with 2 decimals, so rounding errors would show up on the invoice.
 */
export type Money = number; // minor units, EGP piastres

export const EGP = (pounds: number): Money => Math.round(pounds * 100);

const formatter = new Intl.NumberFormat("ar-EG-u-nu-latn", {
  style: "currency",
  currency: "EGP",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** 42000 -> "420 ج.م.‏" */
export function formatMoney(amount: Money): string {
  return formatter.format(amount / 100);
}

export function addMoney(a: Money, b: Money): Money {
  return a + b;
}

export function percentOff(regular: Money, sale: Money): number {
  if (regular <= 0 || sale >= regular) return 0;
  return Math.round(((regular - sale) / regular) * 100);
}
