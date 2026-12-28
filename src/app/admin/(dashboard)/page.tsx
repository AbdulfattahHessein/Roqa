import Link from "next/link";
import { ArrowLeft, Package, Pencil, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatMoney } from "@/domain/money";
import { toCardView } from "@/features/catalog/queries";
import { ProductAdminService } from "@/features/admin/products/service";
import { productRepository } from "@/server/container";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const service = new ProductAdminService(productRepository);
  const [products, stats] = await Promise.all([service.list(), service.stats()]);

  // A product is running low when one of its sizes is. The badge must name that
  // size, not the total: 18 + 3 reads as a healthy 21 and hides the 3.
  const lowStock = products
    .map((product) => ({
      product,
      tightest: product.variants
        .filter((variant) => variant.stock > 0 && variant.stock <= 5)
        .sort((a, b) => a.stock - b.stock)[0],
    }))
    .filter((row) => Boolean(row.tightest));

  const soldOut = products.filter(
    (product) =>
      product.variants.length > 0 && product.variants.every((variant) => variant.stock <= 0),
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">أهلاً رقية 👋</h1>
        <p className="text-sm text-muted">دي نظرة سريعة على المتجر النهاردة.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Stat title="منتجات منشورة" value={String(stats.published)} icon={Package} />
        <Stat title="مسودات" value={String(stats.draft)} icon={Pencil} />
        <Stat title="منتجات في الصفحة الرئيسية" value={String(products.filter((p) => p.featured).length)} icon={Star} />
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>آخر المنتجات</CardTitle>
          <Link href="/admin/products" className="inline-flex items-center gap-1 text-xs text-rose-dark">
            إدارة المنتجات
            <ArrowLeft className="size-3.5" />
          </Link>
        </CardHeader>
        <CardContent className="flex flex-col divide-y divide-line">
          {products.slice(0, 5).map((product) => {
            const view = toCardView(product);
            return (
              <div key={product.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm text-ink">{product.name}</p>
                  <p className="text-xs text-muted">{product.category.name} · {formatMoney(view.price.final)}</p>
                </div>
                <Badge variant={product.status === "PUBLISHED" ? "success" : "muted"}>
                  {product.status === "PUBLISHED" ? "منشور" : "مسودة"}
                </Badge>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {lowStock.length > 0 && (
        <Card>
          <CardHeader><CardTitle>مخزون قرب يخلص</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-2">
            {lowStock.slice(0, 5).map(({ product, tightest }) => (
              <div key={product.id} className="flex items-center justify-between text-sm">
                <span className="text-ink">{product.name}</span>
                <Badge variant="warning">
                  {tightest!.value} · {tightest!.stock} قطعة
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {soldOut.length > 0 && (
        <Card>
          <CardHeader><CardTitle>خلص من المخزن</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-2">
            {soldOut.slice(0, 5).map((product) => (
              <div key={product.id} className="flex items-center justify-between text-sm">
                <span className="text-ink">{product.name}</span>
                <Badge variant="muted">0 قطعة</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function Stat({ title, value, icon: Icon }: { title: string; value: string; icon: typeof Package }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-3 p-5">
        <div className="grid size-10 place-items-center rounded-full bg-sand">
          <Icon className="size-5 text-rose-dark" />
        </div>
        <div>
          <p className="text-xs text-muted">{title}</p>
          <p className="text-lg font-semibold text-ink">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
