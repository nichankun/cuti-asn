// ─── Enums ───────────────────────────────────────────────────────────────────

export type LeaveStatus = "approved" | "pending" | "rejected" | "draft"
export type LeaveType =
  | "tahunan"
  | "besar"
  | "sakit"
  | "melahirkan"
  | "penting"
  | "cltn"

export type ApprovalStepStatus = "done" | "active" | "waiting"

// ─── Core models ─────────────────────────────────────────────────────────────

export interface User {
  id: string
  nip: string
  name: string
  title: string // e.g. "S.Kom"
  jabatan: string
  unit: string
  golongan: string
  tmtJabatan: string
  atasanLangsung: string
  email: string
  phone: string
  initials: string
  avatarGradient: string
  instansi: string
}

export interface LeaveBalance {
  type: LeaveType
  label: string
  total: number | string // string for CLTN (e.g. "3 tahun")
  used: number
  remaining: number | string
  unit: string
  color: string // css var or hex
}

export interface LeaveApplication {
  id: string
  type: LeaveType
  typeLabel: string
  startDate: string // ISO date
  endDate: string
  workDays: number
  status: LeaveStatus
  applicant: Pick<User, "id" | "name" | "initials" | "unit" | "avatarGradient">
  plt: string
  address: string
  phone: string
  reason: string
  submittedAt: string
  hasDocument?: boolean
}

export interface ApprovalStep {
  label: string
  subLabel: string
  status: ApprovalStepStatus
}

export interface TeamLeave {
  applicant: Pick<User, "name" | "initials" | "avatarGradient">
  type: string
  dateRange: string
  days: number
  status: LeaveStatus
}

export interface Notification {
  id: string
  message: string
  time: string
  read: boolean
  variant: "success" | "warning" | "info" | "default"
}

export interface ReportStat {
  label: string
  value: string | number
  meta: string
  color?: string
}

export interface ChartBar {
  month: string
  value: number
}

export interface LeaveDistribution {
  label: string
  count: number
  percentage: number
  color: string
}

export interface Employee {
  id: string
  nip: string
  name: string
  title: string
  jabatan: string
  unit: string
  initials: string
  avatarGradient: string
  email: string
  annualLeaveRemaining: number
  annualLeaveTotal: number
  status: "active" | "on-leave"
}