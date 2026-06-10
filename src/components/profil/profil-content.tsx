import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { AvatarInitials } from "@/components/shared/avatar-initials"
import { CURRENT_USER, LEAVE_BALANCES } from "@/lib/data"
import { Pencil } from "lucide-react"

const USER_META = [
  { label: "Instansi", value: CURRENT_USER.instansi },
  { label: "Golongan/Ruang", value: CURRENT_USER.golongan },
  { label: "TMT Jabatan", value: CURRENT_USER.tmtJabatan },
  { label: "Atasan Langsung", value: CURRENT_USER.atasanLangsung },
  { label: "Email Dinas", value: CURRENT_USER.email },
  { label: "Telepon", value: CURRENT_USER.phone },
]

export function ProfilContent() {
  return (
    <div className="max-w-2xl space-y-4">
      {/* Profile hero */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-5">
            <AvatarInitials
              initials={CURRENT_USER.initials}
              gradient={CURRENT_USER.avatarGradient}
              size="lg"
            />
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold">{CURRENT_USER.name}</h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                NIP: {CURRENT_USER.nip}
              </p>
              <p className="text-sm text-muted-foreground">
                {CURRENT_USER.jabatan} · {CURRENT_USER.unit}
              </p>
              <Badge
                variant="outline"
                className="mt-2 text-green-700 border-green-200 bg-green-50 text-xs"
              >
                Pegawai Aktif
              </Badge>
            </div>
            <Button variant="outline" size="sm">
              <Pencil className="w-3.5 h-3.5" />
              Edit Profil
            </Button>
          </div>

          <Separator className="my-5" />

          <div className="grid grid-cols-2 gap-y-4 gap-x-6">
            {USER_META.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-muted-foreground mb-0.5">{item.label}</p>
                <p className="text-sm font-medium">{item.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Saldo table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">
            Saldo Cuti Lengkap — 2025
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  {["Jenis Cuti", "Jatah", "Terpakai", "Sisa"].map((h) => (
                    <th
                      key={h}
                      className={`py-2 text-xs font-semibold text-muted-foreground ${
                        h !== "Jenis Cuti" ? "text-right" : "text-left"
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {LEAVE_BALANCES.map((bal, i) => (
                  <tr
                    key={bal.type}
                    className={i < LEAVE_BALANCES.length - 1 ? "border-b" : ""}
                  >
                    <td className="py-3">{bal.label}</td>
                    <td className="py-3 text-right text-muted-foreground">
                      {bal.total} {bal.unit}
                    </td>
                    <td className="py-3 text-right text-muted-foreground">
                      {bal.used} {bal.type !== "cltn" ? bal.unit : ""}
                    </td>
                    <td className="py-3 text-right font-semibold text-green-600">
                      {bal.remaining} {bal.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}