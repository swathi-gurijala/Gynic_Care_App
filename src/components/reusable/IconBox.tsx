import { LucideIcon } from "lucide-react";

interface IconBoxProps {
  icon: LucideIcon;
  variant?: "primary" | "secondary" | "peach" | "gradient";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function IconBox({ icon: Icon, variant = "primary", size = "md", className = "" }: IconBoxProps) {
  const variantStyles = {
    primary: "bg-gradient-to-br from-primary/10 to-primary/5",
    secondary: "bg-gradient-to-br from-secondary/10 to-secondary/5",
    peach: "bg-gradient-to-br from-[#ffd4ba]/20 to-[#ffb88c]/10",
    gradient: "bg-gradient-to-br from-primary to-secondary",
  };

  const sizeStyles = {
    sm: "w-8 h-8 rounded-lg",
    md: "w-10 h-10 rounded-xl",
    lg: "w-12 h-12 rounded-xl",
  };

  const iconSizes = {
    sm: "w-4 h-4",
    md: "w-5 h-5",
    lg: "w-6 h-6",
  };

  const iconColor = variant === "gradient" ? "text-white" : "text-primary";

  return (
    <div className={`${variantStyles[variant]} ${sizeStyles[size]} flex items-center justify-center shadow-soft ${className}`}>
      <Icon className={`${iconSizes[size]} ${iconColor}`} />
    </div>
  );
}
