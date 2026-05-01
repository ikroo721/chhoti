import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import ChapterMark from './ChapterMark'

const LETTER = `Tasmia,

There are people you meet, and there are people you find.
You are one of the rare, precious few I found — and kept.

Thank you for the late-night calls and the inside jokes only we know.
Thank you for remembering the smallest things I say.
Thank you for being soft in a world that is too often sharp.

I hope this year brings you everything quiet and beautiful.
Slow mornings. Books that move you. Songs that feel like home.
Conversations that stretch past midnight, and rest that finally feels deserved.

May you receive the kind of love — from the world, from your people, from yourself —
that you have always so freely given to everyone else.

Happy birthday, my dearest.
You are so deeply, deeply loved.`

const SPEED = 22

export default function TypedLetter() {
  const ref = useRef(null)
  const [chars, setChars] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    if (!ref.current) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setStarted(true)
      setChars(LETTER.length)
      return
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          obs.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    const id = setInterval(() => {
      setChars((c) => {
        if (c >= LETTER.length) {
          clearInterval(id)
          return c
        }
        return c + 1
      })
    }, SPEED)
    return () => clearInterval(id)
  }, [started])

  const visible = LETTER.slice(0, chars)
  const done = chars >= LETTER.length

  return (
    <section className="chapter chapter-letter" id="letter" ref={ref}>
      <div className="container">
        <ChapterMark numeral="III" label="A letter, slowly" />

        <motion.article
          className="typed-paper"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
        >
          <div className="typed-paper-corner tl" />
          <div className="typed-paper-corner tr" />
          <div className="typed-paper-corner bl" />
          <div className="typed-paper-corner br" />

          <pre className="typed-text">
            {visible}
            {!done && started && <span className="typed-cursor" aria-hidden="true">▍</span>}
          </pre>

          {!done && started && (
            <button
              className="link-btn"
              onClick={() => setChars(LETTER.length)}
              aria-label="Show the full letter"
            >
              skip the typing &rarr;
            </button>
          )}
        </motion.article>
      </div>
    </section>
  )
}
