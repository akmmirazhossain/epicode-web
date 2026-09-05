import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-r from-primary to-primary-dark text-white shadow-[0_8px_25px_rgba(25,167,206,0.35)] hover:shadow-[0_12px_32px_rgba(25,167,206,0.55)] hover:scale-[1.03] active:scale-[0.98]",
        primaryBlue:
          "bg-btn-blue hover:bg-btn-blue-hover text-white shadow-[0_8px_25px_rgba(79,107,247,0.35)] hover:shadow-[0_12px_32px_rgba(79,107,247,0.5)] hover:scale-[1.03] active:scale-[0.98]",
        outline:
          "border border-white/20 hover:border-primary text-white bg-transparent hover:bg-primary/10",
        pillSecondary:
          "bg-[#161a1e] border border-white/10 hover:border-white/20 hover:bg-[#1e2329] text-white/90 hover:text-white pl-1.5 pr-6 py-1.5",
        ghost:
          "hover:bg-white/10 text-white/80 hover:text-white",
        glass:
          "bg-white/5 border border-white/10 text-white hover:bg-primary/20 hover:border-primary/50 hover:text-white",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-7 py-3.5 text-base",
        icon: "h-10 w-10 p-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
