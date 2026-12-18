import { MotionConfig } from 'framer-motion'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Industries from './components/Industries.jsx'
import LiveCase from './components/LiveCase.jsx'
import Pricing from './components/Pricing.jsx'
import Closing from './components/Closing.jsx'
import MobileCTA from './components/MobileCTA.jsx'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="grain relative">
        <Header />
        <main>
          <Hero />
          <Industries />
          <LiveCase />
          <Pricing />
          <Closing />
        </main>
        <MobileCTA />
      </div>
    </MotionConfig>
  )
}
