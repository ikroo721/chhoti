import { motion } from 'framer-motion'
import ChapterMark from './ChapterMark'

const SPARKLES = [
  { top: '14%',  left: '12%',  size: 1.6, char: '✦', delay: 0 },
  { top: '20%',  right: '15%', size: 1.2, char: '✧', delay: 0.6 },
  { top: '52%',  left: '8%',   size: 1.0, char: '❀', delay: 1.1 },
  { top: '48%',  right: '10%', size: 1.4, char: '✦', delay: 1.6 },
  { bottom: '28%', left: '18%', size: 1.3, char: '✧', delay: 2.1 },
  { bottom: '22%', right: '20%', size: 1.5, char: '❀', delay: 0.9 },
  { top: '34%',  left: '46%',  size: 0.9, char: '✦', delay: 2.6 },
]

export default function Gudiya() {
  return (
    <section className="chapter chapter-gudiya" id="gudiya">
      <div className="container">
        <ChapterMark numeral="IV" label="Chhoti Gudiya" />

        <div className="gudiya-stage">
          <div className="gudiya-sparkles" aria-hidden="true">
            {SPARKLES.map((s, i) => (
              <motion.span
                key={i}
                className="gudiya-sparkle"
                style={{
                  top: s.top,
                  bottom: s.bottom,
                  left: s.left,
                  right: s.right,
                  fontSize: `${s.size}rem`,
                }}
                animate={{
                  opacity: [0.25, 1, 0.25],
                  scale: [0.85, 1.15, 0.85],
                  rotate: [0, 12, 0],
                }}
                transition={{
                  duration: 3.5 + (i % 3) * 0.8,
                  repeat: Infinity,
                  delay: s.delay,
                  ease: 'easeInOut',
                }}
              >
                {s.char}
              </motion.span>
            ))}
          </div>

          <motion.span
            className="gudiya-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            — the name only I get to call you —
          </motion.span>

          <motion.span
            className="gudiya-pre"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            you are my
          </motion.span>

          <motion.div
            className="gudiya-name-wrap"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.4, delay: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className="gudiya-glow" aria-hidden="true" />
            <motion.h2
              className="gudiya-name"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              Chhoti Gudiya
            </motion.h2>
          </motion.div>

          <motion.svg
            className="gudiya-flourish"
            viewBox="0 0 220 30"
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, delay: 1.5, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <path
              d="M 12 15 L 88 15 M 208 15 L 132 15"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path
              d="M 88 15 Q 96 6 104 15 Q 112 24 120 15 Q 128 6 132 15"
              stroke="currentColor"
              strokeWidth="1"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="110" cy="15" r="3" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="110" cy="15" r="1.2" fill="currentColor" />
          </motion.svg>

          <motion.p
            className="gudiya-after"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 1.85, ease: [0.2, 0.8, 0.2, 1] }}
          >
            my forever, my dearest, my favourite name to say.
            <br />
            <em>and you always will be.</em>
          </motion.p>
        </div>
      </div>
    </section>
  )
}
