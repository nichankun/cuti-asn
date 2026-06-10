import { PageHeader } from "@/components/shared/page-header"
import { ApprovalTabs } from "@/components/persetujuan/approval-tabs"

export default function PersetujuanPage() {
  return (
    <div>
      <PageHeader
        title="Persetujuan"
        subtitle="Pengajuan cuti yang menunggu keputusan Anda"
      />
      <ApprovalTabs />
    </div>
  )
}