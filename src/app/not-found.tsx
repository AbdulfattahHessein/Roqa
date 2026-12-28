import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid min-h-[60vh] w-full max-w-md place-items-center px-4 text-center">
      <div>
        <p className="text-4xl font-semibold text-rose-dark">404</p>
        <p className="mt-3 text-sm text-ink">الصفحة أو المنتج ده مش موجود.</p>
        <Link
          href="/shop"
          className="mt-5 inline-flex h-10 items-center rounded-full bg-rose-dark px-5 text-sm text-white"
        >
          رجوع للمتجر
        </Link>
      </div>
    </div>
  );
}
