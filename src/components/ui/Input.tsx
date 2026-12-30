import * as React from "react";
import { cn } from "@/utils/cn";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => (
  <input
    ref={ref}
    type={type}
    className={cn(
      "flex w-full rounded-2xl border border-ink/12 bg-cream-0/90 px-4 py-3.5 font-mono text-sm text-ink placeholder:text-ink-soft/60 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-terracotta disabled:opacity-50",
      className,
    )}
    {...props}
  />
));
Input.displayName = "Input";
