import { motion } from 'framer-motion'
import { ArrowUpRight, Eyebrow, InstagramIcon, Logo, PinIcon, Reveal, WhatsAppIcon } from './ui.jsx'
import { EASE, IG_HANDLE, IG_URL, PHONE_LABEL, WA_DEFAULT } from '../lib.js'

const FOUNDERS = [
  { initials: 'RB', name: 'Ricardo Bustillo', role: 'Estrategia y Marca', n: '01' },
  { initials: 'ML', name: 'Mauricio Lavié', role: 'Desarrollo y Producto', n: '02' },
]

function Founder({ f, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1, ease: EASE, delay: index * 0.12 }}
      className="group relative overflow-hidden rounded-[26px] border border-cream/[0.07] bg-coal p-7 sm:p-10"
    >
      <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-bronze/10 blur-3xl transition-opacity duration-700 group-hover:opacity-100 sm:opacity-60" />
      <div className="relative flex items-start justify-between">
        <span className="font-serif text-[5.5rem] font-medium italic leading-[0.8] text-bronze sm:text-[7rem]">{f.initials}</span>
        <span className="mt-2 text-[0.66rem] font-semibold uppercase tracking-[0.26em] text-cream/35">Socio {f.n}</span>
      </div>
      <div className="relative mt-12 flex items-end justify-between gap-4 border-t border-cream/[0.08] pt-6">
        <div>
          <h3 className="font-serif text-3xl font-medium leading-tight sm:text-[2.2rem]">{f.name}</h3>
          <p className="mt-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-cream/55">{f.role}</p>
        </div>
        <span className="mb-1.5 h-3 w-3 shrink-0 bg-wine ring-1 ring-bronze/60" />
      </div>
    </motion.article>
  )
}

export default function Closing() {
  return (
    <>
      <section id="socios" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 sm:mb-16">
            <Reveal>
              <Eyebrow index="04">Socios fundadores</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 max-w-3xl font-serif text-[2.6rem] font-medium leading-[1.02] sm:text-6xl">
                Hablas directo con <span className="italic text-bronze">quien lo construye.</span>
              </h2>
            </Reveal>
          </div>
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {FOUNDERS.map((f, i) => (
              <Founder key={f.name} f={f} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="relative isolate overflow-hidden border-t border-cream/[0.06] px-5 pb-10 pt-28 sm:px-8 sm:pb-14 sm:pt-40">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(ellipse_at_50%_100%,rgba(142,27,36,0.28),transparent_65%)]" />
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-px w-2/3 -translate-x-1/2 hairline" />

        <div className="mx-auto max-w-7xl text-center">
          <Reveal className="flex justify-center">
            <Eyebrow index="05">Contacto</Eyebrow>
          </Reveal>

          <h2 className="mx-auto mt-8 max-w-5xl font-serif text-[3.1rem] font-medium leading-[0.98] sm:text-7xl lg:text-[7.5rem]">
            <Reveal as="span" className="block">
              Más que diseño.
            </Reveal>
            <Reveal as="span" delay={0.12} className="block italic text-bronze">
              Creamos experiencias.
            </Reveal>
          </h2>

          <Reveal delay={0.25}>
            <div className="mx-auto mt-14 flex max-w-xl flex-col gap-3 sm:flex-row">
              <a
                href={WA_DEFAULT}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-1 items-center justify-center gap-3 rounded-full bg-bronze px-7 py-[1.1rem] text-sm font-semibold text-ink transition-colors duration-500 hover:bg-cream"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {PHONE_LABEL}
              </a>
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-1 items-center justify-center gap-3 rounded-full border border-cream/15 px-7 py-[1.1rem] text-sm font-medium text-cream transition-colors duration-500 hover:border-bronze hover:text-bronze"
              >
                <InstagramIcon className="h-5 w-5" />
                {IG_HANDLE}
                <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.35}>
            <p className="mt-8 inline-flex items-center gap-2 text-[0.72rem] uppercase tracking-[0.24em] text-cream/45">
              <PinIcon className="h-3.5 w-3.5 text-bronze" />
              Tuxtla Gutiérrez, Chiapas · México
            </p>
          </Reveal>
        </div>

        <footer className="mx-auto mt-20 flex max-w-7xl sm:mt-28 flex-col items-center justify-between gap-5 border-t border-cream/[0.06] pt-8 sm:flex-row">
          <Logo className="scale-90" />
          <p className="text-[0.7rem] tracking-wide text-cream/35">
            © {new Date().getFullYear()} NEXORA · Estudio de experiencias digitales
          </p>
        </footer>
      </section>
    </>
  )
}
