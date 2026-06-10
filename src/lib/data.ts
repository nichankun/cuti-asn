import type {
  User,
  LeaveBalance,
  LeaveApplication,
  ApprovalStep,
  TeamLeave,
  Notification,
  ReportStat,
  ChartBar,
  LeaveDistribution,
  Employee,
  LeaveType,
} from "./types"

// ─── Current user ─────────────────────────────────────────────────────────────

export const CURRENT_USER: User = {
  id: "u-001",
  nip: "198504122010011001",
  name: "Andi Darma, S.Kom",
  title: "S.Kom",
  jabatan: "Pranata Komputer Muda",
  unit: "Bidang Teknologi Informasi",
  golongan: "III/b",
  tmtJabatan: "1 April 2020",
  atasanLangsung: "Hendra Wijaya, S.Sos",
  email: "andi.darma@instansi.go.id",
  phone: "08123456789",
  initials: "AD",
  avatarGradient: "from-[#667eea] to-[#764ba2]",
  instansi: "Pemerintah Kota Contoh",
}

// ─── Leave balances ───────────────────────────────────────────────────────────

export const LEAVE_BALANCES: LeaveBalance[] = [
  {
    type: "tahunan",
    label: "Cuti Tahunan",
    total: 12,
    used: 4,
    remaining: 8,
    unit: "hari",
    color: "hsl(var(--primary))",
  },
  {
    type: "besar",
    label: "Cuti Besar",
    total: 90,
    used: 30,
    remaining: 60,
    unit: "hari",
    color: "#22c55e",
  },
  {
    type: "sakit",
    label: "Cuti Sakit",
    total: 14,
    used: 0,
    remaining: 14,
    unit: "hari",
    color: "#7C3AED",
  },
  {
    type: "melahirkan",
    label: "Cuti Melahirkan",
    total: 90,
    used: 0,
    remaining: 90,
    unit: "hari",
    color: "#f59e0b",
  },
  {
    type: "cltn",
    label: "CLTN",
    total: 3,
    used: 0,
    remaining: 3,
    unit: "tahun",
    color: "#ef4444",
  },
]

// ─── Leave type options ────────────────────────────────────────────────────────

export const LEAVE_TYPE_OPTIONS: { value: LeaveType; label: string }[] = [
  { value: "tahunan", label: "Cuti Tahunan" },
  { value: "besar", label: "Cuti Besar" },
  { value: "sakit", label: "Cuti Sakit" },
  { value: "melahirkan", label: "Cuti Melahirkan" },
  { value: "penting", label: "Cuti Alasan Penting" },
  { value: "cltn", label: "CLTN (Cuti di Luar Tanggungan Negara)" },
]

// ─── PLT options ──────────────────────────────────────────────────────────────

export const PLT_OPTIONS = [
  { value: "u-002", label: "Budi Santoso, S.T." },
  { value: "u-003", label: "Dewi Kurniawati, S.Kom" },
  { value: "u-004", label: "Reza Firmansyah, M.T." },
]

// ─── Leave applications (riwayat) ─────────────────────────────────────────────

export const LEAVE_APPLICATIONS: LeaveApplication[] = [
  {
    id: "CUTI-2025-006",
    type: "tahunan",
    typeLabel: "Cuti Tahunan",
    startDate: "2025-06-12",
    endDate: "2025-06-14",
    workDays: 3,
    status: "pending",
    applicant: {
      id: "u-001",
      name: "Andi Darma",
      initials: "AD",
      unit: "Bid. TI",
      avatarGradient: "from-[#667eea] to-[#764ba2]",
    },
    plt: "Budi Santoso, S.T.",
    address: "Jl. Merdeka No. 12, RT 03/05, Pamulang, Tangerang Selatan",
    phone: "08123456789",
    reason: "Keperluan keluarga dan istirahat",
    submittedAt: "2025-06-10T09:34:00",
  },
  {
    id: "CUTI-2025-003",
    type: "tahunan",
    typeLabel: "Cuti Tahunan",
    startDate: "2025-04-03",
    endDate: "2025-04-05",
    workDays: 3,
    status: "approved",
    applicant: {
      id: "u-001",
      name: "Andi Darma",
      initials: "AD",
      unit: "Bid. TI",
      avatarGradient: "from-[#667eea] to-[#764ba2]",
    },
    plt: "Budi Santoso, S.T.",
    address: "Jl. Merdeka No. 12, Tangsel",
    phone: "08123456789",
    reason: "Keperluan keluarga",
    submittedAt: "2025-03-28T10:00:00",
  },
  {
    id: "CUTI-2025-002",
    type: "penting",
    typeLabel: "Cuti Alasan Penting",
    startDate: "2025-03-17",
    endDate: "2025-03-17",
    workDays: 1,
    status: "rejected",
    applicant: {
      id: "u-001",
      name: "Andi Darma",
      initials: "AD",
      unit: "Bid. TI",
      avatarGradient: "from-[#667eea] to-[#764ba2]",
    },
    plt: "-",
    address: "Jl. Merdeka No. 12, Tangsel",
    phone: "08123456789",
    reason: "Urusan mendadak",
    submittedAt: "2025-03-16T08:00:00",
  },
  {
    id: "CUTI-2025-001",
    type: "tahunan",
    typeLabel: "Cuti Tahunan",
    startDate: "2025-01-02",
    endDate: "2025-01-03",
    workDays: 2,
    status: "approved",
    applicant: {
      id: "u-001",
      name: "Andi Darma",
      initials: "AD",
      unit: "Bid. TI",
      avatarGradient: "from-[#667eea] to-[#764ba2]",
    },
    plt: "Budi Santoso, S.T.",
    address: "Jl. Merdeka No. 12, Tangsel",
    phone: "08123456789",
    reason: "Liburan awal tahun",
    submittedAt: "2024-12-27T09:00:00",
  },
  {
    id: "CUTI-2024-018",
    type: "besar",
    typeLabel: "Cuti Besar",
    startDate: "2024-10-15",
    endDate: "2024-12-12",
    workDays: 60,
    status: "approved",
    applicant: {
      id: "u-001",
      name: "Andi Darma",
      initials: "AD",
      unit: "Bid. TI",
      avatarGradient: "from-[#667eea] to-[#764ba2]",
    },
    plt: "Dewi Kurniawati, S.Kom",
    address: "Jl. Merdeka No. 12, Tangsel",
    phone: "08123456789",
    reason: "Cuti besar periode 2024",
    submittedAt: "2024-10-01T08:00:00",
  },
]

// ─── Approval detail steps ────────────────────────────────────────────────────

export const APPROVAL_STEPS: ApprovalStep[] = [
  { label: "Pengajuan", subLabel: "Terkirim", status: "done" },
  { label: "Atasan", subLabel: "Langsung", status: "active" },
  { label: "Kepala", subLabel: "Unit", status: "waiting" },
  { label: "Surat", subLabel: "Terbit", status: "waiting" },
]

// ─── Pending approvals (for atasan) ──────────────────────────────────────────

export const PENDING_APPROVALS: LeaveApplication[] = [
  {
    id: "CUTI-2025-007",
    type: "tahunan",
    typeLabel: "Cuti Tahunan",
    startDate: "2025-06-16",
    endDate: "2025-06-18",
    workDays: 3,
    status: "pending",
    applicant: {
      id: "u-005",
      name: "Siti Rahayu, S.Psi",
      initials: "SR",
      unit: "Analis SDM · Bidang SDM & Kepegawaian",
      avatarGradient: "from-[#f093fb] to-[#f5576c]",
    },
    plt: "Dewi K.",
    address: "",
    phone: "",
    reason: "Keperluan keluarga",
    submittedAt: "2025-06-10T00:00:00",
  },
  {
    id: "CUTI-2025-008",
    type: "tahunan",
    typeLabel: "Cuti Tahunan",
    startDate: "2025-06-19",
    endDate: "2025-06-20",
    workDays: 2,
    status: "pending",
    applicant: {
      id: "u-006",
      name: "Budi Wibowo, S.T.",
      initials: "BW",
      unit: "Perancang Sistem · Bidang TI",
      avatarGradient: "from-[#4facfe] to-[#00f2fe]",
    },
    plt: "Reza F.",
    address: "",
    phone: "",
    reason: "Pernikahan saudara",
    submittedAt: "2025-06-10T00:00:00",
  },
  {
    id: "CUTI-2025-009",
    type: "sakit",
    typeLabel: "Cuti Sakit",
    startDate: "2025-06-11",
    endDate: "2025-06-11",
    workDays: 1,
    status: "pending",
    hasDocument: true,
    applicant: {
      id: "u-007",
      name: "Muhammad Hasan, A.Md",
      initials: "MH",
      unit: "Pengelola Data · Bidang TI",
      avatarGradient: "from-[#f7971e] to-[#ffd200]",
    },
    plt: "-",
    address: "",
    phone: "",
    reason: "Demam, surat dokter terlampir",
    submittedAt: "2025-06-11T00:00:00",
  },
]

export const PROCESSED_APPROVALS: LeaveApplication[] = [
  {
    id: "CUTI-2025-005",
    type: "besar",
    typeLabel: "Cuti Besar",
    startDate: "2025-06-23",
    endDate: "2025-06-27",
    workDays: 5,
    status: "approved",
    applicant: {
      id: "u-008",
      name: "Rina Pertiwi",
      initials: "RP",
      unit: "Bidang Keuangan",
      avatarGradient: "from-[#43e97b] to-[#38f9d7]",
    },
    plt: "-",
    address: "",
    phone: "",
    reason: "-",
    submittedAt: "2025-06-08T00:00:00",
  },
  {
    id: "CUTI-2025-004",
    type: "tahunan",
    typeLabel: "Cuti Tahunan",
    startDate: "2025-06-09",
    endDate: "2025-06-10",
    workDays: 2,
    status: "approved",
    applicant: {
      id: "u-005",
      name: "Siti Rahayu",
      initials: "SR",
      unit: "Bidang SDM",
      avatarGradient: "from-[#f093fb] to-[#f5576c]",
    },
    plt: "-",
    address: "",
    phone: "",
    reason: "-",
    submittedAt: "2025-06-05T00:00:00",
  },
]

// ─── Team leave for dashboard & calendar ─────────────────────────────────────

export const TEAM_LEAVES: TeamLeave[] = [
  {
    applicant: { name: "Siti Rahayu", initials: "SR", avatarGradient: "from-[#f093fb] to-[#f5576c]" },
    type: "Cuti Tahunan",
    dateRange: "9–10 Jun",
    days: 2,
    status: "approved",
  },
  {
    applicant: { name: "Budi Wibowo", initials: "BW", avatarGradient: "from-[#4facfe] to-[#00f2fe]" },
    type: "Cuti Tahunan",
    dateRange: "12–14 Jun",
    days: 3,
    status: "pending",
  },
  {
    applicant: { name: "Rina Pertiwi", initials: "RP", avatarGradient: "from-[#43e97b] to-[#38f9d7]" },
    type: "Cuti Besar",
    dateRange: "20–24 Jun",
    days: 5,
    status: "approved",
  },
]

// ─── Notifications ────────────────────────────────────────────────────────────

export const NOTIFICATIONS: Notification[] = [
  {
    id: "n-001",
    message: "Pengajuan cuti Anda **disetujui** oleh Bpk. Hendra Wijaya",
    time: "2 jam yang lalu",
    read: false,
    variant: "success",
  },
  {
    id: "n-002",
    message: "Saldo cuti tahunan Anda tinggal **8 hari**",
    time: "1 hari yang lalu",
    read: false,
    variant: "warning",
  },
  {
    id: "n-003",
    message: "Pengajuan cuti baru dari **Siti Rahayu** menunggu persetujuan",
    time: "3 hari yang lalu",
    read: true,
    variant: "default",
  },
]

// ─── Report stats ─────────────────────────────────────────────────────────────

export const REPORT_STATS: ReportStat[] = [
  { label: "Total Pengajuan 2025", value: 47, meta: "+12 dari tahun lalu" },
  { label: "Rata-rata Hari Cuti", value: "4.2", meta: "hari per pengajuan" },
  { label: "Tingkat Persetujuan", value: "91%", meta: "dari total pengajuan", color: "text-green-600" },
  { label: "Pegawai Saldo 0", value: 2, meta: "tidak bisa ajukan cuti tahunan", color: "text-destructive" },
]

export const CHART_BARS: ChartBar[] = [
  { month: "Jan", value: 3 },
  { month: "Feb", value: 5 },
  { month: "Mar", value: 8 },
  { month: "Apr", value: 6 },
  { month: "Mei", value: 4 },
  { month: "Jun", value: 9 },
  { month: "Jul", value: 0 },
  { month: "Agu", value: 0 },
  { month: "Sep", value: 0 },
  { month: "Okt", value: 0 },
  { month: "Nov", value: 0 },
  { month: "Des", value: 0 },
]

export const LEAVE_DISTRIBUTIONS: LeaveDistribution[] = [
  { label: "Cuti Tahunan", count: 32, percentage: 68, color: "bg-primary" },
  { label: "Cuti Sakit", count: 8, percentage: 17, color: "bg-amber-500" },
  { label: "Cuti Alasan Penting", count: 4, percentage: 8.5, color: "bg-violet-600" },
  { label: "Cuti Besar", count: 2, percentage: 4.3, color: "bg-green-500" },
  { label: "Cuti Melahirkan", count: 1, percentage: 2.2, color: "bg-destructive" },
]

// ─── Employees ────────────────────────────────────────────────────────────────

export const EMPLOYEES: Employee[] = [
  {
    id: "u-001",
    nip: "198504122010011001",
    name: "Andi Darma, S.Kom",
    title: "S.Kom",
    jabatan: "Pranata Komputer Muda",
    unit: "Bidang TI",
    initials: "AD",
    avatarGradient: "from-[#667eea] to-[#764ba2]",
    email: "andi.darma@instansi.go.id",
    annualLeaveRemaining: 8,
    annualLeaveTotal: 12,
    status: "active",
  },
  {
    id: "u-005",
    nip: "199002151512022003",
    name: "Siti Rahayu, S.Psi",
    title: "S.Psi",
    jabatan: "Analis SDM",
    unit: "Bidang SDM",
    initials: "SR",
    avatarGradient: "from-[#f093fb] to-[#f5576c]",
    email: "siti.rahayu@instansi.go.id",
    annualLeaveRemaining: 3,
    annualLeaveTotal: 12,
    status: "active",
  },
  {
    id: "u-006",
    nip: "198812032009011005",
    name: "Budi Wibowo, S.T.",
    title: "S.T.",
    jabatan: "Perancang Sistem",
    unit: "Bidang TI",
    initials: "BW",
    avatarGradient: "from-[#4facfe] to-[#00f2fe]",
    email: "budi.wibowo@instansi.go.id",
    annualLeaveRemaining: 10,
    annualLeaveTotal: 12,
    status: "active",
  },
  {
    id: "u-008",
    nip: "199503252018022001",
    name: "Rina Pertiwi, S.Ak",
    title: "S.Ak",
    jabatan: "Pengelola Keuangan",
    unit: "Bidang Keuangan",
    initials: "RP",
    avatarGradient: "from-[#43e97b] to-[#38f9d7]",
    email: "rina.pertiwi@instansi.go.id",
    annualLeaveRemaining: 12,
    annualLeaveTotal: 12,
    status: "on-leave",
  },
]

// ─── Calendar data ────────────────────────────────────────────────────────────

/** June 2025 calendar: days with approved/pending leave */
export const CALENDAR_JUNE_2025: Record<number, "approved" | "pending" | "today"> = {
  9: "approved",
  10: "approved",
  11: "today",
  12: "pending",
  13: "pending",
  23: "approved",
  24: "approved",
  25: "approved",
  26: "approved",
  27: "approved",
}

export const CALENDAR_TEAM_LIST = [
  {
    applicant: { name: "Siti Rahayu", initials: "SR", avatarGradient: "from-[#f093fb] to-[#f5576c]" },
    type: "Cuti Tahunan",
    dateRange: "9–10 Jun",
    days: 2,
    status: "approved" as const,
    note: "Aktif",
  },
  {
    applicant: { name: "Andi Darma", initials: "AD", avatarGradient: "from-[#667eea] to-[#764ba2]" },
    type: "Cuti Tahunan",
    dateRange: "12–14 Jun",
    days: 3,
    status: "pending" as const,
    note: "Menunggu",
  },
  {
    applicant: { name: "Rina Pertiwi", initials: "RP", avatarGradient: "from-[#43e97b] to-[#38f9d7]" },
    type: "Cuti Besar",
    dateRange: "23–27 Jun",
    days: 5,
    status: "approved" as const,
    note: "Disetujui",
  },
  {
    applicant: { name: "Muhammad Hasan", initials: "MH", avatarGradient: "from-[#f7971e] to-[#ffd200]" },
    type: "Cuti Sakit",
    dateRange: "11 Jun",
    days: 1,
    status: "approved" as const,
    note: "Aktif",
  },
]