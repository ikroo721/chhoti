import Background from './components/Background'
import Hero from './components/Hero'
import Numbers from './components/Numbers'
import Words from './components/Words'
import TypedLetter from './components/TypedLetter'
import Gudiya from './components/Gudiya'
import Toast from './components/Toast'
import MusicToggle from './components/MusicToggle'
import Footer from './components/Footer'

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
        <Toast />
      </main>
      <Footer />
      <MusicToggle />
    </>
  )
}
