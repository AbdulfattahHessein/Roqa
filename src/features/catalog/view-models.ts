import type { Money } from "@/domain/money";
import type { PriceBreakdown } from "@/domain/pricing";
import type { RatingSummary } from "@/domain/rating";
import type { StockStatus } from "@/domain/stock";

export interface ProductCardView {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: PriceBreakdown;
  rating: RatingSummary;
  stock: StockStatus;
  image: { url: string; alt: string } | null;
  category: { name: string; slug: string };
}

export interface ProductVariantView {
  id: string;
  name: string;
  value: string;
  sku: string;
  stock: number;
  price: Money;
}

export interface ReviewView {
  id: string;
  authorName: string;
  rating: number;
  body: string;
  createdAt: Date;
}

export interface ProductDetailView extends ProductCardView {
  description: string;
  ingredients: string;
  howToUse: string;
  images: { id: string; url: string; alt: string }[];
  variants: ProductVariantView[];
  reviews: ReviewView[];
}

export interface CategoryView {
  id: string;
  slug: string;
  name: string;
  productCount: number;
}
