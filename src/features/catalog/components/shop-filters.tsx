import Link from "next/link";
import { Search } from "lucide-react";
import type { CategoryView } from "../view-models";
import { cn } from "@/lib/utils";
import { actionMd, actionSolid } from "@/components/ui/action";

/**
 * Filters are plain links and a GET form: the URL is the state, so the page stays
 * cacheable, shareable and works without JavaScript.
 */
export function ShopFilters({
  categories,
  activeCategory,
  search,
  sort,
  resultCount,
}: {
  categories: CategoryView[];
  activeCategory?: string;
  search?: string;
  sort?: string;
  resultCount: number;
}) {
  return (
    <div className="flex flex-col gap-5">
      <form action="/shop" className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted" />
          <input
            name="q"
            defaultValue={search ?? ""}
            placeholder="ابحثي باسم المنتج أو المكون…"
            className="h-11 w-full rounded-full border border-line bg-white pr-10 pl-4 text-sm outline-none focus-visible:border-rose"
          />
        </div>
        {activeCategory && <input type="hidden" name="category" value={activeCategory} />}
        {sort && <input type="hidden" name="sort" value={sort} />}
        <button
          type="submit"
          className={cn(actionSolid, actionMd, "w-full sm:w-auto")}
        >
          ابحثي
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        <FilterChip href={buildHref({ search, sort })} active={!activeCategory} label="الكل" />
        {categories.map((category) => (
          <FilterChip
            key={category.id}
            href={buildHref({ search, sort, category: category.slug })}
            active={activeCategory === category.slug}
            label={`${category.name} (${category.productCount})`}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <span>{resultCount} منتج</span>
        <div className="flex items-center gap-2">
          <span className="text-xs">ترتيب:</span>
          {[
            { key: "newest", label: "الأحدث" },
            { key: "price_asc", label: "الأرخص" },
            { key: "price_desc", label: "الأغلى" },
          ].map((option) => (
            <Link
              key={option.key}
              href={buildHref({ search, category: activeCategory, sort: option.key })}
              className={cn(
                "inline-flex h-8 items-center rounded-full px-3 text-xs transition",
                (sort ?? "newest") === option.key ? "bg-ink text-white" : "bg-white text-ink hover:bg-sand",
              )}
            >
              {option.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function FilterChip({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-8 items-center rounded-full border px-4 text-xs transition",
        active ? "border-rose-dark bg-blush text-rose-dark" : "border-line bg-white text-ink hover:border-rose",
      )}
    >
      {label}
    </Link>
  );
}

function buildHref(params: { search?: string; category?: string; sort?: string }): string {
  const search = new URLSearchParams();
  if (params.search) search.set("q", params.search);
  if (params.category) search.set("category", params.category);
  if (params.sort && params.sort !== "newest") search.set("sort", params.sort);
  const query = search.toString();
  return query ? `/shop?${query}` : "/shop";
}
