import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Logo, ArrowRight, WhatsAppIcon, InstagramIcon } from './ui.jsx'
import { EASE, IG_HANDLE, IG_URL, WA_DEFAULT } from '../lib.js'

const NAV = [
  { label: 'Industrias', href: '#industrias' },
  { label: 'Proyecto en Vivo', href: '#proyecto' },
  { label: 'Paquetes', href: '#paquetes' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open
            ? 'border-b border-cream/[0.06] bg-ink/75 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:h-[76px]">
          <a href="#top" aria-label="NEXORA, inicio" onClick={() => setOpen(false)}>
            <Logo />
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Principal">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative text-[0.8rem] font-medium tracking-wide text-cream/70 transition-colors hover:text-cream"
              >
                {item.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-bronze transition-all duration-500 ease-[var(--ease-lux)] group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={WA_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-2 rounded-full border border-bronze/50 bg-bronze/10 px-5 py-2.5 text-[0.8rem] font-semibold text-cream transition-all duration-500 hover:border-bronze hover:bg-bronze hover:text-ink sm:inline-flex"
            >
              Trabajemos juntos
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-cream/10 lg:hidden"
            >
              <span className={`absolute h-px w-5 bg-cream transition-all duration-500 ${open ? 'rotate-45' : '-translate-y-[4px]'}`} />
              <span className={`absolute h-px w-5 bg-cream transition-all duration-500 ${open ? '-rotate-45' : 'translate-y-[4px]'}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col bg-ink/98 px-6 pb-10 pt-24 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Móvil">
              {NAV.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 + i * 0.06 }}
                  className="flex items-baseline gap-4 border-b border-cream/[0.07] py-5"
                >
                  <span className="font-serif text-sm italic text-bronze">0{i + 1}</span>
                  <span className="font-serif text-4xl text-cream">{item.label}</span>
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
              className="mt-auto flex flex-col gap-3"
            >
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-full bg-bronze py-4 text-sm font-semibold text-ink"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Trabajemos juntos
              </a>
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 rounded-full border border-cream/15 py-4 text-sm font-medium text-cream/80"
              >
                <InstagramIcon />
                {IG_HANDLE}
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
