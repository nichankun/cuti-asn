import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

interface StatCardProps {
  label: string
  value: string | number
  meta?: string
  icon: ReactNode
  iconBg: string
  valueColor?: string
  progress?: number // 0–100
  progressColor?: string
}

export function StatCard({
  label,
  value,
  meta,
  icon,
  iconBg,
  valueColor,
  progress,
  progressColor = "bg-primary",
}: StatCardProps) {
  return (
    <Card>
      <CardContent className="pt-5 pb-5">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-3.5", iconBg)}>
          {icon}
        </div>
        <p className="text-xs font-medium text-muted-foreground mb-1">{label}</p>
        <p className={cn("text-3xl font-bold leading-none", valueColor)}>{value}</p>
        {meta && <p className="text-xs text-muted-foreground mt-1.5">{meta}</p>}
        {progress !== undefined && (
          <div className="h-1 bg-muted rounded-full mt-2.5">
            <div
              className={cn("h-1 rounded-full", progressColor)}
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}