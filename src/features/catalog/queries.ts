import { resolvePrice } from "@/domain/pricing";
import { aggregateRating } from "@/domain/rating";
import { stockStatus } from "@/domain/stock";
import type { ProductFilter, ProductRecord } from "@/lib/repositories/types";
import { productRepository } from "@/server/container";
import type {
  CategoryView,
  ProductCardView,
  ProductDetailView,
  ProductVariantView,
} from "./view-models";

/**
 * Read side of the catalogue. Maps database records into view models so pages
 * and components never touch Prisma rows, and so every business rule (price,
 * rating, stock) is applied once, in the same place.
 */

export function toCardView(record: ProductRecord): ProductCardView {
  const price = resolvePrice({
    priceMinor: record.priceMinor,
    salePriceMinor: record.salePriceMinor,
  });
  const cover = record.images[0];
  return {
    id: record.id,
    slug: record.slug,
    name: record.name,
    tagline: record.tagline,
    price,
    rating: aggregateRating(record.reviews),
    stock: stockStatus(record.variants),
    image: cover ? { url: cover.url, alt: cover.alt || record.name } : null,
    category: { name: record.category.name, slug: record.category.slug },
  };
}

export function toDetailView(record: ProductRecord): ProductDetailView {
  const card = toCardView(record);
  const variants: ProductVariantView[] = record.variants.map((variant) => ({
    id: variant.id,
    name: variant.name,
    value: variant.value,
    sku: variant.sku,
    stock: variant.stock,
    price: resolvePrice({
      priceMinor: record.priceMinor,
      salePriceMinor: record.salePriceMinor,
      variantPriceDeltaMinor: variant.priceDeltaMinor,
    }).final,
  }));

  return {
    ...card,
    description: record.description,
    ingredients: record.ingredients,
    howToUse: record.howToUse,
    images: record.images.map((image) => ({
      id: image.id,
      url: image.url,
      alt: image.alt || record.name,
    })),
    variants,
    reviews: record.reviews.map((review) => ({
      id: review.id,
      authorName: review.authorName,
      rating: review.rating,
      body: review.body,
      createdAt: review.createdAt,
    })),
  };
}

export async function getFeaturedProducts(take = 4): Promise<ProductCardView[]> {
  const products = await productRepository.listPublished({ featuredOnly: true, take });
  return products.map(toCardView);
}

export async function getStorefrontProducts(filter: ProductFilter = {}): Promise<ProductCardView[]> {
  const products = await productRepository.listPublished(filter);
  return products.map(toCardView);
}

export async function getProductBySlug(slug: string): Promise<ProductDetailView | null> {
  const product = await productRepository.findPublishedBySlug(slug);
  return product ? toDetailView(product) : null;
}

export async function getCategories(): Promise<CategoryView[]> {
  const [categories, products] = await Promise.all([
    productRepository.listCategories(),
    productRepository.listPublished(),
  ]);
  return categories.map((category) => ({
    id: category.id,
    slug: category.slug,
    name: category.name,
    productCount: products.filter((product) => product.categoryId === category.id).length,
  }));
}

export async function getPublishedSlugs(): Promise<string[]> {
  const products = await productRepository.listPublished();
  return products.map((product) => product.slug);
}
