import { useEffect, useRef } from 'react'

export default function Background() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)
    let raf

    const STAR_COUNT = Math.min(140, Math.floor((w * h) / 14000))
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.4 + 0.2,
      a: Math.random() * 0.6 + 0.2,
      tw: Math.random() * 0.02 + 0.005,
      phase: Math.random() * Math.PI * 2,
    }))

    const colors = ['#ffb8d1', '#f4c878', '#c8a8ff', '#fff8ef']

    let t = 0
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      t += 0.016
      stars.forEach((s) => {
        const alpha = s.a + Math.sin(t * 2 + s.phase) * 0.3
        const color = colors[Math.floor(s.phase * 10) % colors.length]
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = color
        ctx.globalAlpha = Math.max(0.05, Math.min(1, alpha))
        ctx.shadowBlur = 6
        ctx.shadowColor = color
        ctx.fill()
      })
      ctx.globalAlpha = 1
      ctx.shadowBlur = 0
      raf = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <canvas ref={canvasRef} className="stars" aria-hidden="true" />
    </>
  )
}
