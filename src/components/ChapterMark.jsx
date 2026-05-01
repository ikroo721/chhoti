import { motion } from 'framer-motion'

export default function ChapterMark({ numeral, label }) {
  return (
    <motion.header
      className="chapter-mark"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <span className="chapter-numeral">{numeral}</span>
      <span className="chapter-rule" />
      <span className="chapter-label">{label}</span>
    </motion.header>
  )
}
