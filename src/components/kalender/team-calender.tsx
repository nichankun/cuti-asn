import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"
import { AvatarInitials } from "@/components/shared/avatar-initials"
import { CALENDAR_JUNE_2025, CALENDAR_TEAM_LIST } from "@/lib/data"
import { cn } from "@/lib/utils"

const DAYS_HEADER = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]
// June 2025: starts on Sunday (day index 0) → offset 6 Mon-based
// June 1 = Sunday, so in Mon-Sun grid it's at position 6
const JUNE_START_OFFSET = 6 // blanks before June 1
const JUNE_DAYS = 30

function buildCalendarCells() {
  const cells: Array<{ day: number | null; type?: string }> = []
  for (let i = 0; i < JUNE_START_OFFSET; i++) {
    cells.push({ day: null })
  }
  for (let d = 1; d <= JUNE_DAYS; d++) {
    cells.push({ day: d })
  }
  return cells
}

const cells = buildCalendarCells()

export function TeamCalendar() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      {/* Calendar grid */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">
            Kalender Cuti Tim — Juni 2025
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Day headers */}
          <div className="grid grid-cols-7 gap-0.5 mb-1">
            {DAYS_HEADER.map((d, i) => (
              <div
                key={d}
                className={cn(
                  "text-center text-[10px] font-semibold uppercase tracking-wide py-1.5",
                  i >= 5 ? "text-destructive/70" : "text-muted-foreground",
                )}
              >
                {d}
              </div>
            ))}
          </div>

          {/* Day cells */}
          <div className="grid grid-cols-7 gap-0.5">
            {cells.map((cell, i) => {
              if (!cell.day) return <div key={`blank-${i}`} />
              const mark = CALENDAR_JUNE_2025[cell.day]
              const isWeekend = (i % 7) >= 5
              return (
                <div
                  key={cell.day}
                  className={cn(
                    "aspect-square flex items-center justify-center text-xs font-medium rounded-md",
                    isWeekend && "text-muted-foreground/50",
                    mark === "today" && "bg-primary text-primary-foreground",
                    mark === "approved" && "bg-green-100 text-green-700",
                    mark === "pending" && "bg-amber-100 text-amber-700",
                    !mark && !isWeekend && "hover:bg-muted",
                  )}
                >
                  {cell.day}
                </div>
              )
            })}
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-3 mt-4">
            {[
              { color: "bg-primary", label: "Hari ini" },
              { color: "bg-green-100 border border-green-300", label: "Cuti disetujui" },
              { color: "bg-amber-100 border border-amber-300", label: "Menunggu" },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-1.5">
                <div className={cn("w-3 h-3 rounded-sm", item.color)} />
                <span className="text-xs text-muted-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Team list */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">
            Daftar Cuti Juni 2025
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {CALENDAR_TEAM_LIST.map((item, i) => (
            <div
              key={i}
              className={cn(
                "flex items-center gap-3 px-5 py-3",
                i < CALENDAR_TEAM_LIST.length - 1 && "border-b",
              )}
            >
              <AvatarInitials
                initials={item.applicant.initials}
                gradient={item.applicant.avatarGradient}
                size="sm"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{item.applicant.name}</p>
                <p className="text-xs text-muted-foreground">
                  {item.type} · {item.dateRange} · {item.days} hari
                </p>
              </div>
              <StatusBadge status={item.status} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}