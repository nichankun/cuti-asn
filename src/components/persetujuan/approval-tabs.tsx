"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatusBadge } from "@/components/shared/status-badge"
import { AvatarInitials } from "@/components/shared/avatar-initials"
import { PENDING_APPROVALS, PROCESSED_APPROVALS } from "@/lib/data"
import { formatDateRangeID, formatDateID } from "@/lib/utils-app"
import { Check, X } from "lucide-react"

function ApprovalCard({ app }: { app: (typeof PENDING_APPROVALS)[0] }) {
  function handleAction(action: "approve" | "reject") {
    const msg =
      action === "approve"
        ? `Setujui pengajuan cuti ${app.applicant.initials}?`
        : `Tolak pengajuan cuti ${app.applicant.initials}? (Catatan akan dikirim ke pegawai)`
    if (confirm(msg)) {
      alert(
        action === "approve"
          ? `✓ Pengajuan ${app.applicant.initials} berhasil disetujui.`
          : `✗ Pengajuan ${app.applicant.initials} ditolak. Notifikasi terkirim.`,
      )
    }
  }

  const saldoInfo =
    app.type === "sakit"
      ? { label: "Dokumen", value: app.hasDocument ? "✓ Surat dokter" : "–", color: app.hasDocument ? "text-green-600" : "" }
      : { label: "Sisa Cuti", value: "Sah", color: "text-green-600" }

  return (
    <div className="border rounded-xl overflow-hidden">
      {/* Head */}
      <div className="flex items-center justify-between gap-4 px-5 py-4 border-b">
        <div className="flex items-center gap-3">
          <AvatarInitials
            initials={app.applicant.initials}
            gradient={app.applicant.avatarGradient}
            size="md"
          />
          <div>
            <p className="font-semibold text-sm">{app.applicant.name}</p>
            <p className="text-xs text-muted-foreground">{app.applicant.unit}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {app.typeLabel}
          </Badge>
          <span className="font-mono text-xs text-muted-foreground">{app.id}</span>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 py-4">
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "Tanggal", value: formatDateRangeID(app.startDate, app.endDate) },
            { label: "Durasi", value: `${app.workDays} hari kerja` },
            { label: saldoInfo.label, value: saldoInfo.value, color: saldoInfo.color },
            { label: "Plt", value: app.plt || "–" },
            { label: "Alasan", value: app.reason },
            { label: "Diajukan", value: formatDateID(app.submittedAt) },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground mb-0.5">
                {item.label}
              </p>
              <p className={`text-sm font-medium ${item.color ?? ""}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>
        <div className="flex gap-2 justify-end">
          <Button variant="outline" size="sm">
            Lihat detail
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-destructive border-destructive/30 hover:bg-destructive/10"
            onClick={() => handleAction("reject")}
          >
            <X className="w-3.5 h-3.5" />
            Tolak
          </Button>
          <Button
            size="sm"
            className="bg-green-600 hover:bg-green-700"
            onClick={() => handleAction("approve")}
          >
            <Check className="w-3.5 h-3.5" />
            Setujui
          </Button>
        </div>
      </div>
    </div>
  )
}

export function ApprovalTabs() {
  return (
    <Tabs defaultValue="pending">
      <TabsList>
        <TabsTrigger value="pending" className="gap-1.5">
          Menunggu
          <span className="bg-destructive text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
            {PENDING_APPROVALS.length}
          </span>
        </TabsTrigger>
        <TabsTrigger value="processed">Sudah Diproses</TabsTrigger>
      </TabsList>

      <TabsContent value="pending" className="mt-4 space-y-3">
        {PENDING_APPROVALS.map((app) => (
          <ApprovalCard key={app.id} app={app} />
        ))}
      </TabsContent>

      <TabsContent value="processed" className="mt-4">
        <Card>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">No. Pengajuan</TableHead>
                  <TableHead className="text-xs">Pegawai</TableHead>
                  <TableHead className="text-xs">Jenis Cuti</TableHead>
                  <TableHead className="text-xs">Tanggal</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs">Diproses</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {PROCESSED_APPROVALS.map((app) => (
                  <TableRow key={app.id}>
                    <TableCell className="font-mono text-xs text-muted-foreground">
                      {app.id}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <AvatarInitials
                          initials={app.applicant.initials}
                          gradient={app.applicant.avatarGradient}
                          size="sm"
                        />
                        <span className="text-sm">{app.applicant.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm">{app.typeLabel}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {formatDateRangeID(app.startDate, app.endDate)}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={app.status} />
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {formatDateID(app.submittedAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Card>
      </TabsContent>
    </Tabs>
  )
}