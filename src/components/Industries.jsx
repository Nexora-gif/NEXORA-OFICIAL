import { motion } from 'framer-motion'
import { ArrowUpRight, Eyebrow, Photo, Reveal, WhatsAppIcon } from './ui.jsx'
import { EASE, SORELLA_URL, wa } from '../lib.js'

const INDUSTRIES = [
  { n: '01', name: 'Bares & Antros', tag: 'Eventos, mesas VIP y reservas por WhatsApp', img: '1566417713940-fe7c737a9ef2' },
  { n: '02', name: 'Pastelería & Repostería', tag: 'Catálogo, diseñador visual de pasteles y pedidos', img: '1578985545062-69928b1d9587', demo: true },
  { n: '03', name: 'Bienes Raíces', tag: 'Catálogo de propiedades y calculadora de enganche', img: '1613490493576-7fde63acd811' },
  { n: '04', name: 'Moda & Boutiques', tag: 'Lookbook digital y carrito directo a WhatsApp', img: '1490481651871-ab68de25d43d' },
  { n: '05', name: 'Cafeterías de Especialidad', tag: 'Menú interactivo caliente/frío y pedidos para llevar', img: '1495474472287-4d71bcdd2085' },
  { n: '06', name: 'Florerías & Regalos', tag: 'Armador de ramos, dedicatorias y entregas', img: '1487530811176-3780de880c2d' },
  { n: '07', name: 'Gastronomía & Restaurantes', tag: 'Menús QR para mesas y pedidos a domicilio', img: '1517248135467-4c7edcad34c4' },
  { n: '08', name: 'Spas & Clínicas', tag: 'Agendador inteligente de citas sin empalmes', img: '1544161515-4ab6ce6db874' },
  { n: '09', name: 'Joyería & Marcas Premium', tag: 'Vitrina digital de lujo y atención personalizada', img: '1515562141207-7a88fb7ce338' },
]

function Card({ item, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 3) * 0.08 }}
      className="group relative isolate aspect-[4/3] overflow-hidden rounded-2xl bg-coal ring-1 ring-cream/[0.06] sm:aspect-[4/5] lg:aspect-[4/4.4]"
    >
      <motion.div
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: EASE }}
        className="absolute inset-0 -z-10"
      >
        <Photo
          id={item.img}
          alt={item.name}
          widths={[400, 640, 900]}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="photo-grade h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-110 group-active:scale-110"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10 transition-opacity duration-700 group-hover:opacity-90" />
      <div className="absolute inset-0 -z-10 bg-[#2a160d]/25 mix-blend-multiply" />

      {/* Whole card → WhatsApp quote for this industry */}
      <a
        href={wa(`Hola Nexora, tengo un negocio de ${item.name} y me interesa cotizar mi página.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute inset-0 z-10"
        aria-label={`Cotizar página para ${item.name} por WhatsApp`}
      />

      {item.demo && (
        <a
          href={SORELLA_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute left-4 top-4 z-20 inline-flex items-center gap-2 rounded-full bg-wine px-3.5 py-2 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-cream shadow-[0_8px_30px_rgba(142,27,36,0.45)] transition-colors hover:bg-bronze hover:text-ink"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cream opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cream" />
          </span>
          Ver demo en vivo · Sorella ↗
        </a>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
        <div className="max-w-[78%]">
          <h3 className="font-serif text-[1.65rem] font-medium leading-[1.05] text-cream sm:text-[1.8rem]">{item.name}</h3>
          <p className="mt-2 text-[0.8rem] leading-snug text-cream/65">{item.tag}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-bronze transition-all duration-500 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
            <WhatsAppIcon className="h-3.5 w-3.5" /> Cotizar
          </span>
        </div>
        <span className="font-serif text-4xl italic leading-none text-bronze/80 sm:text-5xl">{item.n}</span>
      </div>

      <span className="pointer-events-none absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/70 opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100">
        <ArrowUpRight className="h-3.5 w-3.5" />
      </span>
    </motion.article>
  )
}

export default function Industries() {
  return (
    <section id="industrias" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow index="01">Soluciones a medida por giro</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 max-w-2xl font-serif text-[2.6rem] font-medium leading-[1.02] sm:text-6xl">
                Una experiencia distinta <span className="italic text-bronze">para cada giro.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-xs text-sm leading-relaxed text-cream/55">
              Toca tu industria y cotiza en un mensaje.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {INDUSTRIES.map((item, i) => (
            <Card key={item.n} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
