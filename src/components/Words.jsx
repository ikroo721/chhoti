import { motion } from 'framer-motion'
import ChapterMark from './ChapterMark'

const PHRASES = [
  { id: 1, content: <>There are people you meet.</> },
  { id: 2, content: <>And there are people you <em>find</em>.</> },
  { id: 3, content: <>You were the rare, precious kind I found.</> },
  { id: 4, content: <>And every day since &mdash; <em>kept</em>.</> },
  { id: 5, content: <>Happy birthday, my dearest friend.</> },
]

export default function Words() {
  return (
    <section className="chapter chapter-words" id="words">
      <div className="container">
        <ChapterMark numeral="II" label="Words for you" />
      </div>

      <div className="words-flow">
        {PHRASES.map((p, i) => (
          <motion.div
            key={p.id}
            className="word-block"
            initial={{ opacity: 0, y: 70, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <span className="word-block-num">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="word-block-text">{p.content}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
