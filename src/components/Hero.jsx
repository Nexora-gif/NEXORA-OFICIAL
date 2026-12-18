import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Photo, WhatsAppIcon } from './ui.jsx'
import { EASE, WA_DEFAULT } from '../lib.js'

const HERO_IMG = '1600585154340-be6161a56a0c'

// [word, italic?]
const TITLE = [
  ['Creamos', false],
  ['experiencias', true],
  ['digitales', true],
  ['que', false],
  ['transforman', false],
  ['negocios', false],
  ['en', false],
  ['marcas', true],
  ['únicas.', true],
]

const fade = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
})

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section ref={ref} id="top" className="relative isolate flex min-h-[100svh] overflow-hidden">
      {/* Background */}
      <motion.div style={{ y: imgY }} className="absolute inset-0 -z-10">
        <motion.div
          initial={{ scale: 1.14 }}
          animate={{ scale: 1.02 }}
          transition={{ duration: 2.6, ease: EASE }}
          className="h-full w-full"
        >
          <Photo
            id={HERO_IMG}
            alt="Arquitectura residencial contemporánea iluminada al anochecer"
            widths={[640, 1080, 1600, 2200]}
            sizes="100vw"
            priority
            className="photo-grade h-full w-full object-cover object-[60%_center]"
          />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/55 to-ink" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_100%,rgba(142,27,36,0.22),transparent_55%)]" />

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="mx-auto flex w-full max-w-7xl flex-col justify-end px-5 pb-14 pt-28 sm:px-8 sm:pb-20 lg:pb-24"
      >
        <motion.p
          {...fade(0.35)}
          className="mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-bronze/30 bg-ink/40 px-3.5 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-bronze backdrop-blur-md sm:text-[0.66rem]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-wine shadow-[0_0_0_3px_rgba(142,27,36,0.25)]" />
          Estudio de experiencias digitales · Tuxtla Gutiérrez
        </motion.p>

        <h1 className="text-balance max-w-5xl font-serif text-[2.65rem] font-medium leading-[1.02] tracking-[-0.01em] text-cream sm:text-6xl lg:text-[5.4rem]">
          {TITLE.map(([word, italic], i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <motion.span
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.5 + i * 0.07 }}
                className={`inline-block ${italic ? 'italic text-bronze' : ''}`}
              >
                {word}
              </motion.span>
              {i < TITLE.length - 1 && '\u00A0'}
            </span>
          ))}
        </h1>

        <motion.p
          {...fade(1.25)}
          className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-cream/75 sm:text-lg"
        >
          Páginas web de nivel boutique, catálogos interactivos y sistemas de pedidos directos a WhatsApp.{' '}
          <span className="text-cream">Pago único, sin rentas mensuales.</span>
        </motion.p>

        <motion.div {...fade(1.45)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#proyecto"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-bronze px-7 py-4 text-sm font-semibold text-ink transition-all duration-500 hover:bg-cream"
          >
            Ver proyecto en vivo
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </a>
          <a
            href={WA_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-cream/20 bg-ink/30 px-7 py-4 text-sm font-medium text-cream backdrop-blur-md transition-all duration-500 hover:border-bronze hover:text-bronze"
          >
            <WhatsAppIcon className="h-[18px] w-[18px]" />
            Cotizar por WhatsApp
          </a>
        </motion.div>

        <motion.div
          {...fade(1.7)}
          className="mt-12 flex items-end justify-between border-t border-cream/10 pt-6 text-[0.6rem] uppercase tracking-[0.18em] text-cream/45 sm:mt-14 sm:text-[0.66rem] sm:tracking-[0.24em]"
        >
          <div className="flex items-center gap-x-3 sm:gap-x-6">
            <span>Pago único</span>
            <span className="text-bronze/60">·</span>
            <span>Sin rentas</span>
            <span className="text-bronze/60">·</span>
            <span>Pedidos a WhatsApp</span>
          </div>
          <a href="#industrias" className="hidden items-center gap-3 sm:flex" aria-label="Desplazar a industrias">
            Desplaza
            <span className="relative block h-10 w-px overflow-hidden bg-cream/15">
              <motion.span
                className="absolute inset-x-0 top-0 h-1/2 bg-bronze"
                animate={{ y: ['-100%', '200%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              />
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
