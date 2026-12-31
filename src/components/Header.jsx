import { AnimatePresence, m, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { WA_VISIT } from '../content.js'
import { EASE, Logo, WhatsAppIcon } from './ui.jsx'

const LINKS = [
  ['#trabajo', 'Trabajo'],
  ['#proceso', 'Proceso'],
  ['#precios', 'Precios'],
  ['#mantenimiento', 'Mantenimiento'],
  ['#preguntas', 'Preguntas'],
]

export default function Header() {
  const { scrollY } = useScroll()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > 40))

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
        solid || open ? 'border-b border-paper/10 bg-ink' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" onClick={() => setOpen(false)} className="text-paper">
          <Logo />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 lg:flex">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} className="text-sm text-paper/75 transition-colors hover:text-paper">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WA_VISIT}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-10 items-center gap-2 rounded-full bg-paper px-5 text-sm font-medium text-ink transition-colors hover:bg-white sm:inline-flex"
          >
            <WhatsAppIcon />
            Agendar visita
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            className="grid size-11 place-items-center rounded-full text-paper lg:hidden"
          >
            {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav
            id="menu-movil"
            aria-label="Menú"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100svh' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden bg-ink lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pt-6">
              {LINKS.map(([href, label], i) => (
                <m.li
                  key={href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.1 + i * 0.05 }}
                >
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="display flex items-baseline justify-between border-b border-paper/10 py-4 text-5xl"
                  >
                    {label}
                    <span className="font-sans text-xs tracking-[0.2em] text-paper/40">0{i + 1}</span>
                  </a>
                </m.li>
              ))}
            </ul>
            <div className="px-5 pt-8">
              <a
                href={WA_VISIT}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-accent font-medium text-white"
              >
                <WhatsAppIcon className="size-5" />
                Agendar visita gratis
              </a>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
