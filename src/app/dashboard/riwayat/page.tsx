import { PageHeader } from "@/components/shared/page-header"
import { LeaveHistoryTable } from "@/components/riwayat/leave-history-table"

export default function RiwayatPage() {
  return (
    <div>
      <PageHeader
        title="Riwayat Cuti"
        subtitle="Semua pengajuan cuti Anda"
      />
      <LeaveHistoryTable />
    </div>
  )
}