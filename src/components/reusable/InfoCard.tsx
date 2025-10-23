import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface InfoCardProps {
  title: string;
  description?: string;
  icon?: LucideIcon;
  children?: ReactNode;
  variant?: "default" | "gradient" | "soft";
  className?: string;
}

export function InfoCard({
  title,
  description,
  icon: Icon,
  children,
  variant = "default",
  className = "",
}: InfoCardProps) {
  const variantStyles = {
    default: "bg-white border-primary/10",
    gradient: "bg-gradient-to-br from-primary/5 via-white to-secondary/5 border-primary/10",
    soft: "bg-gradient-to-br from-pink-50 to-purple-50/50 border-primary/10",
  };

  return (
    <div
      className={`p-6 rounded-2xl border shadow-soft hover:shadow-soft-lg transition-all duration-300 ${variantStyles[variant]} ${className}`}
    >
      {Icon && (
        <div className="w-12 h-12 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center mb-4 shadow-soft">
          <Icon className="w-6 h-6 text-primary" />
        </div>
      )}
      
      <h3 className="mb-2 text-primary">{title}</h3>
      
      {description && <p className="text-foreground/70 mb-4">{description}</p>}
      
      {children}
    </div>
  );
}
