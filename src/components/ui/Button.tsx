"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[13px] font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-ink text-cream-0 shadow-sm hover:bg-terracotta-deep hover:shadow-[0_12px_28px_rgba(199,106,66,0.25)]",
        outline:
          "border border-ink/15 bg-cream-0/70 text-ink backdrop-blur-md hover:border-ink/40 hover:bg-cream-0",
        ghost: "text-ink-soft hover:bg-ink/5 hover:text-ink",
        accent: "bg-terracotta text-cream-0 hover:bg-terracotta-deep",
        sage: "bg-sage text-cream-0 hover:brightness-95",
      },
      size: {
        default: "px-5 py-2.5",
        sm: "px-3.5 py-1.5 text-[12px]",
        lg: "px-7 py-3.5 text-[14px]",
        icon: "h-9 w-9 p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
