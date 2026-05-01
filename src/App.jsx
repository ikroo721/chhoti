import Background from './components/Background'
import Hero from './components/Hero'
import Numbers from './components/Numbers'
import Words from './components/Words'
import TypedLetter from './components/TypedLetter'
import Gudiya from './components/Gudiya'
import Postscript from './components/Postscript'
import MusicToggle from './components/MusicToggle'

export default function App() {
  return (
    <>
      <Background />
      <main>
        <Hero />
        <Numbers />
        <Words />
        <TypedLetter />
        <Gudiya />
        <Postscript />
      </main>
      <MusicToggle />
    </>
  )
}
