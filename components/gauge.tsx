"use client"

import { useEffect, useRef } from "react"

interface GaugeProps {
  value: number // 0-100
  color: string
  bgColor: string
  size?: number
}

export function Gauge({ value, color, bgColor, size = 120 }: GaugeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const dpr = window.devicePixelRatio || 1
    canvas.width = size * dpr
    canvas.height = (size / 2) * dpr
    ctx.scale(dpr, dpr)

    // Clear canvas
    ctx.clearRect(0, 0, size, size / 2)

    const centerX = size / 2
    const centerY = size / 2
    const radius = size / 2 - 10

    // Draw background arc (semi-circle)
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, Math.PI, 0)
    ctx.strokeStyle = bgColor
    ctx.lineWidth = 10
    ctx.stroke()

    // Draw gauge indicator
    const normalizedValue = Math.min(Math.max(value, 0), 100)
    const startAngle = Math.PI
    const endAngle = startAngle - (Math.PI * normalizedValue) / 100

    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, startAngle, endAngle, true)
    ctx.strokeStyle = color
    ctx.lineWidth = 10
    ctx.stroke()

    // Draw indicator line
    const angle = Math.PI - (Math.PI * normalizedValue) / 100
    const indicatorLength = radius - 5
    const endX = centerX + Math.cos(angle) * indicatorLength
    const endY = centerY + Math.sin(angle) * indicatorLength

    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.lineTo(endX, endY)
    ctx.strokeStyle = "#000"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw indicator circle
    ctx.beginPath()
    ctx.arc(centerX, centerY, 5, 0, 2 * Math.PI)
    ctx.fillStyle = "#000"
    ctx.fill()

    // Draw min/max indicators
    ctx.beginPath()
    ctx.moveTo(centerX - radius, centerY)
    ctx.lineTo(centerX - radius, centerY - 5)
    ctx.moveTo(centerX + radius, centerY)
    ctx.lineTo(centerX + radius, centerY - 5)
    ctx.strokeStyle = "#000"
    ctx.lineWidth = 2
    ctx.stroke()

    // Draw center indicator
    ctx.beginPath()
    ctx.moveTo(centerX, centerY - radius + 5)
    ctx.lineTo(centerX, centerY - radius)
    ctx.strokeStyle = "#000"
    ctx.lineWidth = 2
    ctx.stroke()
  }, [value, color, bgColor, size])

  return (
    <canvas ref={canvasRef} width={size} height={size / 2} style={{ width: `${size}px`, height: `${size / 2}px` }} />
  )
}
