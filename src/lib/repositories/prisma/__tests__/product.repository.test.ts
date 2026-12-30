import { describe, expect, it } from "vitest";
import type { PrismaClient } from "@prisma/client";
import { PrismaProductRepository } from "../product.repository";
import type { ProductRecord } from "../../types";

/**
 * Price sorting has to follow the price the card shows. The catalogue is small
 * enough that the repository sorts the published set in memory before it takes
 * a slice, so the interesting cases are: a discounted product has to land where
 * its sale price puts it, and a limited list has to be the true cheapest or
 * dearest of the whole set rather than of a truncated one.
 */
function product(overrides: Partial<ProductRecord> & { priceMinor: number }): ProductRecord {
  const { priceMinor, ...rest } = overrides;
  return {
    id: `p-${priceMinor}-${overrides.salePriceMinor ?? "none"}`,
    slug: `product-${priceMinor}`,
    name: `Product ${priceMinor}`,
    tagline: "",
    description: "",
    ingredients: "",
    howToUse: "",
    priceMinor,
    salePriceMinor: null,
    status: "PUBLISHED",
    featured: false,
    categoryId: "cat-1",
    createdAt: new Date("2026-01-01T00:00:00Z"),
    updatedAt: new Date("2026-01-01T00:00:00Z"),
    category: { id: "cat-1", slug: "care", name: "Care", position: 0 },
    images: [],
    variants: [],
    reviews: [],
    ...rest,
  } as ProductRecord;
}

function repositoryWith(products: ProductRecord[]): PrismaProductRepository {
  const db = {
    product: { findMany: async () => [...products] },
  } as unknown as PrismaClient;
  return new PrismaProductRepository(db);
}

describe("PrismaProductRepository.listPublished", () => {
  // The bug this pins: 520 marked down to 449 used to sort above an undiscounted
  // 480, because the query ordered by the pre-discount priceMinor.
  const catalogue = [
    product({ priceMinor: 69000 }),
    product({ priceMinor: 48000 }),
    product({ priceMinor: 52000, salePriceMinor: 44900 }),
    product({ priceMinor: 39000 }),
  ];

  it("orders by the displayed price, not the pre-discount price", async () => {
    const descending = await repositoryWith(catalogue).listPublished({ sort: "price_desc" });
    expect(descending.map((item) => item.salePriceMinor ?? item.priceMinor)).toEqual([
      69000, 48000, 44900, 39000,
    ]);
  });

  it("orders ascending by the displayed price too", async () => {
    const ascending = await repositoryWith(catalogue).listPublished({ sort: "price_asc" });
    expect(ascending.map((item) => item.salePriceMinor ?? item.priceMinor)).toEqual([
      39000, 44900, 48000, 69000,
    ]);
  });

  it("takes the cheapest of the whole set, not of a truncated one", async () => {
    const cheapest = await repositoryWith(catalogue).listPublished({ sort: "price_asc", take: 2 });
    expect(cheapest.map((item) => item.salePriceMinor ?? item.priceMinor)).toEqual([39000, 44900]);
  });

  it("takes the dearest of the whole set, not of a truncated one", async () => {
    const dearest = await repositoryWith(catalogue).listPublished({ sort: "price_desc", take: 1 });
    expect(dearest.map((item) => item.salePriceMinor ?? item.priceMinor)).toEqual([69000]);
  });

  it("leaves other sorts and unpaged lists alone", async () => {
    const all = await repositoryWith(catalogue).listPublished({ sort: "newest" });
    expect(all).toHaveLength(catalogue.length);
  });
});
