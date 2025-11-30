"use client"

import { useEffect, useRef } from "react"

interface USMapProps {
  color: string
  showRegions?: boolean
}

export function USMap({ color, showRegions = false }: USMapProps) {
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

    // Draw simplified US map
    const drawMap = () => {
      const width = rect.width
      const height = rect.height

      // Create a simplified US map shape
      ctx.beginPath()

      // West Coast
      ctx.moveTo(width * 0.1, height * 0.2)
      ctx.lineTo(width * 0.15, height * 0.6)

      // Southern border
      ctx.lineTo(width * 0.3, height * 0.7)
      ctx.lineTo(width * 0.7, height * 0.8)

      // Florida
      ctx.lineTo(width * 0.8, height * 0.7)
      ctx.lineTo(width * 0.85, height * 0.5)

      // East Coast
      ctx.lineTo(width * 0.8, height * 0.3)

      // Northern border
      ctx.lineTo(width * 0.6, height * 0.2)
      ctx.lineTo(width * 0.3, height * 0.15)

      // Close the path
      ctx.lineTo(width * 0.1, height * 0.2)

      ctx.fillStyle = color
      ctx.fill()

      // Draw regions if showRegions is true
      if (showRegions) {
        // Draw state borders (simplified)
        ctx.beginPath()

        // Vertical divisions
        ctx.moveTo(width * 0.3, height * 0.15)
        ctx.lineTo(width * 0.3, height * 0.7)

        ctx.moveTo(width * 0.5, height * 0.18)
        ctx.lineTo(width * 0.5, height * 0.75)

        ctx.moveTo(width * 0.7, height * 0.25)
        ctx.lineTo(width * 0.7, height * 0.8)

        // Horizontal divisions
        ctx.moveTo(width * 0.15, height * 0.4)
        ctx.lineTo(width * 0.8, height * 0.4)

        ctx.moveTo(width * 0.3, height * 0.6)
        ctx.lineTo(width * 0.8, height * 0.6)

        ctx.strokeStyle = "#fff"
        ctx.lineWidth = 1
        ctx.stroke()
      }
    }

    drawMap()

    // Handle resize
    const handleResize = () => {
      const rect = canvas.getBoundingClientRect()
      canvas.width = rect.width * dpr
      canvas.height = rect.height * dpr
      ctx.scale(dpr, dpr)
      drawMap()
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [color, showRegions])

  return <canvas ref={canvasRef} className="w-full h-full" />
}
