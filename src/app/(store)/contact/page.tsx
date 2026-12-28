import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Truck } from "lucide-react";
import { WhatsappNumberText } from "@/components/whatsapp-number-text";
import { whatsappHref } from "@/features/catalog/whatsapp";
import { cn } from "@/lib/utils";
import { actionLg, actionSolid } from "@/components/ui/action";

export const metadata: Metadata = {
  title: "تواصلي معانا",
  description: "رقم واتساب روقا، ومواعيد الرد، والشحن لكل محافظات مصر.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-semibold text-ink sm:text-3xl">تواصلي معانا</h1>
      <p className="mt-3 max-w-xl text-sm leading-8 text-muted">
        لو عندك سؤال عن منتج، أو عايزة تعرفي حاجة عن طلبك، ابعتيلنا على واتساب وبنرد عليكِ في نفس اليوم.
      </p>

      <div className="mt-8 rounded-3xl bg-sand p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-white text-rose-dark">
            <MessageCircle className="size-5" />
          </span>
          <div>
            <p className="text-sm text-muted">واتساب روقا</p>
            <p className="text-lg font-semibold text-ink">
              <WhatsappNumberText className="text-ink underline-offset-4 hover:text-rose-dark hover:underline" />
            </p>
          </div>
        </div>

        <a
          href={whatsappHref("مرحبا، عايزة أستشير في منتج من روقا")}
          target="_blank"
          rel="noreferrer"
          className={cn(actionSolid, actionLg, "mt-6 w-full sm:w-auto")}
        >
          <MessageCircle className="size-4" />
          افتحي محادثة واتساب
        </a>

        <ul className="mt-8 space-y-4 text-sm text-muted">
          <li className="flex items-start gap-3">
            <Clock className="mt-0.5 size-4 shrink-0 text-rose-dark" />
            <span>بنرد من ١٠ الصبح لـ ٨ بالليل، من السبت للخميس.</span>
          </li>
          <li className="flex items-start gap-3">
            <Truck className="mt-0.5 size-4 shrink-0 text-rose-dark" />
            <span>الشحن لكل محافظات مصر في ٢-٤ أيام عمل، ومجاني فوق ٧٥٠ ج.م.</span>
          </li>
          <li className="flex items-start gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-rose-dark" />
            <span>الدفع عند الاستلام أو فودافون كاش وإنستاباي وأي محفظة إلكترونية.</span>
          </li>
          <li className="flex items-start gap-3">
            <MessageCircle className="mt-0.5 size-4 shrink-0 text-rose-dark" />
            <span>بنأكد كل طلب على واتساب قبل الشحن.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
