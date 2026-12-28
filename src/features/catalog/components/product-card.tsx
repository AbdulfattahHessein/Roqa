import Image from "next/image";
import Link from "next/link";
import { Wallet } from "lucide-react";
import { STOCK_LABEL } from "@/domain/stock";
import type { ProductCardView } from "../view-models";
import { Price } from "./price";
import { RatingStars } from "./rating-stars";

export function ProductCard({ product }: { product: ProductCardView }) {
  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow hover:shadow-[0_10px_30px_rgba(42,35,32,0.08)]"
    >
      <div className="relative aspect-4/5 overflow-hidden bg-sand">
        {product.image ? (
          <Image
            src={product.image.url}
            alt={product.image.alt}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="grid h-full place-items-center text-xs text-muted">بدون صورة</div>
        )}
        {product.price.onSale && (
          <span className="absolute top-3 right-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-medium text-rose-dark shadow-sm">
            خصم {product.price.discountPercent}%
          </span>
        )}
        {product.stock === "out_of_stock" && (
          <span className="absolute inset-0 grid place-items-center bg-cream/70 text-sm font-medium text-ink">
            {STOCK_LABEL[product.stock]}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-[11px] text-muted">{product.category.name}</p>
        <h3 className="text-sm font-medium leading-6 text-ink">{product.name}</h3>
        <p className="line-clamp-1 text-xs text-muted">{product.tagline}</p>
        <div className="mt-1"><RatingStars average={product.rating.average} count={product.rating.count} /></div>
        <div className="mt-auto pt-2">
          <Price price={product.price} />
          {product.stock !== "out_of_stock" && (
            <span className="mt-1.5 inline-flex w-fit items-center gap-1 rounded-full bg-sand px-2 py-0.5 text-[11px] text-ink/70">
              <Wallet className="size-3" />
              الدفع عند الاستلام
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
