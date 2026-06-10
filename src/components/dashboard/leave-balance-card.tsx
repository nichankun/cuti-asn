import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { LEAVE_BALANCES } from "@/lib/data"
import Link from "next/link"
import { Plus } from "lucide-react"

export function LeaveBalanceCard() {
  const displayed = LEAVE_BALANCES.filter((b) => b.type !== "cltn").slice(0, 4)

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-3">
        <CardTitle className="text-sm font-semibold">Saldo Cuti</CardTitle>
        <span className="text-xs text-muted-foreground">Tahun 2025</span>
      </CardHeader>
      <CardContent className="space-y-0">
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          {displayed.map((bal) => {
            const pct =
              typeof bal.total === "number" && typeof bal.remaining === "number"
                ? (Number(bal.remaining) / Number(bal.total)) * 100
                : 100
            return (
              <div
                key={bal.type}
                className="bg-muted/50 border rounded-lg p-3"
              >
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-1.5">
                  {bal.label.replace("Cuti ", "")}
                </p>
                <p className="text-2xl font-bold leading-none">
                  {bal.remaining}{" "}
                  <span className="text-xs text-muted-foreground font-normal">
                    / {bal.total} {bal.unit}
                  </span>
                </p>
                <Progress
                  value={pct}
                  className="h-1 mt-2.5"
                  style={{ "--progress-color": bal.color } as React.CSSProperties}
                />
              </div>
            )
          })}
        </div>
        <Button className="w-full" asChild>
          <Link href="/pengajuan">
            <Plus className="w-4 h-4" />
            Ajukan Cuti Baru
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}