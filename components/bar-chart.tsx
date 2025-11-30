interface BarChartProps {
  value: number
  color: string
}

export function BarChart({ value, color }: BarChartProps) {
  return (
    <div className="w-full h-6 bg-[#f9f5ed] rounded-sm overflow-hidden">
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
