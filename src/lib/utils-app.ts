import type { LeaveStatus, LeaveType } from "./types"

// ─── Date ─────────────────────────────────────────────────────────────────────

const ID_MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
]

export function formatDateID(iso: string): string {
  const d = new Date(iso)
  return `${d.getDate()} ${ID_MONTHS[d.getMonth()]} ${d.getFullYear()}`
}

export function formatDateRangeID(startIso: string, endIso: string): string {
  const s = new Date(startIso)
  const e = new Date(endIso)
  if (s.getTime() === e.getTime()) return formatDateID(startIso)
  if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
    return `${s.getDate()} – ${e.getDate()} ${ID_MONTHS[s.getMonth()]} ${s.getFullYear()}`
  }
  return `${formatDateID(startIso)} – ${formatDateID(endIso)}`
}

export function countWorkDays(startIso: string, endIso: string): number {
  const start = new Date(startIso)
  const end = new Date(endIso)
  if (end < start) return 0
  let count = 0
  const cur = new Date(start)
  while (cur <= end) {
    const day = cur.getDay()
    if (day !== 0 && day !== 6) count++
    cur.setDate(cur.getDate() + 1)
  }
  return count
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso)
  const date = `${d.getDate()} ${ID_MONTHS[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`
  const time = `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
  return `${date}, ${time}`
}

// ─── Status labels ────────────────────────────────────────────────────────────

export const STATUS_LABEL: Record<LeaveStatus, string> = {
  approved: "Disetujui",
  pending: "Menunggu",
  rejected: "Ditolak",
  draft: "Draft",
}

export const STATUS_BADGE_VARIANT: Record<
  LeaveStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  approved: "default",
  pending: "secondary",
  rejected: "destructive",
  draft: "outline",
}

export const LEAVE_TYPE_LABEL: Record<LeaveType, string> = {
  tahunan: "Cuti Tahunan",
  besar: "Cuti Besar",
  sakit: "Cuti Sakit",
  melahirkan: "Cuti Melahirkan",
  penting: "Cuti Alasan Penting",
  cltn: "CLTN",
}

/** Types that require supporting documents */
export const DOCUMENT_REQUIRED_TYPES: LeaveType[] = ["sakit", "melahirkan", "cltn"]

export function requiresDocument(type: LeaveType): boolean {
  return DOCUMENT_REQUIRED_TYPES.includes(type)
}

// ─── Color helpers ────────────────────────────────────────────────────────────

export function getStatusColor(status: LeaveStatus): string {
  return {
    approved: "text-green-600 bg-green-50 border-green-200",
    pending: "text-amber-600 bg-amber-50 border-amber-200",
    rejected: "text-red-600 bg-red-50 border-red-200",
    draft: "text-muted-foreground bg-muted border-border",
  }[status]
}

export function getBalanceColor(remaining: number, total: number): string {
  const pct = typeof total === "number" ? remaining / total : 1
  if (pct <= 0.25) return "text-destructive"
  if (pct <= 0.5) return "text-amber-600"
  return "text-green-600"
}