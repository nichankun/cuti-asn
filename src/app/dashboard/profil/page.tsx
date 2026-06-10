import { PageHeader } from "@/components/shared/page-header"
import { ProfilContent } from "@/components/profil/profil-content"

export default function ProfilPage() {
  return (
    <div>
      <PageHeader
        title="Profil Saya"
        subtitle="Data diri dan informasi kepegawaian"
      />
      <ProfilContent />
    </div>
  )
}