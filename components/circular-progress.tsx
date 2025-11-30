"use client"

import { useEffect, useRef } from "react"

interface CircularProgressProps {
  value: number
  color: string
  bgColor: string
  size?: number
  strokeWidth?: number
}

export function CircularProgress({ value, color, bgColor, size = 120, strokeWidth = 12 }: CircularProgressProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const dpr = window.devicePixelRatio || 1
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.scale(dpr, dpr)

    // Clear canvas
    ctx.clearRect(0, 0, size, size)

    const centerX = size / 2
    const centerY = size / 2
    const radius = (size - strokeWidth) / 2

    // Draw background circle
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
    ctx.strokeStyle = bgColor
    ctx.lineWidth = strokeWidth
    ctx.stroke()

    // Draw progress arc
    const startAngle = -Math.PI / 2 // Start from top
    const endAngle = startAngle + (2 * Math.PI * value) / 100

    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, startAngle, endAngle)
    ctx.strokeStyle = color
    ctx.lineWidth = strokeWidth
    ctx.stroke()

    // Draw text
    ctx.font = "bold 24px Arial"
    ctx.fillStyle = "#000"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(`${value}%`, centerX, centerY)
  }, [value, color, bgColor, size, strokeWidth])

  return <canvas ref={canvasRef} width={size} height={size} style={{ width: `${size}px`, height: `${size}px` }} />
}
