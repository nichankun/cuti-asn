import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "@/components/shared/status-badge"
import { APPROVAL_STEPS } from "@/lib/data"
import { formatDateRangeID, formatDateTime } from "@/lib/utils-app"
import type { LeaveApplication } from "@/lib/types"
import { Check, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface LeaveDetailPanelProps {
  application: LeaveApplication
  onClose: () => void
}

export function LeaveDetailPanel({ application, onClose }: LeaveDetailPanelProps) {
  const meta = [
    { label: "Jenis Cuti", value: application.typeLabel },
    {
      label: "Tanggal",
      value: formatDateRangeID(application.startDate, application.endDate),
    },
    { label: "Durasi", value: `${application.workDays} hari kerja` },
    { label: "Pelaksana Tugas", value: application.plt },
    { label: "Alamat Cuti", value: application.address },
    { label: "Telepon", value: application.phone },
  ]

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
        <div>
          <CardTitle className="text-sm font-semibold">
            Detail Pengajuan — {application.id}
          </CardTitle>
          <p className="text-xs text-muted-foreground mt-1">
            Diajukan {formatDateTime(application.submittedAt)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <StatusBadge status={application.status} />
          <Button variant="ghost" size="sm" className="h-7 w-7 p-0" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Approval steps */}
        <div className="flex mb-6">
          {APPROVAL_STEPS.map((step, i) => (
            <div key={i} className="flex-1 flex flex-col items-center relative">
              {i < APPROVAL_STEPS.length - 1 && (
                <div
                  className={cn(
                    "absolute top-4.5 left-1/2 w-full h-0.5",
                    step.status === "done" ? "bg-green-500" : "bg-border",
                  )}
                />
              )}
              <div
                className={cn(
                  "w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold border-2 z-10 relative",
                  step.status === "done" &&
                    "bg-green-500 border-green-500 text-white",
                  step.status === "active" &&
                    "bg-primary border-primary text-primary-foreground",
                  step.status === "waiting" &&
                    "bg-background border-border text-muted-foreground",
                )}
              >
                {step.status === "done" ? (
                  <Check className="w-4 h-4" />
                ) : (
                  i + 1
                )}
              </div>
              <div className="text-center mt-2">
                <p
                  className={cn(
                    "text-[10px] font-medium",
                    step.status === "waiting"
                      ? "text-muted-foreground"
                      : "text-foreground",
                  )}
                >
                  {step.label}
                </p>
                <p
                  className={cn(
                    "text-[10px]",
                    step.status === "waiting"
                      ? "text-muted-foreground"
                      : "text-muted-foreground",
                  )}
                >
                  {step.subLabel}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Meta grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          {meta.map((m) => (
            <div key={m.label}>
              <p className="text-[11px] text-muted-foreground mb-0.5">{m.label}</p>
              <p className="text-sm font-medium">{m.value || "–"}</p>
            </div>
          ))}
        </div>

        <div className="border-t pt-4">
          <p className="text-sm">
            <strong>Alasan:</strong>{" "}
            <span className="text-muted-foreground">{application.reason}</span>
          </p>
        </div>

        {/* Approval history */}
        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground mb-3">
            Riwayat Persetujuan
          </p>
          <div className="space-y-3">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center shrink-0">
                <Check className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium">Pengajuan diterima sistem</p>
                <p className="text-xs text-muted-foreground">
                  {formatDateTime(application.submittedAt)} · Sistem otomatis
                </p>
              </div>
            </div>
            {application.status === "pending" && (
              <div className="flex gap-3">
                <div className="w-8 h-8 bg-amber-50 rounded-lg flex items-center justify-center shrink-0">
                  <span className="text-amber-600 text-xs font-bold">⏱</span>
                </div>
                <div>
                  <p className="text-sm font-medium">
                    Menunggu persetujuan atasan langsung
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Diteruskan ke: Hendra Wijaya, S.Sos · Kabid. TI
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}