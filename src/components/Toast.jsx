import { motion } from 'framer-motion'
import ChapterMark from './ChapterMark'

const TOASTS = [
  "to your laughter — the kind that doesn't apologize.",
  'to the way you remember the smallest things.',
  "to the songs we've worn down to nothing.",
  'to the inside jokes and the outside hugs.',
  'to your patience, your softness, your spine.',
  'to the friend you have always been to me.',
  'to another year. and many, many more.',
]

export default function Toast() {
  return (
    <section className="chapter chapter-toast" id="toast">
      <div className="container">
        <ChapterMark numeral="V" label="A toast" />

        <motion.h2
          className="big-title big-title-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          To another <em>year of you</em>
        </motion.h2>

        <p className="section-lede section-lede-center">
          Raise something soft. There are a few things I&rsquo;d like to say.
        </p>

        <motion.div
          className="toast-stage"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span className="toast-quote toast-quote-open" aria-hidden="true">&ldquo;</span>

          <ul className="toast-list">
            {TOASTS.map((t, i) => (
              <motion.li
                key={i}
                className="toast-line"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.85, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {t}
              </motion.li>
            ))}
          </ul>

          <span className="toast-quote toast-quote-close" aria-hidden="true">&rdquo;</span>
        </motion.div>

        <motion.p
          className="toast-sign"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          &mdash; happy birthday, my dearest friend
        </motion.p>
      </div>
    </section>
  )
}
