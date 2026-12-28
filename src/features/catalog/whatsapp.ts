const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "201000000000";

/** Single place that knows how to reach the store on WhatsApp. */
export function whatsappHref(message: string): string {
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
}
