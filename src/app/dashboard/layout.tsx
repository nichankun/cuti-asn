import type { Metadata } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"

import { SidebarProvider } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { TopBar } from "@/components/top-bar"
import { TooltipProvider } from "@/components/ui/tooltip"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700"],
})

export const metadata: Metadata = {
  title: "SiCuti ASN — Sistem Pengajuan Cuti",
  description: "Sistem Informasi Pengajuan Cuti Aparatur Sipil Negara",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body 
        className={`${inter.variable} ${jakarta.variable} font-sans antialiased min-h-screen flex flex-col`} 
        suppressHydrationWarning
      >
        <TooltipProvider>
          <SidebarProvider>
            <AppSidebar />
            <div className="flex flex-col flex-1 min-w-0">
              <TopBar />
              <main className="flex-1 p-6 bg-muted/30 min-h-[calc(100vh-56px)]">
                {children}
              </main>
            </div>
          </SidebarProvider>
        </TooltipProvider>
      </body>
    </html>
  )
}