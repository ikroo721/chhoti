import { useMemo } from 'react'
import { motion } from 'framer-motion'

const SHAPES = ['✦', '✧', '❀', '✿', '❁', '·']

export default function Petals({ count = 18 }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 8,
        duration: 18 + Math.random() * 14,
        size: 0.8 + Math.random() * 1.6,
        drift: (Math.random() - 0.5) * 200,
        rotate: Math.random() * 360,
        symbol: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        hue: Math.random() > 0.5 ? '#ffb8d1' : '#f4c878',
      })),
    [count]
  )

  return (
    <div className="petal-layer" aria-hidden="true">
      {petals.map((p) => (
        <motion.span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            fontSize: `${p.size}rem`,
            color: p.hue,
          }}
          initial={{ y: '-10vh', x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: '110vh',
            x: p.drift,
            rotate: p.rotate + 360,
            opacity: [0, 0.9, 0.9, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
            times: [0, 0.1, 0.85, 1],
          }}
        >
          {p.symbol}
        </motion.span>
      ))}
    </div>
  )
}
