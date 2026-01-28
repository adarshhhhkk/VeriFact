import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";

interface VerdictBadgeProps {
  verdict: "real" | "fake" | "uncertain";
  size?: "sm" | "md" | "lg";
  showIcon?: boolean;
}

const VerdictBadge = ({ verdict, size = "md", showIcon = true }: VerdictBadgeProps) => {
  const getConfig = () => {
    switch (verdict) {
      case "real":
        return {
          label: "Likely Real",
          icon: CheckCircle2,
          bgClass: "bg-verdict-real-bg",
          textClass: "text-verdict-real",
        };
      case "fake":
        return {
          label: "Likely Fake",
          icon: XCircle,
          bgClass: "bg-verdict-fake-bg",
          textClass: "text-verdict-fake",
        };
      case "uncertain":
        return {
          label: "Uncertain",
          icon: AlertCircle,
          bgClass: "bg-verdict-uncertain-bg",
          textClass: "text-verdict-uncertain",
        };
    }
  };

  const config = getConfig();
  const Icon = config.icon;

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-6 py-3 text-base gap-2.5",
  };

  const iconSizes = {
    sm: "w-3.5 h-3.5",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center font-medium rounded-full",
        config.bgClass,
        config.textClass,
        sizeClasses[size]
      )}
    >
      {showIcon && <Icon className={iconSizes[size]} />}
      <span>{config.label}</span>
    </div>
  );
};

export default VerdictBadge;
