"use client"

import { useEffect, useRef } from "react"

interface LineChartProps {
  data: number[]
  color: string
  fillColor: string
  height?: number
}

export function LineChart({ data, color, fillColor, height = 100 }: LineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    // Clear canvas
    ctx.clearRect(0, 0, rect.width, rect.height)

    // Draw line chart
    const drawChart = () => {
      const width = rect.width
      const height = rect.height
      const padding = 2
      const chartWidth = width - padding * 2
      const chartHeight = height - padding * 2

      const maxValue = Math.max(...data)
      const minValue = Math.min(...data)
      const range = maxValue - minValue

      const points = data.map((value, index) => {
        const x = padding + (index / (data.length - 1)) * chartWidth
        const y = height - padding - ((value - minValue) / range) * chartHeight
        return { x, y }
      })

      // Draw filled area if fillColor is not transparent
      if (fillColor !== "transparent") {
        ctx.beginPath()
        ctx.moveTo(points[0].x, height)
        points.forEach((point) => {
          ctx.lineTo(point.x, point.y)
        })
        ctx.lineTo(points[points.length - 1].x, height)
        ctx.closePath()
        ctx.fillStyle = fillColor
        ctx.fill()
      }

      // Draw line
      ctx.beginPath()
      ctx.moveTo(points[0].x, points[0].y)
      points.forEach((point, i) => {
        if (i > 0) {
          ctx.lineTo(point.x, point.y)
        }
      })
      ctx.strokeStyle = color
      ctx.lineWidth = 2
      ctx.stroke()
    }

    drawChart()

    // Handle resize
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      drawChart()
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [data, color, fillColor])

  return <canvas ref={canvasRef} className="w-full h-full" />
}
