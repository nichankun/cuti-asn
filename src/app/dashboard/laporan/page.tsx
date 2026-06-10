import { PageHeader } from "@/components/shared/page-header"
import { LaporanContent } from "@/components/laporan/laporan-content"

export default function LaporanPage() {
  return (
    <div>
      <PageHeader
        title="Laporan & Rekap"
        subtitle="Statistik dan rekap cuti seluruh unit"
      />
      <LaporanContent />
    </div>
  )
}