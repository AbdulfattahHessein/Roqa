import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { DateText } from "@/components/date-text";
import { STOCK_LABEL } from "@/domain/stock";
import { ProductGallery } from "@/features/catalog/components/product-gallery";
import { Price } from "@/features/catalog/components/price";
import { RatingStars } from "@/features/catalog/components/rating-stars";
import { ReviewSummary } from "@/features/catalog/components/review-summary";
import { VariantPicker } from "@/features/catalog/components/variant-picker";
import { getProductBySlug, getPublishedSlugs } from "@/features/catalog/queries";
import { whatsappHref } from "@/features/catalog/whatsapp";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "المنتج مش موجود" };
  return {
    title: product.name,
    description: product.tagline,
    openGraph: {
      title: `${product.name} | Roqa`,
      description: product.tagline,
      type: "website",
      siteName: "Roqa | روقا",
      locale: "ar_EG",
      url: `/product/${product.slug}`,
      images: product.image ? [{ url: product.image.url }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Roqa`,
      description: product.tagline,
      images: product.image ? [product.image.url] : undefined,
    },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pt-6 pb-24 md:pb-6">
      <nav className="flex items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-rose-dark">الرئيسية</Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category.slug}`} className="hover:text-rose-dark">
          {product.category.name}
        </Link>
        <span>/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="mt-5 grid gap-8 md:grid-cols-2">
        <ProductGallery images={product.images} name={product.name} />

        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs text-muted">{product.category.name}</p>
            <h1 className="mt-1 text-2xl font-semibold leading-9 text-ink">{product.name}</h1>
            <p className="mt-2 text-sm leading-7 text-muted">{product.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <RatingStars average={product.rating.average} count={product.rating.count} size="md" />
            <span className="text-xs text-muted">·</span>
            <span className="text-xs text-muted">{STOCK_LABEL[product.stock]}</span>
          </div>

          <Price price={product.price} size="lg" />

          <div className="h-px bg-line" />

          <VariantPicker variants={product.variants} productName={product.name} productSlug={product.slug} />

          <div className="mt-2 flex flex-col divide-y divide-line rounded-2xl border border-line bg-white">
            <Detail title="عن المنتج" body={product.description} />
            <Detail title="المكونات" body={product.ingredients} />
            <Detail title="طريقة الاستخدام" body={product.howToUse} />
          </div>
        </div>
      </div>

      <section className="mt-12" id="reviews">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-ink">التقييمات</h2>
          <a
            href={whatsappHref(`عايزة أقيّم ${product.name}`)}
            className="inline-flex items-center gap-1.5 text-xs text-rose-dark hover:underline"
          >
            <MessageCircle className="size-3.5" />
            عندك تجربة؟ ابعتيها على واتساب
          </a>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-[320px_1fr]">
          <ReviewSummary rating={product.rating} />
          <div className="flex flex-col gap-3">
            {product.reviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-white p-6 text-center text-sm text-muted">
                لسه مفيش تقييمات على المنتج ده.
              </div>
            ) : (
              product.reviews.slice(0, 6).map((review) => (
                <div key={review.id} className="rounded-2xl border border-line bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-ink">{review.authorName}</p>
                    <RatingStars average={review.rating} count={0} showValue={false} />
                  </div>
                  <p className="mt-2 text-sm leading-7 text-muted">{review.body}</p>
                  <p className="mt-2 text-[11px] text-muted">
                    <DateText value={review.createdAt} />
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function Detail({ title, body }: { title: string; body: string }) {
  if (!body) return null;
  return (
    <details className="group p-4" open>
      <summary className="cursor-pointer list-none text-sm font-medium text-ink">{title}</summary>
      <p className="mt-2 text-sm leading-8 text-muted">{body}</p>
    </details>
  );
}
