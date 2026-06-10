import { DashboardStats } from "@/components/dashboard/dashboard-stats"
import { RecentApplications } from "@/components/dashboard/recent-applications"
import { LeaveBalanceCard } from "@/components/dashboard/leave-balance-card"
import { TeamScheduleCard } from "@/components/dashboard/team-schedule-card"
import { PageHeader } from "@/components/shared/page-header"

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      <PageHeader
        title="Dashboard"
        subtitle="Selamat pagi, Andi Darma — Rabu, 11 Juni 2025"
      />
      <DashboardStats />
      <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">
        <RecentApplications />
        <div className="space-y-5">
          <LeaveBalanceCard />
          <TeamScheduleCard />
        </div>
      </div>
    </div>
  )
}