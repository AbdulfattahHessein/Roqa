import Image from "next/image";
import Link from "next/link";
import { Pencil, Plus, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatMoney } from "@/domain/money";
import { STOCK_LABEL, stockStatus } from "@/domain/stock";
import { toCardView } from "@/features/catalog/queries";
import { deleteProductAction, toggleStatusAction } from "@/features/admin/products/actions";
import { ProductAdminService } from "@/features/admin/products/service";
import { productRepository } from "@/server/container";

export const dynamic = "force-dynamic";
export const metadata = { title: "المنتجات" };

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; saved?: string }>;
}) {
  const { q, saved } = await searchParams;
  const service = new ProductAdminService(productRepository);
  const products = await service.list(q);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-ink">المنتجات</h1>
          <p className="text-sm text-muted">{products.length} منتج في المتجر</p>
        </div>
        <Button asChild>
          <Link href="/admin/products/new">
            <Plus className="size-4" />
            منتج جديد
          </Link>
        </Button>
      </div>

      {saved && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
          تم الحفظ، والتغييرات ظهرت على المتجر.
        </div>
      )}

      <form action="/admin/products" className="relative max-w-sm">
        <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
        <input
          name="q"
          defaultValue={q ?? ""}
          placeholder="ابحثي باسم المنتج…"
          className="h-10 w-full rounded-xl border border-line bg-white pr-9 pl-3 text-sm outline-none focus-visible:border-rose"
        />
      </form>

      <Card className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16">صورة</TableHead>
              <TableHead>المنتج</TableHead>
              <TableHead>القسم</TableHead>
              <TableHead>السعر</TableHead>
              <TableHead>المخزون</TableHead>
              <TableHead>الحالة</TableHead>
              <TableHead className="text-left">إجراءات</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const view = toCardView(product);
              const stock = stockStatus(product.variants);
              const totalStock = product.variants.reduce((sum, variant) => sum + variant.stock, 0);
              return (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="relative size-11 overflow-hidden rounded-lg bg-sand">
                      {view.image && (
                        <Image src={view.image.url} alt="" fill sizes="44px" className="object-cover" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium text-ink">{product.name}</p>
                    <p className="text-[11px] text-muted">/{product.slug}</p>
                  </TableCell>
                  <TableCell className="text-xs text-muted">{product.category.name}</TableCell>
                  <TableCell>
                    <p className="text-sm text-ink">{formatMoney(view.price.final)}</p>
                    {view.price.onSale && (
                      <p className="text-[11px] text-muted line-through">{formatMoney(view.price.regular)}</p>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={stock === "in_stock" ? "success" : stock === "low_stock" ? "warning" : "danger"}>
                      {totalStock} · {STOCK_LABEL[stock]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={product.status === "PUBLISHED" ? "success" : "muted"}>
                      {product.status === "PUBLISHED" ? "منشور" : "مسودة"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-end gap-1">
                      <form action={toggleStatusAction}>
                        <input type="hidden" name="id" value={product.id} />
                        <input
                          type="hidden"
                          name="status"
                          value={product.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED"}
                        />
                        <Button type="submit" variant="subtle" size="sm">
                          {product.status === "PUBLISHED" ? "إخفاء" : "نشر"}
                        </Button>
                      </form>
                      <Button asChild variant="outline" size="sm">
                        <Link href={`/admin/products/${product.id}`}>
                          <Pencil className="size-3.5" />
                          تعديل
                        </Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        {products.length === 0 && (
          <div className="p-10 text-center text-sm text-muted">مفيش منتجات بالبحث ده.</div>
        )}
      </Card>
    </div>
  );
}
