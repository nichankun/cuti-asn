import { PageHeader } from "@/components/shared/page-header"
import { EmployeeTable } from "@/components/pegawai/employee-table"

export default function PegawaiPage() {
  return (
    <div>
      <PageHeader
        title="Data Pegawai"
        subtitle="Kelola data dan saldo cuti pegawai"
      />
      <EmployeeTable />
    </div>
  )
}