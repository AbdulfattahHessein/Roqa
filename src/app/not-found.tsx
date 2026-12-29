import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/features/catalog/whatsapp";
import { cn } from "@/lib/utils";
import { actionLg, actionOutline, actionSm, actionSolid } from "@/components/ui/action";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col items-center justify-center px-4 text-center">
      <Link href="/" className="text-2xl font-semibold tracking-[0.2em] text-rose-dark">
        ROQA
      </Link>
      <p className="mt-8 text-4xl font-semibold text-rose-dark">404</p>
      <p className="mt-3 text-sm leading-7 text-ink">
        الصفحة أو المنتج ده مش موجود. يمكن اللينك قديم، أو المنتج اتشال من المتجر.
      </p>
      <div className="mt-6 flex w-full flex-col gap-3">
        <Link href="/shop" className={cn(actionSolid, actionLg, "w-full")}>
          اتصفحي المتجر
        </Link>
        <a
          href={whatsappHref("مرحبا، عايزة أسأل عن منتج مش لاقياه على الموقع")}
          target="_blank"
          rel="noreferrer"
          className={cn(actionOutline, actionSm, "self-center")}
        >
          <MessageCircle className="size-4" />
          كلميني على واتساب
        </a>
      </div>
    </div>
  );
}
