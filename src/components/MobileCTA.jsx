import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, WhatsAppIcon } from './ui.jsx'
import { EASE, SORELLA_URL, WA_DEFAULT } from '../lib.js'

// Sticky thumb-reach CTA on phones: appears after the hero, hides at the closing section.
export default function MobileCTA() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.85
      const contact = document.getElementById('contacto')
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.75 : false
      setShow(pastHero && !atContact)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:hidden"
        >
          <div className="flex gap-2 rounded-full border border-cream/10 bg-ink/80 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-xl">
            <a
              href={SORELLA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 rounded-full px-4 text-[0.78rem] font-medium text-cream/80"
            >
              Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-bronze py-3.5 text-sm font-semibold text-ink"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Cotizar por WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
