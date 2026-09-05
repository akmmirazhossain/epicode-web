import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/src/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wider transition-colors",
  {
    variants: {
      variant: {
        default:
          "border border-primary/30 bg-primary/10 text-primary shadow-[0_0_15px_rgba(25,167,206,0.15)]",
        secondary:
          "border border-secondary/30 bg-secondary/10 text-secondary",
        emerald:
          "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
        amber:
          "border border-amber-400/40 bg-amber-400/10 text-amber-300",
        glass:
          "border border-white/10 bg-white/5 text-white/90 backdrop-blur-md",
        outline:
          "border border-white/20 text-white/80",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {
  className?: string;
  children?: React.ReactNode;
}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
