import { motion } from 'framer-motion'
import ChapterMark from './ChapterMark'

const PRE_LINES = [
  'in case the year ever feels heavy,',
  'in case the world ever feels loud,',
  'in case you forget — even for a second —',
]

const POST_LINES = [
  <>you are <em>deeply</em>, completely loved.</>,
  <>proudly, endlessly, exactly as you are.</>,
  <>and <em>never, ever</em> alone in any of it.</>,
]

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.4 },
  transition: { duration: 0.85, delay, ease: [0.2, 0.8, 0.2, 1] },
})

export default function Postscript() {
  return (
    <section className="chapter chapter-postscript" id="postscript">
      <div className="container">
        <ChapterMark numeral="V" label="P.S." />

        <div className="ps-stage">
          <motion.span className="ps-eyebrow" {...fade(0.1)}>
            — one last thing —
          </motion.span>

          <motion.h2
            className="ps-mark"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.3, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            P.S.
          </motion.h2>

          <div className="ps-body">
            {PRE_LINES.map((line, i) => (
              <motion.p
                key={`pre-${i}`}
                className="ps-line"
                {...fade(0.7 + i * 0.18)}
              >
                {line}
              </motion.p>
            ))}

            <motion.p className="ps-emphasis" {...fade(1.45)}>
              remember —
            </motion.p>

            {POST_LINES.map((line, i) => (
              <motion.p
                key={`post-${i}`}
                className="ps-line"
                {...fade(1.7 + i * 0.18)}
              >
                {line}
              </motion.p>
            ))}
          </div>

          <motion.svg
            className="ps-flourish"
            viewBox="0 0 200 24"
            aria-hidden="true"
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1, delay: 2.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <path
              d="M 12 12 L 80 12 M 188 12 L 120 12"
              stroke="currentColor"
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <path
              d="M 80 12 Q 88 4 96 12 Q 104 20 112 12 Q 118 4 120 12"
              stroke="currentColor"
              strokeWidth="0.9"
              fill="none"
              strokeLinecap="round"
            />
            <circle cx="100" cy="12" r="2.4" fill="none" stroke="currentColor" strokeWidth="0.9" />
            <circle cx="100" cy="12" r="1" fill="currentColor" />
          </motion.svg>

          <motion.p className="ps-sign" {...fade(2.6)}>
            happy birthday, my dearest <em>gudiya</em>.
            <br />
            and every single one after.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
