import { EGP } from "@/domain/money";
import type { ProductRepository, ProductWriteInput } from "@/lib/repositories/types";
import type { ProductFormValues } from "./schema";

/**
 * Business rules for the dashboard live here, not in the action and not in the
 * component: an action's job is to validate input and revalidate the cache.
 */
export class ProductAdminService {
  constructor(private readonly repository: ProductRepository) {}

  list(search?: string) {
    return this.repository.listAll(search);
  }

  getById(id: string) {
    return this.repository.findById(id);
  }

  categories() {
    return this.repository.listCategories();
  }

  stats() {
    return this.repository.countByStatus();
  }

  save(id: string | null, values: ProductFormValues) {
    const input = toWriteInput(values);
    return id ? this.repository.update(id, input) : this.repository.create(input);
  }

  toggleStatus(id: string, status: "DRAFT" | "PUBLISHED") {
    return this.repository.setStatus(id, status);
  }

  remove(id: string) {
    return this.repository.remove(id);
  }
}

export function toWriteInput(values: ProductFormValues): ProductWriteInput {
  return {
    slug: values.slug,
    name: values.name,
    tagline: values.tagline,
    description: values.description,
    ingredients: values.ingredients,
    howToUse: values.howToUse,
    priceMinor: EGP(values.pricePounds),
    salePriceMinor: values.salePricePounds ? EGP(values.salePricePounds) : null,
    status: values.status,
    featured: values.featured,
    categoryId: values.categoryId,
    images: values.images.map((image) => ({ url: image.url, alt: image.alt })),
    variants: values.variants.map((variant) => ({
      name: variant.name,
      value: variant.value,
      sku: variant.sku,
      stock: variant.stock,
      priceDeltaMinor: EGP(variant.priceDeltaPounds ?? 0),
    })),
  };
}
