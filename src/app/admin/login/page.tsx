import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/features/auth/components/login-form";
import { getAdminSession } from "@/features/auth/session";

export const metadata: Metadata = { title: "دخول لوحة التحكم" };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <div className="grid min-h-screen place-items-center bg-cream px-4">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-white p-7 shadow-[0_10px_40px_rgba(42,35,32,0.06)]">
        <div className="mb-6 text-center">
          <p className="text-xl font-semibold tracking-[0.25em] text-rose-dark">ROQA</p>
          <p className="mt-1 text-sm text-muted">لوحة تحكم المتجر</p>
        </div>
        <LoginForm />
        <p className="mt-5 text-center text-[11px] text-muted">
          <Link href="/" className="hover:text-rose-dark">رجوع للمتجر</Link>
        </p>
      </div>
    </div>
  );
}
