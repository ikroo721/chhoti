import { motion } from 'framer-motion'
import ChapterMark from './ChapterMark'

const FIGURES = [
  {
    value: '01',
    unit: 'of one',
    text: 'there is no one else like you on this earth — and there never will be.',
  },
  {
    value: '365',
    unit: 'mornings',
    text: 'fresh and waiting — and every single one of them is yours.',
  },
  {
    value: '12',
    unit: 'months',
    text: 'of new music, new memories, and the same old laughter we love.',
  },
  {
    value: '∞',
    unit: 'reasons',
    text: 'we have to celebrate you — and somehow we keep finding more.',
  },
]

const fade = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] },
  }),
}

export default function Numbers() {
  return (
    <section className="chapter chapter-numbers" id="numbers">
      <div className="container">
        <ChapterMark numeral="I" label="By the numbers" />

        <motion.h2
          className="big-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        >
          A few <em>important</em> figures
        </motion.h2>

        <p className="section-lede">
          Some numbers worth saying out loud — for the woman they all add up to.
        </p>

        <div className="numbers-grid">
          {FIGURES.map((f, i) => (
            <motion.div
              key={f.unit}
              className="number-card"
              variants={fade}
              custom={i}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }}
            >
              <span className="number-value">{f.value}</span>
              <span className="number-divider" aria-hidden="true" />
              <span className="number-unit">{f.unit}</span>
              <p className="number-text">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
