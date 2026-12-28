import Link from "next/link";
import { LayoutDashboard, LogOut, Package, Plus, Store } from "lucide-react";
import { logoutAction } from "@/features/auth/actions";
import { requireAdmin } from "@/features/auth/session";

const links = [
  { href: "/admin", label: "نظرة عامة", icon: LayoutDashboard },
  { href: "/admin/products", label: "المنتجات", icon: Package },
  { href: "/admin/products/new", label: "منتج جديد", icon: Plus },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();

  return (
    <div className="flex min-h-screen flex-col bg-cream md:flex-row">
      <aside className="border-b border-line bg-white md:w-64 md:border-b-0 md:border-l">
        <div className="flex items-center justify-between p-4 md:block">
          <div>
            <p className="text-lg font-semibold tracking-[0.2em] text-rose-dark">ROQA</p>
            <p className="text-[11px] text-muted">لوحة التحكم</p>
          </div>
          <div className="flex items-center gap-2 md:mt-4 md:flex-col md:items-stretch">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[11px] text-ink"
            >
              <Store className="size-3.5" />
              المتجر
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[11px] text-muted transition-colors hover:text-rose-dark"
              >
                <LogOut className="size-3.5" />
                خروج
              </button>
            </form>
          </div>
        </div>
        <p className="hidden px-5 pb-2 text-[10px] text-muted md:block">داخلة كـ {session.sub}</p>
        <nav className="flex gap-1 overflow-x-auto px-2 pb-3 md:flex-col md:px-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex shrink-0 items-center gap-2 rounded-xl px-3 py-2 text-sm text-ink transition-colors hover:bg-sand"
            >
              <link.icon className="size-4 text-muted" />
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-4 sm:p-6">{children}</main>
    </div>
  );
}
