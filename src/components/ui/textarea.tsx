import * as React from "react";
import { cn } from "@/lib/utils";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex min-h-24 w-full rounded-xl border border-line bg-white px-3 py-2 text-sm leading-7 text-ink shadow-sm outline-none transition placeholder:text-muted/70 focus-visible:border-rose focus-visible:ring-2 focus-visible:ring-rose/20",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
