"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { productRepository } from "@/server/container";
import { requireAdmin } from "@/features/auth/session";
import { productFormSchema, type FormState } from "./schema";
import { ProductAdminService } from "./service";

const service = new ProductAdminService(productRepository);

/** Everything an admin edit can change, in one place: on-demand ISR. */
function revalidateStorefront(slug?: string) {
  revalidatePath("/");
  revalidatePath("/shop");
  if (slug) revalidatePath(`/product/${slug}`);
  revalidatePath("/admin/products");
}

export async function saveProductAction(
  productId: string | null,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const raw = {
    name: formData.get("name"),
    slug: formData.get("slug"),
    categoryId: formData.get("categoryId"),
    tagline: formData.get("tagline"),
    description: formData.get("description"),
    ingredients: formData.get("ingredients"),
    howToUse: formData.get("howToUse"),
    pricePounds: formData.get("pricePounds"),
    salePricePounds: formData.get("salePricePounds") || undefined,
    status: formData.get("status"),
    featured: formData.get("featured") === "on" || formData.get("featured") === "true",
    images: parseJsonField(formData.get("images")),
    variants: parseJsonField(formData.get("variants")),
  };

  const parsed = productFormSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "راجعي الحقول اللي تحتها خط.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  try {
    const saved = await service.save(productId, parsed.data);
    revalidateStorefront(saved.slug);
    redirect("/admin/products?saved=1");
  } catch (error) {
    // redirect() throws, so only real failures reach here
    if (isRedirectError(error)) throw error;
    const message = error instanceof Error ? error.message : "حصل خطأ غير متوقع";
    return { status: "error", message: `مقدرتش أحفظ: ${message}` };
  }
}

export async function toggleStatusAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = formData.get("status") === "PUBLISHED" ? "PUBLISHED" : "DRAFT";
  if (!id) return;
  await service.toggleStatus(id, status);
  revalidateStorefront();
}

export async function deleteProductAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await service.remove(id);
  revalidateStorefront();
  redirect("/admin/products");
}

function parseJsonField(value: FormDataEntryValue | null): unknown {
  if (typeof value !== "string" || !value) return [];
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
}

function isRedirectError(error: unknown): boolean {
  return typeof error === "object" && error !== null && "digest" in error &&
    String((error as { digest?: string }).digest).startsWith("NEXT_REDIRECT");
}
