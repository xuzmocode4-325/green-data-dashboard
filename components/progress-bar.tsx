import { cn } from "@/lib/utils"

interface ProgressBarProps {
  value: number
  color: string
  className?: string
}

export function ProgressBar({ value, color, className }: ProgressBarProps) {
  return (
    <div className={cn("w-full h-1 bg-[#e8efe3] rounded-sm overflow-hidden", className)}>
      <div
        className="h-full rounded-sm"
        style={{
          width: `${value}%`,
          backgroundColor: color,
        }}
      />
    </div>
  )
}
