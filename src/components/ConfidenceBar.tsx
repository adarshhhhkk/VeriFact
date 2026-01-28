import { cn } from "@/lib/utils";

interface ConfidenceBarProps {
  confidence: number;
  verdict: "real" | "fake" | "uncertain";
  showLabel?: boolean;
  size?: "sm" | "md" | "lg";
}

const ConfidenceBar = ({ 
  confidence, 
  verdict, 
  showLabel = true,
  size = "md" 
}: ConfidenceBarProps) => {
  const getBarColor = () => {
    switch (verdict) {
      case "real":
        return "bg-verdict-real";
      case "fake":
        return "bg-verdict-fake";
      case "uncertain":
        return "bg-verdict-uncertain";
    }
  };

  const sizeClasses = {
    sm: "h-1",
    md: "h-1.5",
    lg: "h-2",
  };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-muted-foreground">Confidence</span>
          <span className={cn(
            "text-sm font-medium tabular-nums",
            verdict === "real" && "text-verdict-real",
            verdict === "fake" && "text-verdict-fake",
            verdict === "uncertain" && "text-verdict-uncertain"
          )}>
            {confidence}%
          </span>
        </div>
      )}
      <div className={cn(
        "w-full rounded-full overflow-hidden bg-secondary",
        sizeClasses[size]
      )}>
        <div
          className={cn(
            "h-full rounded-full transition-all duration-1000 ease-out-expo",
            getBarColor()
          )}
          style={{ width: `${confidence}%` }}
        />
      </div>
    </div>
  );
};

export default ConfidenceBar;
