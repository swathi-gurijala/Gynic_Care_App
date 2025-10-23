import { ButtonHTMLAttributes, ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  icon?: LucideIcon;
  variant?: "primary" | "secondary" | "peach" | "outline-primary" | "outline-secondary";
  size?: "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
}

export function GradientButton({
  children,
  icon: Icon,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  disabled,
  ...props
}: GradientButtonProps) {
  const baseStyles = "inline-flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-soft hover:shadow-soft-lg";
  
  const variantStyles = {
    primary: "bg-gradient-to-r from-primary to-pink-500 hover:from-primary/90 hover:to-pink-500/90 text-white",
    secondary: "bg-gradient-to-r from-secondary to-purple-400 hover:from-secondary/90 hover:to-purple-400/90 text-white",
    peach: "bg-gradient-to-r from-[#ffd4ba] to-[#ffb88c] hover:from-[#ffb88c] hover:to-[#ffd4ba] text-foreground",
    "outline-primary": "border-2 border-primary/30 text-primary hover:bg-primary/5 hover:border-primary/50",
    "outline-secondary": "border-2 border-secondary/30 text-secondary-foreground hover:bg-secondary/5 hover:border-secondary/50",
  };
  
  const sizeStyles = {
    sm: "px-4 py-2 rounded-lg",
    md: "px-6 py-3 rounded-xl",
    lg: "px-8 py-4 rounded-xl",
    xl: "px-10 py-5 rounded-2xl",
  };
  
  const widthStyles = fullWidth ? "w-full" : "";
  
  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${widthStyles} ${className}`}
      disabled={disabled}
      {...props}
    >
      {Icon && <Icon className={size === "sm" ? "w-4 h-4" : size === "xl" ? "w-6 h-6" : "w-5 h-5"} />}
      {children}
    </button>
  );
}
