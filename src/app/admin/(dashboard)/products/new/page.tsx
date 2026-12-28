import { ProductForm } from "@/features/admin/products/components/product-form";
import { ProductAdminService } from "@/features/admin/products/service";
import { productRepository } from "@/server/container";

export const dynamic = "force-dynamic";
export const metadata = { title: "منتج جديد" };

export default async function NewProductPage() {
  const categories = await new ProductAdminService(productRepository).categories();
  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-xl font-semibold text-ink">منتج جديد</h1>
        <p className="text-sm text-muted">املأي البيانات وانشري المنتج على المتجر.</p>
      </div>
      <ProductForm categories={categories} />
    </div>
  );
}
