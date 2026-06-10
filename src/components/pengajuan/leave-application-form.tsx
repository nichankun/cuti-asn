"use client"

import { useState, useMemo } from "react"
import { useRouter } from "next/navigation"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  LEAVE_TYPE_OPTIONS,
  PLT_OPTIONS,
  LEAVE_BALANCES,
} from "@/lib/data"
import {
  countWorkDays,
  formatDateRangeID,
  requiresDocument,
} from "@/lib/utils-app"
import type { LeaveType } from "@/lib/types"
import {
  FileText,
  MapPin,
  AlignLeft,
  Upload,
  Send,
  Save,
  Info,
  AlertTriangle,
} from "lucide-react"

export function LeaveApplicationForm() {
  const router = useRouter()
  const [leaveType, setLeaveType] = useState<LeaveType | "">("")
  const [startDate, setStartDate] = useState("2025-06-12")
  const [endDate, setEndDate] = useState("2025-06-14")
  const [address, setAddress] = useState(
    "Jl. Merdeka No. 12, RT 03/05, Pamulang, Tangerang Selatan, Banten",
  )
  const [phone, setPhone] = useState("08123456789")
  const [plt, setPlt] = useState("")
  const [reason, setReason] = useState("Keperluan keluarga dan istirahat")

  const workDays = useMemo(
    () => countWorkDays(startDate, endDate),
    [startDate, endDate],
  )

  const dateLabel = useMemo(
    () =>
      startDate && endDate ? formatDateRangeID(startDate, endDate) : "–",
    [startDate, endDate],
  )

  const needsDocs = leaveType !== "" && requiresDocument(leaveType as LeaveType)

  function handleSubmit() {
    if (!leaveType) return alert("Pilih jenis cuti terlebih dahulu.")
    if (
      confirm(
        "Kirim pengajuan cuti? Setelah dikirim, akan diteruskan ke atasan langsung Anda.",
      )
    ) {
      alert(
        "✓ Pengajuan berhasil dikirim!\nNo. Pengajuan: CUTI-2025-010\nAtasan: Hendra Wijaya, S.Sos akan mendapat notifikasi.",
      )
      router.push("/riwayat")
    }
  }

  return (
    <div className="max-w-2xl space-y-4">
      {/* ── Balance chips ── */}
      <div className="flex flex-wrap gap-2">
        {LEAVE_BALANCES.slice(0, 3).map((b) => (
          <div
            key={b.type}
            className="bg-muted border rounded-md px-3 py-1.5 text-xs"
          >
            {b.label}:{" "}
            <strong className="text-primary">
              {b.remaining} {b.unit}
            </strong>{" "}
            tersisa
          </div>
        ))}
      </div>

      {/* ── Section 1: Jenis & Waktu ── */}
      <Card>
        <CardHeader className="bg-muted/50 border-b py-3 px-5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center">
              <FileText className="w-4 h-4 text-primary" />
            </div>
            <CardTitle className="text-sm">Jenis & Waktu Cuti</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-5 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="jenis-cuti">
              Jenis Cuti <span className="text-destructive">*</span>
            </Label>
            <Select
              value={leaveType}
              onValueChange={(v) => setLeaveType(v as LeaveType)}
            >
              <SelectTrigger id="jenis-cuti">
                <SelectValue placeholder="-- Pilih jenis cuti --" />
              </SelectTrigger>
              <SelectContent>
                {LEAVE_TYPE_OPTIONS.map((opt) => (
                  <SelectItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Pilih sesuai kebutuhan. Cuti sakit dan melahirkan memerlukan
              dokumen pendukung.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="tgl-mulai">
                Tanggal Mulai <span className="text-destructive">*</span>
              </Label>
              <Input
                id="tgl-mulai"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tgl-selesai">
                Tanggal Selesai <span className="text-destructive">*</span>
              </Label>
              <Input
                id="tgl-selesai"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          {/* Work days result */}
          <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-primary">Total hari kerja</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {dateLabel} (tidak termasuk Sabtu/Minggu)
              </p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary leading-none">
                {workDays}
              </p>
              <p className="text-xs text-muted-foreground">hari kerja</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Section 2: Alamat ── */}
      <Card>
        <CardHeader className="bg-muted/50 border-b py-3 px-5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-primary" />
            </div>
            <CardTitle className="text-sm">Alamat Selama Cuti</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-5 space-y-4">
          <div className="space-y-1.5">
            <Label>
              Alamat Lengkap Selama Cuti <span className="text-destructive">*</span>
            </Label>
            <Textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Masukkan alamat lengkap beserta kota/kabupaten"
              rows={2}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>
                Nomor Telepon <span className="text-destructive">*</span>
              </Label>
              <Input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="08XXXXXXXXXX"
              />
            </div>
            <div className="space-y-1.5">
              <Label>
                Pelaksana Tugas (Plt) <span className="text-destructive">*</span>
              </Label>
              <Select value={plt} onValueChange={setPlt}>
                <SelectTrigger>
                  <SelectValue placeholder="-- Pilih Plt --" />
                </SelectTrigger>
                <SelectContent>
                  {PLT_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ── Section 3: Keterangan ── */}
      <Card>
        <CardHeader className="bg-muted/50 border-b py-3 px-5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center">
              <AlignLeft className="w-4 h-4 text-primary" />
            </div>
            <CardTitle className="text-sm">Keterangan</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-5">
          <div className="space-y-1.5">
            <Label>
              Alasan / Keperluan <span className="text-destructive">*</span>
            </Label>
            <Textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Jelaskan alasan atau keperluan cuti..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* ── Section 4: Dokumen ── */}
      <Card className={needsDocs ? "ring-2 ring-primary/30" : ""}>
        <CardHeader className="bg-muted/50 border-b py-3 px-5">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-md bg-primary/10 flex items-center justify-center">
              <Upload className="w-4 h-4 text-primary" />
            </div>
            <CardTitle className="text-sm">Dokumen Pendukung</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="pt-5">
          <div
            className="border-2 border-dashed border-border rounded-lg p-6 text-center cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors"
            onClick={() =>
              alert("File upload aktif saat terhubung ke backend")
            }
          >
            <div className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center mx-auto mb-2.5">
              <Upload className="w-5 h-5 text-muted-foreground" />
            </div>
            <p className="text-sm text-muted-foreground">
              <strong className="text-primary">Klik untuk upload</strong> atau
              drag &amp; drop
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              PDF, JPG, PNG · Maks. 5 MB per file
            </p>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Wajib untuk cuti sakit (surat dokter) dan CLTN (surat
            pernyataan).
          </p>
        </CardContent>
      </Card>

      {/* ── Warning ── */}
      <Alert variant="default" className="border-amber-200 bg-amber-50 text-amber-800">
        <AlertTriangle className="h-4 w-4 text-amber-600" />
        <AlertDescription className="text-xs leading-relaxed">
          Pastikan Pelaksana Tugas sudah dikonfirmasi dan bersedia. Pengajuan
          yang telah disetujui atasan tidak dapat diubah. Cuti{" "}
          <strong>tidak dapat diajukan retroaktif</strong> (tanggal yang sudah
          berlalu).
        </AlertDescription>
      </Alert>

      {/* ── Actions ── */}
      <div className="flex gap-2.5 justify-end">
        <Button variant="outline" onClick={() => router.push("/")}>
          Batal
        </Button>
        <Button variant="outline">
          <Save className="w-4 h-4" />
          Simpan Draft
        </Button>
        <Button onClick={handleSubmit}>
          <Send className="w-4 h-4" />
          Kirim Pengajuan
        </Button>
      </div>
    </div>
  )
}