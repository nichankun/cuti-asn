import { FileText, Clock, CheckCircle2, Users } from "lucide-react"
import { StatCard } from "@/components/shared/stat-card"
const STATS = [
  {
    label: "Sisa Cuti Tahunan",
    value: 8,
    meta: "dari 12 hari jatah",
    icon: <FileText className="w-5 h-5 text-primary" />,
    iconBg: "bg-primary/10",
    valueColor: "text-primary",
    progress: (8 / 12) * 100,
    progressColor: "bg-primary",
  },
  {
    label: "Menunggu Persetujuan",
    value: 1,
    meta: "pengajuan aktif",
    icon: <Clock className="w-5 h-5 text-amber-600" />,
    iconBg: "bg-amber-50",
    valueColor: "text-amber-600",
    progress: 100,
    progressColor: "bg-amber-500",
  },
  {
    label: "Cuti Disetujui",
    value: 3,
    meta: "tahun 2025",
    icon: <CheckCircle2 className="w-5 h-5 text-green-600" />,
    iconBg: "bg-green-50",
    valueColor: "text-green-600",
    progress: 75,
    progressColor: "bg-green-500",
  },
  {
    label: "Pegawai Sedang Cuti",
    value: 4,
    meta: "dari 38 total unit",
    icon: <Users className="w-5 h-5 text-violet-600" />,
    iconBg: "bg-violet-50",
    valueColor: "text-violet-600",
    progress: 10.5,
    progressColor: "bg-violet-500",
  },
]

export function DashboardStats() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {STATS.map((s) => (
        <StatCard key={s.label} {...s} />
      ))}
    </div>
  )
}