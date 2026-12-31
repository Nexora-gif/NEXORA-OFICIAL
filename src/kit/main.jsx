import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { LazyMotion, MotionConfig, domMax } from 'framer-motion'
import '../index.css'
import Kit from './Kit.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <Kit />
      </MotionConfig>
    </LazyMotion>
  </StrictMode>,
)
