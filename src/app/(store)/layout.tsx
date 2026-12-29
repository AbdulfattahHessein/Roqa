import Link from "next/link";
import { MessageCircle, Search } from "lucide-react";
import { whatsappHref } from "@/features/catalog/whatsapp";
import { cn } from "@/lib/utils";
import { actionSolid, actionXs } from "@/components/ui/action";
import { WhatsappNumberText } from "@/components/whatsapp-number-text";

const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/shop", label: "المتجر" },
  { href: "/shop?category=al3enaya-bel-bashra", label: "العناية بالبشرة" },
  { href: "/shop?category=el-makeup", label: "المكياج" },
];

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-line/80 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-[0.2em] text-rose-dark">ROQA</span>
            <span className="text-xs text-muted">روقا</span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm text-ink/80 md:flex">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-rose-dark">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/shop"
              aria-label="ابحثي عن منتج"
              className="grid size-8 place-items-center rounded-full border border-line bg-white text-ink transition-colors hover:border-rose md:size-9"
            >
              <Search className="size-3.5 md:size-4" />
            </Link>
            <a
              href={whatsappHref("عايزة أسأل عن منتج من روقا")}
              target="_blank"
              rel="noreferrer"
              className={cn(
                actionSolid,
                actionXs,
                "gap-1.5 text-[11px] md:h-9 md:gap-2 md:px-4 md:text-xs",
              )}
            >
              <MessageCircle className="size-3.5 md:size-4" />
              واتساب
            </a>
          </div>
        </div>
        <div className="border-t border-line/70 md:hidden">
          <nav className="mx-auto flex w-full max-w-6xl items-center gap-4 overflow-x-auto px-4 py-2 text-xs text-ink/80">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className="whitespace-nowrap transition-colors hover:text-rose-dark">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-line bg-sand/60 pb-20 md:pb-0">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold tracking-[0.2em] text-rose-dark">ROQA</p>
            <p className="mt-2 max-w-xs text-sm leading-7 text-muted">
              منتجات عناية ومكياج مختارة بعناية. الشحن لكل محافظات مصر، والدفع عند الاستلام أو فودافون كاش وإنستاباي.
            </p>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-medium text-ink">تسوقي</p>
            <ul className="space-y-2 text-muted">
              <li><Link href="/shop">كل المنتجات</Link></li>
              <li><Link href="/shop?category=el-makeup">المكياج</Link></li>
              <li><Link href="/shop?category=al3enaya-bel-bashra">العناية بالبشرة</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="mb-3 font-medium text-ink">مساعدة</p>
            <ul className="space-y-2 text-muted">
              <li>
                <a href={whatsappHref("عايزة أعرف تفاصيل الشحن والاستبدال")} className="hover:text-rose-dark">
                  الشحن والاستبدال
                </a>
              </li>
              <li>
                <a href={whatsappHref("محتاجة مساعدة في طلب")} className="hover:text-rose-dark">
                  كلميني على واتساب
                </a>
              </li>
              <li>
                <span className="text-muted/80">واتساب: </span>
                <WhatsappNumberText className="text-ink hover:text-rose-dark" />
              </li>
              <li><Link href="/contact" className="hover:text-rose-dark">تواصلي معانا</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line/70 py-4 text-center text-xs text-muted">
          © {new Date().getFullYear()} Roqa — كل الحقوق محفوظة
        </div>
      </footer>
    </div>
  );
}
