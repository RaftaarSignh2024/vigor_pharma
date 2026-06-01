import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "glass" | "white";
  size?: "default" | "sm" | "lg" | "icon";
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-full text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:scale-105 active:scale-95 duration-300",
          {
            "bg-[var(--color-medical-blue)] text-white hover:bg-[var(--color-medical-blue-light)] shadow-lg shadow-blue-900/20": variant === "default",
            "border-2 border-[var(--color-medical-blue)] text-[var(--color-medical-blue)] hover:bg-[var(--color-medical-blue)] hover:text-white": variant === "outline",
            "hover:bg-accent hover:text-accent-foreground": variant === "ghost",
            "glass text-[var(--color-medical-blue-dark)] hover:bg-white": variant === "glass",
            "bg-white text-[var(--color-medical-blue)] shadow-lg hover:shadow-xl": variant === "white",
            "h-10 px-6 py-2": size === "default",
            "h-9 px-4": size === "sm",
            "h-14 px-10 text-base": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
