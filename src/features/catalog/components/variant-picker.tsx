"use client";

import { useState } from "react";
import { MessageCircle, ShoppingBag } from "lucide-react";
import { formatMoney } from "@/domain/money";
import type { ProductVariantView } from "../view-models";
import { whatsappHref } from "../whatsapp";
import { cn } from "@/lib/utils";
import { actionLg, actionOutline, actionSm, actionSolid } from "@/components/ui/action";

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
  const allSoldOut = variants.length > 0 && variants.every((item) => item.stock <= 0);
  // One size means nothing to pick: the size moves into the stock line instead of
  // taking a label and a row of chips of its own.
  const singleVariant = variants.length === 1;
  const orderMessage = `مرحبا، عايزة أطلب ${productName}${variant ? ` — ${variant.value}` : ""} (${productSlug})`;

  return (
    <div className="flex flex-col gap-4">
      {!singleVariant && variants.length > 0 && (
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
        {allSoldOut
          ? "المنتج خلص من المخزن دلوقتي — كلميني على واتساب وأقولك إمتى هيرجع"
          : variant && variant.stock > 0
            ? `${singleVariant ? `${variant.value} · ` : ""}متوفر ${variant.stock} قطعة — السعر ${formatMoney(variant.price)}`
            : "الدرجة دي خلصت، اختاري درجة تانية"}
      </p>

      <p className="text-[11px] text-muted">
        شحن ٢-٤ أيام لكل مصر · مجاني فوق ٧٥٠ ج.م · الدفع عند الاستلام أو المحافظ
      </p>

      <div className="flex flex-col gap-3 sm:flex-row">
        {soldOut ? (
          <button
            type="button"
            disabled
            className={cn(actionSolid, actionLg, "w-full sm:flex-1")}
          >
            <ShoppingBag className="size-4" />
            خلص من المخزن
          </button>
        ) : (
          <a
            href={whatsappHref(orderMessage)}
            target="_blank"
            rel="noreferrer"
            className={cn(actionSolid, actionLg, "w-full sm:flex-1")}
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
          className={cn(
            actionOutline,
            actionSm,
            "self-center sm:h-12 sm:flex-1 sm:px-6 sm:text-sm",
          )}
        >
          <MessageCircle className="size-4" />
          اسألي على واتساب
        </a>
      </div>
      <p className="text-[11px] text-muted">
        الطلب بيتم على واتساب دلوقتي — السلة والدفع بالمحافظ هتيجي في المرحلة الجاية.
      </p>

      {!soldOut && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 px-4 py-3 backdrop-blur md:hidden">
          <div className="mx-auto flex max-w-6xl items-center gap-3">
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] text-muted">السعر</span>
              <span className="text-sm font-semibold text-ink">{formatMoney(variant.price)}</span>
            </div>
            <a
              href={whatsappHref(orderMessage)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-rose-dark text-sm font-medium text-white transition-colors hover:bg-ink"
            >
              <MessageCircle className="size-4" />
              اطلبي على واتساب
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
