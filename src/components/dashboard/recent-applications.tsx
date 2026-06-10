import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/shared/status-badge"
import { LEAVE_APPLICATIONS } from "@/lib/data"
import { formatDateRangeID } from "@/lib/utils-app"
import Link from "next/link"
import { CheckCircle2, Clock, XCircle } from "lucide-react"
import type { LeaveStatus } from "@/lib/types"

const STATUS_ICON: Record<LeaveStatus, React.ReactNode> = {
  approved: <CheckCircle2 className="w-4 h-4 text-green-600" />,
  pending: <Clock className="w-4 h-4 text-amber-600" />,
  rejected: <XCircle className="w-4 h-4 text-destructive" />,
  draft: <Clock className="w-4 h-4 text-muted-foreground" />,
}

const ICON_BG: Record<LeaveStatus, string> = {
  approved: "bg-green-50",
  pending: "bg-amber-50",
  rejected: "bg-red-50",
  draft: "bg-muted",
}

const RECENT = LEAVE_APPLICATIONS.slice(0, 4)

export function RecentApplications() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-semibold">Pengajuan Terbaru</CardTitle>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/riwayat">Lihat semua →</Link>
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        {RECENT.map((app, i) => (
          <div
            key={app.id}
            className={`flex items-center gap-3 px-5 py-3.5 ${
              i < RECENT.length - 1 ? "border-b" : ""
            }`}
          >
            <div
              className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${ICON_BG[app.status]}`}
            >
              {STATUS_ICON[app.status]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{app.typeLabel}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {formatDateRangeID(app.startDate, app.endDate)} · {app.workDays} hari kerja
              </p>
            </div>
            <StatusBadge status={app.status} />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}