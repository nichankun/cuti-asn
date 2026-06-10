"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"

interface ToggleItem {
  id: string
  label: string
  description: string
  defaultOn: boolean
}

const NOTIFICATION_TOGGLES: ToggleItem[] = [
  {
    id: "email-approved",
    label: "Email saat pengajuan disetujui",
    description: "Kirim email konfirmasi persetujuan cuti",
    defaultOn: true,
  },
  {
    id: "email-rejected",
    label: "Email saat pengajuan ditolak",
    description: "Sertakan alasan penolakan dari atasan",
    defaultOn: true,
  },
  {
    id: "whatsapp",
    label: "WhatsApp / SMS notifikasi",
    description: "Notifikasi via WhatsApp ke nomor terdaftar",
    defaultOn: false,
  },
  {
    id: "saldo-reminder",
    label: "Pengingat saldo cuti menipis",
    description: "Peringatan ketika sisa cuti ≤ 3 hari",
    defaultOn: true,
  },
  {
    id: "new-submission",
    label: "Notifikasi pengajuan baru (untuk atasan)",
    description: "Informasikan saat ada pengajuan menunggu persetujuan",
    defaultOn: true,
  },
]

function ToggleRow({ item }: { item: ToggleItem }) {
  const [checked, setChecked] = useState(item.defaultOn)
  return (
    <div className="flex items-center justify-between py-3.5">
      <div className="space-y-0.5 mr-4">
        <Label htmlFor={item.id} className="text-sm font-medium cursor-pointer">
          {item.label}
        </Label>
        <p className="text-xs text-muted-foreground">{item.description}</p>
      </div>
      <Switch id={item.id} checked={checked} onCheckedChange={setChecked} />
    </div>
  )
}

export function PengaturanContent() {
  const [twoFa, setTwoFa] = useState(false)

  return (
    <div className="max-w-xl space-y-4">
      {/* Notifications */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Notifikasi</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          {NOTIFICATION_TOGGLES.map((item, i) => (
            <div key={item.id}>
              <ToggleRow item={item} />
              {i < NOTIFICATION_TOGGLES.length - 1 && <Separator />}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Keamanan Akun</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between py-2 mb-4">
            <div>
              <p className="text-sm font-medium">Verifikasi dua langkah (2FA)</p>
              <p className="text-xs text-muted-foreground">
                Wajib verifikasi OTP saat login
              </p>
            </div>
            <Switch checked={twoFa} onCheckedChange={setTwoFa} />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Ganti Kata Sandi
            </Button>
            <Button variant="outline" size="sm">
              Kelola Sesi Aktif
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Display preferences */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Preferensi Tampilan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-1.5 mb-4">
            <Label className="text-xs">Bahasa Antarmuka</Label>
            <Select defaultValue="id">
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="id">Bahasa Indonesia</SelectItem>
                <SelectItem value="en">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end">
            <Button size="sm">Simpan Pengaturan</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}