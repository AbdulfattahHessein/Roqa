import { notFound } from "next/navigation";
import { ConfirmSubmitButton } from "@/features/admin/products/components/confirm-submit-button";
import { ProductForm } from "@/features/admin/products/components/product-form";
import { deleteProductAction } from "@/features/admin/products/actions";
import { ProductAdminService } from "@/features/admin/products/service";
import { productRepository } from "@/server/container";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = new ProductAdminService(productRepository);
  const [product, categories] = await Promise.all([service.getById(id), service.categories()]);
  if (!product) notFound();

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">{product.name}</h1>
          <p className="text-sm text-muted">تعديل بيانات المنتج والصور والمخزون.</p>
        </div>
        <form action={deleteProductAction}>
          <input type="hidden" name="id" value={product.id} />
          <ConfirmSubmitButton
            confirmMessage={`هتحذفي «${product.name}» نهائيًا؟ مش هينفع ترجعيه تاني.`}
            variant="danger"
            size="sm"
          >
            حذف المنتج
          </ConfirmSubmitButton>
        </form>
      </div>
      <ProductForm
        categories={categories}
        productId={product.id}
        initial={{
          name: product.name,
          slug: product.slug,
          categoryId: product.categoryId,
          tagline: product.tagline,
          description: product.description,
          ingredients: product.ingredients,
          howToUse: product.howToUse,
          pricePounds: product.priceMinor / 100,
          salePricePounds: product.salePriceMinor ? product.salePriceMinor / 100 : undefined,
          status: product.status,
          featured: product.featured,
          images: product.images.map((image) => ({ url: image.url, alt: image.alt })),
          variants: product.variants.map((variant) => ({
            name: variant.name,
            value: variant.value,
            sku: variant.sku,
            stock: variant.stock,
            priceDeltaPounds: variant.priceDeltaMinor / 100,
          })),
        }}
      />
    </div>
  );
}
