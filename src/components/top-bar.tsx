"use client"

import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { NOTIFICATIONS } from "@/lib/data"
import { cn } from "@/lib/utils"

const VARIANT_ICON_COLOR: Record<string, string> = {
  success: "text-green-600 bg-green-50",
  warning: "text-amber-600 bg-amber-50",
  info: "text-blue-600 bg-blue-50",
  default: "text-muted-foreground bg-muted",
}

function parseMessage(msg: string) {
  const parts = msg.split(/\*\*(.*?)\*\*/g)
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
  )
}

const unreadCount = NOTIFICATIONS.filter((n) => !n.read).length

export function TopBar() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b bg-background px-4 sticky top-0 z-40">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      {/* Right actions */}
      <div className="ml-auto flex items-center gap-1">
        {/* Search */}
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Search className="h-4 w-4" />
          <span className="sr-only">Cari</span>
        </Button>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 relative">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border border-background" />
              )}
              <span className="sr-only">Notifikasi</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel className="flex items-center justify-between">
              <span>Notifikasi</span>
              <button className="text-xs text-primary font-normal hover:underline">
                Tandai semua dibaca
              </button>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {NOTIFICATIONS.map((notif) => (
              <DropdownMenuItem
                key={notif.id}
                className={cn(
                  "flex items-start gap-2.5 p-3 cursor-pointer",
                  !notif.read && "bg-primary/5",
                )}
              >
                <div
                  className={cn(
                    "w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold",
                    VARIANT_ICON_COLOR[notif.variant],
                  )}
                >
                  {notif.variant === "success" ? "✓" : notif.variant === "warning" ? "!" : "•"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs leading-relaxed">{parseMessage(notif.message)}</p>
                  <p className="text-[10px] text-muted-foreground mt-1">{notif.time}</p>
                </div>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}