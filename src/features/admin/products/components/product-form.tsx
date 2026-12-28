"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { ArrowDown, ArrowUp, ImagePlus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { saveProductAction } from "../actions";
import type { FormState } from "../schema";

interface ImageRow {
  url: string;
  alt: string;
}

interface VariantRow {
  name: string;
  value: string;
  sku: string;
  stock: number;
  priceDeltaPounds: number;
}

export interface ProductFormInitial {
  name: string;
  slug: string;
  categoryId: string;
  tagline: string;
  description: string;
  ingredients: string;
  howToUse: string;
  pricePounds: number;
  salePricePounds?: number;
  status: "DRAFT" | "PUBLISHED";
  featured: boolean;
  images: ImageRow[];
  variants: VariantRow[];
}

const emptyVariant: VariantRow = { name: "الحجم", value: "", sku: "", stock: 0, priceDeltaPounds: 0 };

export function ProductForm({
  categories,
  productId = null,
  initial,
}: {
  categories: { id: string; name: string }[];
  productId?: string | null;
  initial?: ProductFormInitial;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(
    saveProductAction.bind(null, productId),
    { status: "idle" },
  );

  const [images, setImages] = useState<ImageRow[]>(initial?.images ?? []);
  const [variants, setVariants] = useState<VariantRow[]>(
    initial?.variants ?? [{ ...emptyVariant, value: "50 مل", sku: "", stock: 12 }],
  );

  const fieldError = (field: string) =>
    state.status === "error" ? state.fieldErrors?.[field]?.[0] : undefined;

  function moveImage(index: number, direction: -1 | 1) {
    const next = [...images];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setImages(next);
  }

  return (
    <form action={formAction} className="grid gap-4 lg:grid-cols-[1fr_360px]">
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      <input type="hidden" name="variants" value={JSON.stringify(variants)} />

      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader><CardTitle>بيانات المنتج</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <Field label="اسم المنتج" error={fieldError("name")}>
              <Input name="name" defaultValue={initial?.name} placeholder="سيروم فيتامين سي" required />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="رابط المنتج (إنجليزي)" error={fieldError("slug")}>
                <Input name="slug" defaultValue={initial?.slug} placeholder="vitamin-c-serum" dir="ltr" required />
              </Field>
              <Field label="القسم" error={fieldError("categoryId")}>
                <Select name="categoryId" defaultValue={initial?.categoryId} required>
                  <option value="">اختاري القسم</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>{category.name}</option>
                  ))}
                </Select>
              </Field>
            </div>
            <Field label="سطر تعريفي قصير" error={fieldError("tagline")}>
              <Input name="tagline" defaultValue={initial?.tagline} placeholder="سيروم مركّز يوحّد لون البشرة" />
            </Field>
            <Field label="الوصف" error={fieldError("description")}>
              <Textarea name="description" defaultValue={initial?.description} rows={4} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="المكونات" error={fieldError("ingredients")}>
                <Textarea name="ingredients" defaultValue={initial?.ingredients} rows={4} />
              </Field>
              <Field label="طريقة الاستخدام" error={fieldError("howToUse")}>
                <Textarea name="howToUse" defaultValue={initial?.howToUse} rows={4} />
              </Field>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>الصور</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-3">
            {images.length === 0 && <p className="text-xs text-muted">ضيفي صورة واحدة على الأقل.</p>}
            {images.map((image, index) => (
              <div key={index} className="flex items-center gap-3 rounded-xl border border-line bg-cream/50 p-2">
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-sand">
                  {image.url && <Image src={image.url} alt="" fill sizes="56px" className="object-cover" />}
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <Input
                    value={image.url}
                    dir="ltr"
                    placeholder="/products/example-1.jpg"
                    onChange={(event) =>
                      setImages(images.map((row, i) => (i === index ? { ...row, url: event.target.value } : row)))
                    }
                  />
                  <Input
                    value={image.alt}
                    placeholder="وصف الصورة (للـ SEO)"
                    onChange={(event) =>
                      setImages(images.map((row, i) => (i === index ? { ...row, alt: event.target.value } : row)))
                    }
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <Button type="button" variant="ghost" size="icon" onClick={() => moveImage(index, -1)} aria-label="فوق">
                    <ArrowUp className="size-4" />
                  </Button>
                  <Button type="button" variant="ghost" size="icon" onClick={() => moveImage(index, 1)} aria-label="تحت">
                    <ArrowDown className="size-4" />
                  </Button>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="حذف الصورة"
                  onClick={() => setImages(images.filter((_, i) => i !== index))}
                >
                  <Trash2 className="size-4 text-red-600" />
                </Button>
              </div>
            ))}
            <div className="flex flex-wrap gap-2">
              <Button type="button" variant="outline" size="sm" onClick={() => setImages([...images, { url: "", alt: "" }])}>
                <ImagePlus className="size-4" />
                ضيفي رابط صورة
              </Button>
              {SAMPLE_IMAGES.slice(0, 4).map((url) => (
                <Button
                  key={url}
                  type="button"
                  variant="subtle"
                  size="sm"
                  onClick={() => setImages([...images, { url, alt: "" }])}
                >
                  صورة عينة
                </Button>
              ))}
            </div>
            <p className="text-[11px] text-muted">
              رفع الصور من الموبايل مباشرة هيتضاف في المرحلة الجاية مع تصغير تلقائي.
            </p>
            {fieldError("images") && <p className="text-xs text-red-600">{fieldError("images")}</p>}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>الدرجات والمخزون</CardTitle></CardHeader>
          <CardContent className="flex flex-col gap-3">
            {variants.map((variant, index) => (
              <div key={index} className="grid gap-2 rounded-xl border border-line bg-cream/50 p-3 sm:grid-cols-[1fr_1fr_1fr_80px_90px_auto]">
                <Input
                  value={variant.name}
                  placeholder="النوع (الحجم/اللون)"
                  onChange={(event) =>
                    setVariants(variants.map((row, i) => (i === index ? { ...row, name: event.target.value } : row)))
                  }
                />
                <Input
                  value={variant.value}
                  placeholder="القيمة (50 مل)"
                  onChange={(event) =>
                    setVariants(variants.map((row, i) => (i === index ? { ...row, value: event.target.value } : row)))
                  }
                />
                <Input
                  value={variant.sku}
                  placeholder="الكود SKU"
                  dir="ltr"
                  onChange={(event) =>
                    setVariants(variants.map((row, i) => (i === index ? { ...row, sku: event.target.value } : row)))
                  }
                />
                <Input
                  type="number"
                  min={0}
                  value={variant.stock}
                  placeholder="المخزون"
                  onChange={(event) =>
                    setVariants(
                      variants.map((row, i) => (i === index ? { ...row, stock: Number(event.target.value) } : row)),
                    )
                  }
                />
                <Input
                  type="number"
                  step="0.01"
                  value={variant.priceDeltaPounds}
                  placeholder="فرق السعر"
                  onChange={(event) =>
                    setVariants(
                      variants.map((row, i) =>
                        i === index ? { ...row, priceDeltaPounds: Number(event.target.value) } : row,
                      ),
                    )
                  }
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="حذف الدرجة"
                  onClick={() => setVariants(variants.filter((_, i) => i !== index))}
                >
                  <Trash2 className="size-4 text-red-600" />
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="self-start"
              onClick={() => setVariants([...variants, { ...emptyVariant }])}
            >
              <Plus className="size-4" />
              ضيفي درجة
            </Button>
            {fieldError("variants") && <p className="text-xs text-red-600">{fieldError("variants")}</p>}
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader><CardTitle>السعر والنشر</CardTitle></CardHeader>
          <CardContent className="grid gap-4">
            <Field label="السعر (ج.م)" error={fieldError("pricePounds")}>
              <Input name="pricePounds" type="number" step="0.01" min="1" defaultValue={initial?.pricePounds} required />
            </Field>
            <Field label="سعر بعد الخصم (اختياري)" error={fieldError("salePricePounds")}>
              <Input
                name="salePricePounds"
                type="number"
                step="0.01"
                min="0"
                defaultValue={initial?.salePricePounds}
                placeholder="سيبيه فاضي لو مفيش خصم"
              />
            </Field>
            <Field label="الحالة" error={fieldError("status")}>
              <Select name="status" defaultValue={initial?.status ?? "DRAFT"}>
                <option value="DRAFT">مسودة (مش ظاهرة للعميلات)</option>
                <option value="PUBLISHED">منشور</option>
              </Select>
            </Field>
            <label className="flex items-center gap-2 text-sm text-ink">
              <input type="checkbox" name="featured" defaultChecked={initial?.featured} className="size-4 accent-[#a96253]" />
              يظهر في «الأكثر مبيعًا» بالصفحة الرئيسية
            </label>
          </CardContent>
        </Card>

        {state.status === "error" && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-700">{state.message}</div>
        )}

        <div className="flex gap-2">
          <Button type="submit" disabled={pending} className="flex-1">
            {pending ? "بيحفظ…" : "حفظ المنتج"}
          </Button>
        </div>
        <p className="text-[11px] leading-6 text-muted">
          بعد الحفظ، صفحات المتجر بتتحدّث أوتوماتيك — مفيش انتظار لريبيلد.
        </p>
      </div>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

const SAMPLE_IMAGES = [
  "/products/vitamin-c-serum-1.jpg",
  "/products/hydra-cream-1.jpg",
  "/products/rose-toner-1.jpg",
  "/products/matte-lipstick-1.jpg",
];
