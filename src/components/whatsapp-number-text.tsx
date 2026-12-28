import { whatsappDisplay, whatsappHref } from "@/features/catalog/whatsapp";

/**
 * The store's WhatsApp number as readable text. Tappable, so it still opens the
 * chat, and left-to-right isolated so the digits cannot be reordered inside
 * Arabic text.
 */
export function WhatsappNumberText({ className }: { className?: string }) {
  return (
    <a
      href={whatsappHref("عايزة أسأل عن منتج من روقا")}
      target="_blank"
      rel="noreferrer"
      dir="ltr"
      style={{ unicodeBidi: "isolate" }}
      className={className}
    >
      {whatsappDisplay()}
    </a>
  );
}
