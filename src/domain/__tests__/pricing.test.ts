import { describe, expect, it } from "vitest";
import { resolvePrice } from "../pricing";
import { aggregateRating } from "../rating";
import { stockStatus } from "../stock";
import { EGP, formatMoney, percentOff } from "../money";

describe("pricing", () => {
  it("uses the list price when there is no sale", () => {
    const price = resolvePrice({ priceMinor: EGP(420), salePriceMinor: null });
    expect(price.final).toBe(42000);
    expect(price.onSale).toBe(false);
  });

  it("applies the sale price and reports the discount", () => {
    const price = resolvePrice({ priceMinor: EGP(420), salePriceMinor: EGP(355) });
    expect(price.final).toBe(35500);
    expect(price.discountPercent).toBe(15);
  });

  it("adds a variant price delta on top of the resolved price", () => {
    const price = resolvePrice({ priceMinor: EGP(420), salePriceMinor: null, variantPriceDeltaMinor: EGP(120) });
    expect(price.final).toBe(54000);
  });

  it("accepts a new rule without touching the pricing code", () => {
    const memberRule = () => EGP(300);
    const price = resolvePrice({ priceMinor: EGP(420), salePriceMinor: EGP(355) }, [memberRule]);
    expect(price.final).toBe(30000);
    expect(price.discountPercent).toBe(29);
  });
});

describe("rating", () => {
  it("ignores unapproved reviews", () => {
    const summary = aggregateRating([
      { rating: 5, isApproved: true },
      { rating: 4, isApproved: true },
      { rating: 1, isApproved: false },
    ]);
    expect(summary.count).toBe(2);
    expect(summary.average).toBe(4.5);
  });

  it("returns an empty summary when nothing is approved", () => {
    expect(aggregateRating([]).average).toBe(0);
  });
});

describe("stock", () => {
  it("marks low stock at the threshold", () => {
    expect(stockStatus([{ stock: 5 }])).toBe("low_stock");
    expect(stockStatus([{ stock: 6 }])).toBe("in_stock");
    expect(stockStatus([{ stock: 0 }])).toBe("out_of_stock");
  });
});

describe("money", () => {
  it("keeps money in minor units", () => {
    expect(EGP(19.99)).toBe(1999);
    expect(percentOff(20000, 15000)).toBe(25);
    expect(formatMoney(42000)).toContain("420");
  });
});
