import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { WA_VISIT } from '../content.js'
import { EASE, WhatsAppIcon } from './ui.jsx'

/** Botón fijo en celular, aparece después de la portada. */
export default function MobileCTA() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 900
    setShow(y > window.innerHeight * 0.8 && !nearEnd)
  })
  return (
    <AnimatePresence>
      {show && (
        <m.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-x-0 bottom-0 z-40 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <a
            href={WA_VISIT}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-accent font-medium text-white shadow-[0_16px_40px_-10px_rgba(210,31,47,0.6)]"
          >
            <WhatsAppIcon className="size-5" />
            Agendar visita gratis
          </a>
        </m.div>
      )}
    </AnimatePresence>
  )
}
