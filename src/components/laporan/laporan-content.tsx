"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/shared/stat-card"
import {
  REPORT_STATS,
  CHART_BARS,
  LEAVE_DISTRIBUTIONS,
} from "@/lib/data"
import {
  FileText,
  Calendar,
  TrendingUp,
  AlertCircle,
  Download,
  FileSpreadsheet,
} from "lucide-react"

const STAT_ICONS = [
  <FileText key="0" className="w-5 h-5 text-muted-foreground" />,
  <Calendar key="1" className="w-5 h-5 text-muted-foreground" />,
  <TrendingUp key="2" className="w-5 h-5 text-green-600" />,
  <AlertCircle key="3" className="w-5 h-5 text-destructive" />,
]

const maxBar = Math.max(...CHART_BARS.map((b) => b.value))

export function LaporanContent() {
  return (
    <div className="space-y-5">
      {/* Filters + export */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm">
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Ekspor Excel
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-3.5 h-3.5" />
            Unduh PDF
          </Button>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {REPORT_STATS.map((stat, i) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            value={stat.value}
            meta={stat.meta}
            icon={STAT_ICONS[i]}
            iconBg="bg-muted"
            valueColor={stat.color}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Bar chart */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Pengajuan per Bulan — 2025</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2 h-32">
              {CHART_BARS.map((bar, i) => (
                <div key={bar.month} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                  <div
                    className={`w-full rounded-t-sm min-h-0.75 transition-all ${
                      i === 5
                        ? "bg-primary"
                        : bar.value > 0
                          ? "bg-primary/30"
                          : "bg-muted"
                    }`}
                    style={{
                      height: `${maxBar > 0 ? (bar.value / maxBar) * 100 : 0}%`,
                    }}
                  />
                </div>
              ))}
            </div>
            <div className="flex mt-1">
              {CHART_BARS.map((bar, i) => (
                <div key={bar.month} className="flex-1 text-center">
                  <span
                    className={`text-[10px] ${i === 5 ? "text-primary font-medium" : "text-muted-foreground"}`}
                  >
                    {bar.month}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Distribution */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Distribusi Jenis Cuti</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {LEAVE_DISTRIBUTIONS.map((dist) => (
                <div key={dist.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span>{dist.label}</span>
                    <span className="font-semibold">
                      {dist.count} pengajuan ({dist.percentage}%)
                    </span>
                  </div>
                  <div className="h-1.5 bg-muted rounded-full">
                    <div
                      className={`h-1.5 rounded-full ${dist.color}`}
                      style={{ width: `${dist.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}