import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Problem from './components/Problem.jsx'
import Work from './components/Work.jsx'
import Features from './components/Features.jsx'
import Process from './components/Process.jsx'
import Pricing from './components/Pricing.jsx'
import TimeSaver from './components/TimeSaver.jsx'
import Care from './components/Care.jsx'
import Faq from './components/Faq.jsx'
import Closing from './components/Closing.jsx'
import Footer from './components/Footer.jsx'
import MobileCTA from './components/MobileCTA.jsx'

export default function App() {
  return (
    <>
      <a href="#inicio" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink">
        Saltar al contenido
      </a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Problem />
        <Work />
        <Features />
        <Process />
        <TimeSaver />
        <Pricing />
        <Care />
        <Faq />
        <Closing />
      </main>
      <Footer />
      <MobileCTA />
    </>
  )
}
