import * as React from "react";
import { cn } from "@/lib/utils";

/** Native select, styled to match: keyboard, mobile and RTL behaviour come free. */
export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      "h-10 w-full appearance-none rounded-xl border border-line bg-white px-3 text-sm text-ink shadow-sm outline-none transition focus-visible:border-rose focus-visible:ring-2 focus-visible:ring-rose/20",
      className,
    )}
    {...props}
  >
    {children}
  </select>
));
Select.displayName = "Select";
