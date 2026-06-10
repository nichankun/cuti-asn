"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutGrid,
  FilePlus,
  Clock,
  CalendarDays,
  CheckCircle2,
  Users,
  BarChart3,
  UserCircle,
  Settings,
  LogOut,
  CalendarHeart,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"
import { CURRENT_USER } from "@/lib/data"
import { AvatarInitials } from "@/components/shared/avatar-initials"

const NAV_MAIN = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutGrid },
  { href: "/dashboard/pengajuan", label: "Ajukan Cuti", icon: FilePlus },
  { href: "/dashboard/riwayat", label: "Riwayat Cuti", icon: Clock },
  { href: "/dashboard/kalender", label: "Kalender Tim", icon: CalendarDays },
]

const NAV_MANAGEMENT = [
  { href: "/dashboard/persetujuan", label: "Persetujuan", icon: CheckCircle2, badge: 3 },
  { href: "/dashboard/pegawai", label: "Data Pegawai", icon: Users },
  { href: "/dashboard/laporan", label: "Laporan & Rekap", icon: BarChart3 },
]

const NAV_ACCOUNT = [
  { href: "/dashboard/profil", label: "Profil Saya", icon: UserCircle },
  { href: "/dashboard/settings", label: "Pengaturan", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar collapsible="icon">
      {/* ─── Logo ─── */}
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild>
              <Link href="/dashboard">
                <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                  <CalendarHeart className="size-4" />
                </div>
                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="font-bold text-sm">SiCuti ASN</span>
                  <span className="text-xs text-muted-foreground">Sistem Pengajuan Cuti</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      {/* ─── Navigation ─── */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu Utama</SidebarGroupLabel>
          <SidebarMenu>
            {NAV_MAIN.map(({ href, label, icon: Icon }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton asChild isActive={pathname === href} tooltip={label}>
                  <Link href={href}>
                    <Icon />
                    <span>{label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Manajemen</SidebarGroupLabel>
          <SidebarMenu>
            {NAV_MANAGEMENT.map(({ href, label, icon: Icon, badge }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton asChild isActive={pathname === href} tooltip={label}>
                  <Link href={href}>
                    <Icon />
                    <span>{label}</span>
                  </Link>
                </SidebarMenuButton>
                {badge ? <SidebarMenuBadge>{badge}</SidebarMenuBadge> : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Akun</SidebarGroupLabel>
          <SidebarMenu>
            {NAV_ACCOUNT.map(({ href, label, icon: Icon }) => (
              <SidebarMenuItem key={href}>
                <SidebarMenuButton asChild isActive={pathname === href} tooltip={label}>
                  <Link href={href}>
                    <Icon />
                    <span>{label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      {/* ─── User footer ─── */}
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip="Profil & Keluar">
              <AvatarInitials
                initials={CURRENT_USER.initials}
                gradient={CURRENT_USER.avatarGradient}
                size="sm"
              />
              <div className="flex flex-col gap-0.5 leading-none min-w-0">
                <span className="font-medium text-sm truncate">{CURRENT_USER.name}</span>
                <span className="text-xs text-muted-foreground truncate">{CURRENT_USER.jabatan}</span>
              </div>
              <LogOut className="ml-auto size-4 text-muted-foreground" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}