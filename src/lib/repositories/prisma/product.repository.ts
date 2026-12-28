import type { Prisma, PrismaClient, ProductStatus } from "@prisma/client";
import type {
  ProductFilter,
  ProductRecord,
  ProductRepository,
  ProductWriteInput,
} from "../types";

const fullInclude = {
  category: true,
  images: { orderBy: { position: "asc" } },
  variants: { orderBy: { position: "asc" } },
  reviews: { where: { isApproved: true }, orderBy: { createdAt: "desc" } },
} satisfies Prisma.ProductInclude;

export class PrismaProductRepository implements ProductRepository {
  constructor(private readonly db: PrismaClient) {}

  async listPublished(filter: ProductFilter = {}): Promise<ProductRecord[]> {
    return this.db.product.findMany({
      where: {
        status: "PUBLISHED",
        ...(filter.featuredOnly ? { featured: true } : {}),
        ...(filter.categorySlug ? { category: { slug: filter.categorySlug } } : {}),
        ...(filter.search ? { OR: searchWhere(filter.search) } : {}),
      },
      include: fullInclude,
      orderBy: orderFor(filter.sort),
      ...(filter.take ? { take: filter.take } : {}),
    });
  }

  async findPublishedBySlug(slug: string): Promise<ProductRecord | null> {
    return this.db.product.findFirst({
      where: { slug, status: "PUBLISHED" },
      include: fullInclude,
    });
  }

  async findById(id: string): Promise<ProductRecord | null> {
    return this.db.product.findUnique({ where: { id }, include: fullInclude });
  }

  async listAll(search?: string): Promise<ProductRecord[]> {
    return this.db.product.findMany({
      where: search ? { OR: searchWhere(search) } : undefined,
      include: fullInclude,
      orderBy: { updatedAt: "desc" },
    });
  }

  async countByStatus(): Promise<{ published: number; draft: number }> {
    const [published, draft] = await Promise.all([
      this.db.product.count({ where: { status: "PUBLISHED" } }),
      this.db.product.count({ where: { status: "DRAFT" } }),
    ]);
    return { published, draft };
  }

  async create(input: ProductWriteInput): Promise<{ id: string; slug: string }> {
    const product = await this.db.product.create({
      data: { ...scalarFields(input), images: { create: imagesData(input) }, variants: { create: variantsData(input) } },
      select: { id: true, slug: true },
    });
    return product;
  }

  async update(id: string, input: ProductWriteInput): Promise<{ id: string; slug: string }> {
    // Images and variants are owned by the product: replace them wholesale so the
    // admin form is the single source of truth for their order and content.
    return this.db.$transaction(async (tx) => {
      await tx.productImage.deleteMany({ where: { productId: id } });
      await tx.productVariant.deleteMany({ where: { productId: id } });
      return tx.product.update({
        where: { id },
        data: {
          ...scalarFields(input),
          images: { create: imagesData(input) },
          variants: { create: variantsData(input) },
        },
        select: { id: true, slug: true },
      });
    });
  }

  async setStatus(id: string, status: ProductStatus): Promise<void> {
    await this.db.product.update({ where: { id }, data: { status } });
  }

  async remove(id: string): Promise<void> {
    await this.db.product.delete({ where: { id } });
  }

  async listCategories() {
    return this.db.category.findMany({ orderBy: { sortOrder: "asc" } });
  }
}

function searchWhere(search: string): Prisma.ProductWhereInput[] {
  const term = search.trim();
  if (!term) return [];
  return [
    { name: { contains: term, mode: "insensitive" } },
    { tagline: { contains: term, mode: "insensitive" } },
    { description: { contains: term, mode: "insensitive" } },
    { category: { name: { contains: term, mode: "insensitive" } } },
  ];
}

function orderFor(sort: ProductFilter["sort"]): Prisma.ProductOrderByWithRelationInput {
  switch (sort) {
    case "price_asc":
      return { priceMinor: "asc" };
    case "price_desc":
      return { priceMinor: "desc" };
    case "newest":
    default:
      return { createdAt: "desc" };
  }
}

function scalarFields(input: ProductWriteInput) {
  return {
    slug: input.slug,
    name: input.name,
    tagline: input.tagline,
    description: input.description,
    ingredients: input.ingredients,
    howToUse: input.howToUse,
    priceMinor: input.priceMinor,
    salePriceMinor: input.salePriceMinor,
    status: input.status,
    featured: input.featured,
    categoryId: input.categoryId,
  };
}

function imagesData(input: ProductWriteInput) {
  return input.images.map((image, index) => ({
    url: image.url,
    alt: image.alt,
    position: index,
  }));
}

function variantsData(input: ProductWriteInput) {
  return input.variants.map((variant, index) => ({
    name: variant.name,
    value: variant.value,
    sku: variant.sku,
    stock: variant.stock,
    priceDeltaMinor: variant.priceDeltaMinor,
    position: index,
  }));
}
