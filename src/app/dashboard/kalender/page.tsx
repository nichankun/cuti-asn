import { PageHeader } from "@/components/shared/page-header"
import { TeamCalendar } from "@/components/kalender/team-calender"

export default function KalenderPage() {
  return (
    <div>
      <PageHeader
        title="Kalender Tim"
        subtitle="Jadwal cuti seluruh anggota unit"
      />
      <TeamCalendar />
    </div>
  )
}