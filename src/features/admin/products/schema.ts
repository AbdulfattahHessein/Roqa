import { z } from "zod";

/**
 * One schema, two uses: the browser form and the server action validate with the
 * same rules, so the client cannot drift from what the server accepts.
 */
export const imageSchema = z.object({
  url: z.string().trim().min(1, "لازم صورة"),
  alt: z.string().trim().max(160).default(""),
});

export const variantSchema = z.object({
  name: z.string().trim().min(1, "اسم الدرجة مطلوب").max(60),
  value: z.string().trim().min(1, "القيمة مطلوبة").max(60),
  sku: z.string().trim().min(1, "الكود مطلوب").max(60),
  stock: z.coerce.number().int().min(0, "المخزون مينفعش يكون سالب").max(100000),
  priceDeltaPounds: z.coerce.number().min(-100000).max(100000).default(0),
});

export const productFormSchema = z
  .object({
    name: z.string().trim().min(2, "اسم المنتج قصير").max(120),
    slug: z
      .string()
      .trim()
      .min(2)
      .max(120)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "الرابط بالإنجليزي بحروف صغيرة وشرطات بس"),
    categoryId: z.string().min(1, "اختاري القسم"),
    tagline: z.string().trim().max(160).default(""),
    description: z.string().trim().max(4000).default(""),
    ingredients: z.string().trim().max(2000).default(""),
    howToUse: z.string().trim().max(2000).default(""),
    pricePounds: z.coerce.number().min(1, "السعر لازم يكون أكبر من صفر").max(100000),
    salePricePounds: z.coerce.number().min(0).max(100000).optional(),
    status: z.enum(["DRAFT", "PUBLISHED"]),
    featured: z.coerce.boolean().default(false),
    images: z.array(imageSchema).min(1, "ضيفي صورة واحدة على الأقل").max(8),
    variants: z.array(variantSchema).min(1, "ضيفي درجة واحدة على الأقل"),
  })
  .refine(
    (data) => !data.salePricePounds || data.salePricePounds < data.pricePounds,
    { message: "سعر الخصم لازم يكون أقل من السعر الأساسي", path: ["salePricePounds"] },
  );

export type ProductFormValues = z.infer<typeof productFormSchema>;

export type FormState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> };
