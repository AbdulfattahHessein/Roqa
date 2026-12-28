"use client";

import { useState } from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { formatMoney } from "@/domain/money";
import type { ProductVariantView } from "../view-models";
import { whatsappHref } from "../whatsapp";
import { cn } from "@/lib/utils";

export function VariantPicker({
  variants,
  productName,
  productSlug,
}: {
  variants: ProductVariantView[];
  productName: string;
  productSlug: string;
}) {
  const firstAvailable = variants.findIndex((variant) => variant.stock > 0);
  const [selected, setSelected] = useState(firstAvailable >= 0 ? firstAvailable : 0);
  const variant = variants[selected];
  const soldOut = !variant || variant.stock <= 0;

  return (
    <div className="flex flex-col gap-4">
      {variants.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-sm font-medium text-ink">
            {variants[0].name}
            {variant && <span className="mr-2 font-normal text-muted">— {variant.value}</span>}
          </p>
          <div className="flex flex-wrap gap-2">
            {variants.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(index)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs transition",
                  index === selected
                    ? "border-rose-dark bg-blush text-rose-dark"
                    : "border-line bg-white text-ink hover:border-rose",
                  item.stock <= 0 && "opacity-50",
                )}
              >
                {item.value}
                {item.stock <= 0 && " (خلص)"}
              </button>
            ))}
          </div>
        </div>
      )}

      <p className="text-sm text-muted">
        {variant && variant.stock > 0
          ? `متوفر ${variant.stock} قطعة — السعر ${formatMoney(variant.price)}`
          : "الدرجة دي خلصت، اختاري درجة تانية"}
      </p>

      <div className="flex flex-col gap-2 sm:flex-row">
        {soldOut ? (
          <button
            type="button"
            disabled
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-rose-dark text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <ShoppingBag className="size-4" />
            خلص من المخزن
          </button>
        ) : (
          <a
            href={whatsappHref(
              `مرحبا، عايزة أطلب ${productName}${variant ? ` — ${variant.value}` : ""} (${productSlug})`,
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-rose-dark text-sm font-medium text-white transition-colors hover:bg-ink"
          >
            <MessageCircle className="size-4" />
            اطلبي على واتساب
          </a>
        )}
        <a
          href={whatsappHref(
            `مرحبا، عايزة أسأل عن ${productName}${variant ? ` — ${variant.value}` : ""}`,
          )}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-rose-dark text-sm font-medium text-rose-dark transition-colors hover:bg-blush"
        >
          <MessageCircle className="size-4" />
          اسألي على واتساب
        </a>
      </div>
      <p className="text-[11px] text-muted">
        الطلب بيتم على واتساب دلوقتي — السلة والدفع بالمحافظ هتيجي في المرحلة الجاية.
      </p>
    </div>
  );
}
