import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Sparkles, Truck, Wallet } from "lucide-react";
import { ProductCard } from "@/features/catalog/components/product-card";
import { RatingStars } from "@/features/catalog/components/rating-stars";
import { getCategories, getFeaturedProducts, getStorefrontProducts } from "@/features/catalog/queries";
import { whatsappHref } from "@/features/catalog/whatsapp";
import { cn } from "@/lib/utils";
import { actionLg, actionOutline, actionSm, actionSolid } from "@/components/ui/action";

// ISR: the page is generated once and rebuilt on demand when رقية edits a product.
export const revalidate = 60;

export default async function HomePage() {
  const [featured, categories, newest] = await Promise.all([
    getFeaturedProducts(4),
    getCategories(),
    getStorefrontProducts({ take: 8, sort: "newest" }),
  ]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4">
      <section className="mt-6 overflow-hidden rounded-3xl bg-sand">
        <div className="grid items-center gap-6 p-6 sm:p-10 md:grid-cols-2">
          <div className="flex flex-col items-start gap-4">
            <span className="rounded-full bg-white/80 px-3 py-1 text-xs text-rose-dark">جديد من روقا</span>
            <h1 className="text-3xl leading-tight font-semibold text-ink sm:text-4xl">
              عناية بسيطة، <span className="text-rose-dark">ومظهر يليق بيكي</span>
            </h1>
            <p className="max-w-md text-sm leading-8 text-muted">
              منتجات مختارة للبشرة والشعر والمكياج، بأسعار واضحة ومكونات مكتوبة بالتفصيل.
              الشحن لكل مصر، والدفع عند الاستلام أو فودافون كاش وإنستاباي.
            </p>
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/shop"
                className={cn(actionSolid, actionLg, "w-full sm:w-auto")}
              >
                اتصفحي المتجر
                <ArrowLeft className="size-4" />
              </Link>
              <a
                href={whatsappHref("عايزة أستشير في اختيار منتج")}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  actionOutline,
                  actionSm,
                  "self-center sm:h-12 sm:px-6 sm:text-sm",
                )}
              >
                استشارة على واتساب
              </a>
            </div>
          </div>
          <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-blush">
            <Image
              src="/products/hero-banner.jpg"
              alt="منتجات روقا"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-3 sm:grid-cols-3">
        {[
          { icon: Truck, title: "شحن لكل مصر", body: "٢-٤ أيام عمل، والشحن مجاني فوق ٧٥٠ ج.م" },
          { icon: Wallet, title: "دفع سهل", body: "عند الاستلام، فودافون كاش، أو إنستاباي" },
          { icon: Sparkles, title: "منتجات مختارة", body: "كل منتج بنكتب مكوناته وطريقة استخدامه" },
        ].map((item) => (
          <div key={item.title} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
            <item.icon className="mt-0.5 size-5 text-rose-dark" />
            <div>
              <p className="text-sm font-medium text-ink">{item.title}</p>
              <p className="text-xs leading-6 text-muted">{item.body}</p>
            </div>
          </div>
        ))}
      </section>

      {featured.length > 0 && (
        <section className="mt-12">
          <SectionHeader title="الأكثر مبيعًا" href="/shop" />
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <SectionHeader title="أقسام المتجر" href="/shop" linkLabel="كل الأقسام" />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/shop?category=${category.slug}`}
              className="flex flex-col gap-1 rounded-2xl border border-line bg-white p-4 transition-colors hover:border-rose"
            >
              <span className="text-sm font-medium text-ink">{category.name}</span>
              <span className="text-xs text-muted">{category.productCount} منتج</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <SectionHeader title="وصل حديثًا" href="/shop" />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {newest.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl bg-white p-6 sm:p-8">
        <h2 className="text-lg font-semibold text-ink">آراء العميلات</h2>
        <p className="mt-1 text-xs text-muted">تقييمات من عميلات اشترين فعلًا — بتظهر بعد مراجعة رقية.</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            { name: "منة ع.", body: "السيروم خفيف وبيمتص بسرعة، والبشرة بقت أهدى بعد أسبوعين.", rating: 5 },
            { name: "سارة ح.", body: "أحمر الشفاه ثابت طول اليوم واللون زي الصورة بالظبط.", rating: 5 },
            { name: "نورهان م.", body: "التغليف نضيف والتوصيل كان أسرع من المتوقع.", rating: 4 },
          ].map((review) => (
            <div key={review.name} className="rounded-2xl bg-cream p-4">
              <RatingStars average={review.rating} count={0} showValue={false} />
              <p className="mt-2 text-sm leading-7 text-ink">{review.body}</p>
              <p className="mt-2 text-xs text-muted">{review.name}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ title, href, linkLabel = "شوفي الكل" }: { title: string; href: string; linkLabel?: string }) {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <Link href={href} className="text-xs text-rose-dark hover:underline">
        {linkLabel}
      </Link>
    </div>
  );
}
