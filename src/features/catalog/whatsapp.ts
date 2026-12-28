const NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "201000000000";

/** Single place that knows how to reach the store on WhatsApp. */
export function whatsappHref(message: string): string {
  return `https://wa.me/${NUMBER}?text=${encodeURIComponent(message)}`;
}

/**
 * The same number, written the way a shopper in Egypt reads it: +20 11 03385969.
 * Derived from the config above so the readable form can never drift from the
 * link that actually opens the chat.
 */
export function whatsappDisplay(): string {
  const digits = NUMBER.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("20")) {
    const rest = digits.slice(2);
    return `+20 ${rest.slice(0, 2)} ${rest.slice(2)}`;
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return `+20 ${digits.slice(1, 3)} ${digits.slice(3)}`;
  }
  return digits.startsWith("+") ? digits : `+${digits}`;
}
