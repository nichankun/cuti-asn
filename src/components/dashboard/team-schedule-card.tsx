import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"
import { AvatarInitials } from "@/components/shared/avatar-initials"
import { TEAM_LEAVES } from "@/lib/data"

export function TeamScheduleCard() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-sm font-semibold">Jadwal Cuti Tim — Juni 2025</CardTitle>
      </CardHeader>
      <CardContent className="space-y-0 p-0">
        {TEAM_LEAVES.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-2.5 px-5 py-2.5 ${
              i < TEAM_LEAVES.length - 1 ? "border-b" : ""
            }`}
          >
            <AvatarInitials
              initials={item.applicant.initials}
              gradient={item.applicant.avatarGradient}
              size="sm"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium">{item.applicant.name}</p>
              <p className="text-[11px] text-muted-foreground">
                {item.dateRange} · {item.type}
              </p>
            </div>
            <StatusBadge status={item.status} />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}