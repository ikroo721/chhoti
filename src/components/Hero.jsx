import { motion } from 'framer-motion'
import Petals from './Petals'

const fadeUp = {
  hidden: { opacity: 0, y: 28, filter: 'blur(8px)' },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,
      delay: i * 0.18,
      ease: [0.2, 0.8, 0.2, 1],
    },
  }),
}

export default function Hero() {
  return (
    <section className="hero">
      <Petals count={20} />

      <div className="hero-content container">
        <motion.div
          className="hero-date"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
        >
          <span className="dot" />
          May · 02 · 2026
          <span className="dot" />
        </motion.div>

        <motion.p
          className="hero-greet"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1}
        >
          Happy Birthday,
        </motion.p>

        <motion.h1
          className="hero-name"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={2}
        >
          Tasmia
        </motion.h1>

        <motion.div
          className="divider-mark"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
        >
          <span className="line" />
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 21s-7-4.35-9.5-9C.83 8.5 3 4 7 4c2 0 3.5 1 5 3 1.5-2 3-3 5-3 4 0 6.17 4.5 4.5 8-2.5 4.65-9.5 9-9.5 9z" />
          </svg>
          <span className="line" />
        </motion.div>

        <motion.p
          className="hero-tagline"
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
        >
          To my dearest friend — a soul made of moonlight, kindness, and quiet magic.
        </motion.p>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
      >
        <span>Scroll</span>
        <span className="mouse" />
      </motion.div>
    </section>
  )
}
