import type {
  Category,
  Product,
  ProductImage,
  ProductStatus,
  ProductVariant,
  Review,
} from "@prisma/client";

/** A product with everything the storefront or the dashboard needs, loaded once. */
export type ProductRecord = Product & {
  category: Category;
  images: ProductImage[];
  variants: ProductVariant[];
  reviews: Review[];
};

export type ProductSort = "newest" | "price_asc" | "price_desc" | "rating";

export interface ProductFilter {
  search?: string;
  categorySlug?: string;
  sort?: ProductSort;
  featuredOnly?: boolean;
  take?: number;
}

/** What the admin form writes. No Prisma types leak past this boundary. */
export interface ProductWriteInput {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  ingredients: string;
  howToUse: string;
  priceMinor: number;
  salePriceMinor: number | null;
  status: ProductStatus;
  featured: boolean;
  categoryId: string;
  images: { url: string; alt: string }[];
  variants: { name: string; value: string; sku: string; stock: number; priceDeltaMinor: number }[];
}

/**
 * The data-access contract. Application code depends on this interface, never on
 * Prisma, so the storage engine can be swapped (or faked in a test) without
 * touching a service or a component. Dependency inversion at the boundary.
 */
export interface ProductRepository {
  listPublished(filter?: ProductFilter): Promise<ProductRecord[]>;
  findPublishedBySlug(slug: string): Promise<ProductRecord | null>;
  findById(id: string): Promise<ProductRecord | null>;
  listAll(search?: string): Promise<ProductRecord[]>;
  countByStatus(): Promise<{ published: number; draft: number }>;
  create(input: ProductWriteInput): Promise<{ id: string; slug: string }>;
  update(id: string, input: ProductWriteInput): Promise<{ id: string; slug: string }>;
  setStatus(id: string, status: ProductStatus): Promise<void>;
  remove(id: string): Promise<void>;
  listCategories(): Promise<Category[]>;
}
