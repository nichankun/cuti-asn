"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { StatusBadge } from "@/components/shared/status-badge"
import { AvatarInitials } from "@/components/shared/avatar-initials"
import { LEAVE_APPLICATIONS } from "@/lib/data"
import { formatDateRangeID } from "@/lib/utils-app"
import type { LeaveApplication } from "@/lib/types"
import { Search, Plus, Download } from "lucide-react"
import Link from "next/link"
import { LeaveDetailPanel } from "./leave-detail-panel"

const STATUS_OPTIONS = [
  { value: "all", label: "Semua Status" },
  { value: "approved", label: "Disetujui" },
  { value: "pending", label: "Menunggu" },
  { value: "rejected", label: "Ditolak" },
  { value: "draft", label: "Draft" },
]

const YEAR_OPTIONS = ["2025", "2024", "2023"]

export function LeaveHistoryTable() {
  const [search, setSearch] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const filtered = LEAVE_APPLICATIONS.filter((app) => {
    const matchSearch =
      app.id.toLowerCase().includes(search.toLowerCase()) ||
      app.typeLabel.toLowerCase().includes(search.toLowerCase())
    const matchStatus =
      statusFilter === "all" || app.status === statusFilter
    return matchSearch && matchStatus
  })

  const selectedApp = LEAVE_APPLICATIONS.find((a) => a.id === selectedId) ?? null

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            className="pl-8"
            placeholder="Cari riwayat cuti..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map((o) => (
              <SelectItem key={o.value} value={o.value}>
                {o.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select defaultValue="2025">
          <SelectTrigger className="w-28">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {YEAR_OPTIONS.map((y) => (
              <SelectItem key={y} value={y}>
                Tahun {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-3.5 h-3.5" />
            Ekspor
          </Button>
          <Button size="sm" asChild>
            <Link href="/pengajuan">
              <Plus className="w-3.5 h-3.5" />
              Ajukan Baru
            </Link>
          </Button>
        </div>
      </div>

      {/* Table */}
      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">No. Pengajuan</TableHead>
                <TableHead className="text-xs">Jenis Cuti</TableHead>
                <TableHead className="text-xs">Tanggal</TableHead>
                <TableHead className="text-xs">Durasi</TableHead>
                <TableHead className="text-xs">Pengaju</TableHead>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((app) => (
                <TableRow
                  key={app.id}
                  className="cursor-pointer"
                  onClick={() =>
                    setSelectedId(selectedId === app.id ? null : app.id)
                  }
                >
                  <TableCell>
                    <span className="font-mono text-xs text-muted-foreground">
                      {app.id}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">{app.typeLabel}</TableCell>
                  <TableCell className="text-xs text-muted-foreground">
                    {formatDateRangeID(app.startDate, app.endDate)}
                  </TableCell>
                  <TableCell className="text-sm">{app.workDays} hari</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <AvatarInitials
                        initials={app.applicant.initials}
                        gradient={app.applicant.avatarGradient}
                        size="sm"
                      />
                      <div>
                        <p className="text-sm font-medium">{app.applicant.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {app.applicant.unit}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <StatusBadge status={app.status} />
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 px-2 text-xs"
                        onClick={() =>
                          setSelectedId(selectedId === app.id ? null : app.id)
                        }
                      >
                        Detail
                      </Button>
                      {app.status === "pending" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 px-2 text-xs text-destructive border-destructive/30 hover:bg-destructive/10"
                          onClick={() => alert("Batalkan pengajuan?")}
                        >
                          Batal
                        </Button>
                      )}
                      {app.status === "approved" && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 px-2 text-xs"
                          onClick={() => alert("Mengunduh surat cuti...")}
                        >
                          <Download className="w-3 h-3" />
                          Unduh
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Detail panel */}
      {selectedApp && (
        <LeaveDetailPanel
          application={selectedApp}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  )
}