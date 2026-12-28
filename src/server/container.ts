import { prisma } from "@/lib/db";
import { PrismaProductRepository } from "@/lib/repositories/prisma/product.repository";
import type { ProductRepository } from "@/lib/repositories/types";

/**
 * Composition root. One place decides which implementation satisfies which
 * contract; everything else receives the interface.
 */
export const productRepository: ProductRepository = new PrismaProductRepository(prisma);
