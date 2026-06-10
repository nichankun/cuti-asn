import { cn } from "@/lib/utils"
import type { LeaveStatus } from "@/lib/types"
import { STATUS_LABEL } from "@/lib/utils-app"

interface StatusBadgeProps {
  status: LeaveStatus
  className?: string
}

const STYLE_MAP: Record<LeaveStatus, string> = {
  approved: "bg-green-50 text-green-700 border border-green-200",
  pending: "bg-amber-50 text-amber-700 border border-amber-200",
  rejected: "bg-red-50 text-red-700 border border-red-200",
  draft: "bg-muted text-muted-foreground border border-border",
}

const DOT_MAP: Record<LeaveStatus, string> = {
  approved: "bg-green-500",
  pending: "bg-amber-500",
  rejected: "bg-red-500",
  draft: "bg-muted-foreground",
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap",
        STYLE_MAP[status],
        className,
      )}
    >
      <span className={cn("w-1.5 h-1.5 rounded-full shrink-0", DOT_MAP[status])} />
      {STATUS_LABEL[status]}
    </span>
  )
}