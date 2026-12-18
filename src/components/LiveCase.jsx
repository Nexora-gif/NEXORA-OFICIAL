import { motion } from 'framer-motion'
import { ArrowUpRight, Eyebrow, Photo, Reveal } from './ui.jsx'
import { EASE, SORELLA_URL } from '../lib.js'

const STATS = [
  { k: '38', v: 'Productos con precios oficiales' },
  { k: 'En vivo', v: 'Diseñador visual de pasteles' },
  { k: 'Agenda', v: 'Citas para degustación' },
  { k: 'WhatsApp', v: 'Pedidos directos' },
]

export default function LiveCase() {
  return (
    <section id="proyecto" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/3 -z-0 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-wine/15 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-12 text-center sm:mb-16">
          <Reveal className="flex justify-center">
            <Eyebrow index="02">Caso real</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-balance mx-auto mt-6 max-w-4xl font-serif text-[2.6rem] font-medium leading-[1.02] sm:text-6xl lg:text-7xl">
              No vendemos promesas. <span className="italic text-bronze">Pruébalo en vivo.</span>
            </h2>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1.1, ease: EASE }}
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-bronze/40 via-cream/5 to-wine/40 p-px"
        >
          <div className="grid overflow-hidden rounded-[27px] bg-coal lg:grid-cols-[1.1fr_1fr]">
            {/* Visual */}
            <a
              href={SORELLA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block aspect-[4/3.4] overflow-hidden sm:aspect-[16/11] lg:aspect-auto lg:min-h-[600px]"
              aria-label="Abrir Sorella en vivo"
            >
              <Photo
                id="1563729784474-d77dbb933a9e"
                alt="Repostería artesanal de Sorella"
                widths={[640, 1000, 1400]}
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="photo-grade absolute inset-0 h-full w-full object-cover transition-transform duration-[1600ms] ease-[var(--ease-lux)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-coal via-coal/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-coal/10 lg:to-coal" />
              <div className="absolute inset-0 bg-[#2a160d]/30 mix-blend-multiply" />

              {/* Browser chip */}
              <div className="absolute left-4 top-4 flex items-center gap-2.5 rounded-full border border-cream/15 bg-ink/60 py-2 pl-3 pr-4 backdrop-blur-md sm:left-6 sm:top-6">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[0.7rem] font-medium tracking-wide text-cream/85">pasteleria-sorella.vercel.app</span>
              </div>

              <span className="absolute bottom-5 right-5 font-serif text-[7rem] italic leading-none text-cream/10 sm:text-[9rem] lg:hidden">
                S
              </span>
            </a>

            {/* Content */}
            <div className="relative flex flex-col justify-center gap-8 p-6 sm:p-10 lg:p-14">
              <div>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-bronze">Proyecto en producción</p>
                <h3 className="mt-4 font-serif text-5xl font-medium leading-[0.95] sm:text-6xl">
                  SORELLA
                </h3>
                <p className="mt-2 font-serif text-xl italic text-cream/70 sm:text-2xl">Pastelería & Cafetería Boutique</p>
              </div>

              <p className="text-[0.95rem] leading-relaxed text-cream/70">
                Catálogo completo con sus 38 productos y precios oficiales, diseñador visual interactivo de pasteles en tiempo real,
                agenda de citas para degustación y pedidos directos a WhatsApp.
              </p>

              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-cream/[0.07]">
                {STATS.map((s, i) => (
                  <motion.div
                    key={s.v}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.1 }}
                    className="bg-coal p-4 sm:p-5"
                  >
                    <dt className="font-serif text-2xl italic text-bronze sm:text-3xl">{s.k}</dt>
                    <dd className="mt-1 text-[0.72rem] leading-snug text-cream/55">{s.v}</dd>
                  </motion.div>
                ))}
              </dl>

              <motion.a
                href={SORELLA_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group relative inline-flex items-center justify-between gap-4 overflow-hidden rounded-full bg-cream py-2 pl-7 pr-2 text-ink shadow-[0_20px_60px_-15px_rgba(200,169,126,0.5)]"
              >
                <span className="text-base font-semibold">Abrir Sorella en vivo</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-wine text-cream transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
