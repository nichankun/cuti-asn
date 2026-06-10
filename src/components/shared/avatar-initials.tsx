import { cn } from "@/lib/utils"

interface AvatarInitialsProps {
  initials: string
  gradient: string // tailwind gradient classes e.g. "from-[#667eea] to-[#764ba2]"
  size?: "sm" | "md" | "lg"
  className?: string
}

const SIZE_MAP = {
  sm: "w-7 h-7 text-[10px]",
  md: "w-8 h-8 text-xs",
  lg: "w-[72px] h-[72px] text-2xl font-bold",
}

export function AvatarInitials({
  initials,
  gradient,
  size = "md",
  className,
}: AvatarInitialsProps) {
  return (
    <div
      className={cn(
        "rounded-full bg-linear-to-br flex items-center justify-center font-semibold text-white shrink-0",
        SIZE_MAP[size],
        gradient,
        className,
      )}
    >
      {initials}
    </div>
  )
}