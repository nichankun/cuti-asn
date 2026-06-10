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
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AvatarInitials } from "@/components/shared/avatar-initials"
import { EMPLOYEES } from "@/lib/data"
import { getBalanceColor } from "@/lib/utils-app"
import { Search, Plus, Download } from "lucide-react"

export function EmployeeTable() {
  const [search, setSearch] = useState("")

  const filtered = EMPLOYEES.filter(
    (e) =>
      e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.nip.includes(search) ||
      e.unit.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 items-center">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <Input
            className="pl-8"
            placeholder="Cari pegawai..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="ml-auto flex gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-3.5 h-3.5" />
            Ekspor
          </Button>
          <Button size="sm">
            <Plus className="w-3.5 h-3.5" />
            Tambah Pegawai
          </Button>
        </div>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-xs">NIP</TableHead>
                <TableHead className="text-xs">Nama Pegawai</TableHead>
                <TableHead className="text-xs">Jabatan</TableHead>
                <TableHead className="text-xs">Unit/Bidang</TableHead>
                <TableHead className="text-xs">Sisa Cuti Tahunan</TableHead>
                <TableHead className="text-xs">Status</TableHead>
                <TableHead className="text-xs">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((emp) => (
                <TableRow key={emp.id}>
                  <TableCell className="font-mono text-xs text-muted-foreground">
                    {emp.nip}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2.5">
                      <AvatarInitials
                        initials={emp.initials}
                        gradient={emp.avatarGradient}
                        size="sm"
                      />
                      <div>
                        <p className="text-sm font-medium">{emp.name}</p>
                        <p className="text-xs text-muted-foreground">{emp.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{emp.jabatan}</TableCell>
                  <TableCell className="text-sm">{emp.unit}</TableCell>
                  <TableCell>
                    <span
                      className={`font-semibold ${getBalanceColor(emp.annualLeaveRemaining, emp.annualLeaveTotal)}`}
                    >
                      {emp.annualLeaveRemaining}
                    </span>
                    <span className="text-muted-foreground text-xs">
                      {" "}/ {emp.annualLeaveTotal} hari
                    </span>
                  </TableCell>
                  <TableCell>
                    {emp.status === "active" ? (
                      <Badge variant="outline" className="text-green-700 border-green-200 bg-green-50 text-xs">
                        Aktif
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-amber-700 border-amber-200 bg-amber-50 text-xs">
                        Cuti
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" className="h-7 px-2 text-xs">
                      Kelola
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}