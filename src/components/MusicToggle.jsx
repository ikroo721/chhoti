import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

// Soft, royalty-free ambient piano loop served via a public CDN.
const TRACK_URL =
  'https://cdn.pixabay.com/download/audio/2022/10/18/audio_31a1c1b8b2.mp3?filename=relaxing-mountains-rivers-streams-running-water-18178.mp3'

export default function MusicToggle() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const audio = new Audio(TRACK_URL)
    audio.loop = true
    audio.volume = 0.25
    audio.preload = 'metadata'
    audio.addEventListener('canplay', () => setReady(true))
    audio.addEventListener('error', () => setReady(false))
    audioRef.current = audio
    return () => {
      audio.pause()
      audioRef.current = null
    }
  }, [])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    try {
      if (playing) {
        audio.pause()
        setPlaying(false)
      } else {
        await audio.play()
        setPlaying(true)
      }
    } catch {
      setReady(false)
    }
  }

  if (!ready) return null

  return (
    <motion.button
      className={`music-toggle ${playing ? 'playing' : ''}`}
      onClick={toggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.6 }}
    >
      {playing ? (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M12 3v9.55A4 4 0 1014 16V7h4V3h-6z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      )}
    </motion.button>
  )
}
