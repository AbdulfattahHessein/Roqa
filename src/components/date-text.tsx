import { formatDate } from "@/lib/dates";

/**
 * Prints a date as its own left-to-right island inside Arabic text, so the
 * day/month/year segments cannot be reordered by the bidi algorithm.
 */
export function DateText({ value, className }: { value: Date | string; className?: string }) {
  return (
    <time
      dateTime={typeof value === "string" ? value : value.toISOString()}
      dir="ltr"
      style={{ unicodeBidi: "isolate" }}
      className={className}
    >
      {formatDate(value)}
    </time>
  );
}
