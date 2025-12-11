import { cn } from "@/lib/utils";

type Severity = "critical" | "high" | "medium" | "low";

interface SeverityBadgeProps {
  severity: Severity;
  className?: string;
}

export function SeverityBadge({ severity, className }: SeverityBadgeProps) {
  return (
    <span
      className={cn(
        "chip",
        severity === "critical" && "severity-critical",
        severity === "high" && "severity-high",
        severity === "medium" && "severity-medium",
        severity === "low" && "severity-low",
        className
      )}
    >
      {severity.charAt(0).toUpperCase() + severity.slice(1)}
    </span>
  );
}
