import { PageHeader } from "@/components/shared/page-header"
import { PengaturanContent } from "@/components/pengaturan/pengaturan-content"

export default function PengaturanPage() {
  return (
    <div>
      <PageHeader
        title="Pengaturan"
        subtitle="Notifikasi, keamanan, dan preferensi"
      />
      <PengaturanContent />
    </div>
  )
}