import { cn } from "@/lib/utils";

type Status = "online" | "offline" | "warning" | "processing";

interface StatusBadgeProps {
  status: Status;
  label?: string;
  className?: string;
}

const statusConfig = {
  online: {
    color: "status-online",
    text: "text-success",
    bg: "bg-success/10",
    label: "Online",
  },
  offline: {
    color: "status-offline",
    text: "text-destructive",
    bg: "bg-destructive/10",
    label: "Offline",
  },
  warning: {
    color: "status-warning",
    text: "text-warning",
    bg: "bg-warning/10",
    label: "Warning",
  },
  processing: {
    color: "bg-primary animate-pulse-glow",
    text: "text-primary",
    bg: "bg-primary/10",
    label: "Processing",
  },
};

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-medium",
        config.bg,
        config.text,
        className
      )}
    >
      <span className={cn("status-indicator", config.color)} />
      <span>{label || config.label}</span>
    </div>
  );
}
