import type { Metadata } from "next";
import { ProductCard } from "@/features/catalog/components/product-card";
import { ShopFilters } from "@/features/catalog/components/shop-filters";
import { getCategories, getStorefrontProducts } from "@/features/catalog/queries";
import type { ProductSort } from "@/lib/repositories/types";

export const metadata: Metadata = {
  title: "المتجر",
  description:
    "كل منتجات روقا: عناية بالبشرة، مكياج، عناية بالشعر وعطور — أسعار واضحة، شحن لكل مصر، والدفع عند الاستلام.",
};

const SORTS: ProductSort[] = ["newest", "price_asc", "price_desc"];

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string; sort?: string }>;
}) {
  const { q, category, sort } = await searchParams;
  const sortValue: ProductSort = SORTS.includes(sort as ProductSort) ? (sort as ProductSort) : "newest";

  const [products, categories] = await Promise.all([
    getStorefrontProducts({ search: q, categorySlug: category, sort: sortValue }),
    getCategories(),
  ]);

  const activeCategory = categories.find((item) => item.slug === category);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold text-ink">{activeCategory ? activeCategory.name : "كل المنتجات"}</h1>
        <p className="text-sm text-muted">
          {q ? `نتايج البحث عن «${q}»` : "كل حاجة محتاجاها لروتينك، في مكان واحد."}
        </p>
      </div>

      <div className="mt-6">
        <ShopFilters
          categories={categories}
          activeCategory={category}
          search={q}
          sort={sortValue}
          resultCount={products.length}
        />
      </div>

      {products.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-line bg-white p-10 text-center">
          <p className="text-sm text-ink">مفيش منتجات بالبحث ده.</p>
          <p className="mt-1 text-xs text-muted">جربي كلمة تانية أو شوفي كل الأقسام.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
