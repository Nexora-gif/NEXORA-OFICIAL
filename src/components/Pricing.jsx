import { motion } from 'framer-motion'
import { Check, Eyebrow, Reveal, WhatsAppIcon } from './ui.jsx'
import { EASE, wa } from '../lib.js'

const PLANS = [
  {
    n: '01',
    name: 'Esencial',
    price: '3,490',
    pitch: 'Ideal para arrancar con presencia digital profesional.',
    features: [
      'Diseño editorial adaptado a tu marca',
      'Catálogo o menú de hasta 25 productos con fotos y precios',
      'Carrito de pedidos directo a WhatsApp',
      'Enlace web activo 24/7',
      '15 días de ajustes incluidos',
    ],
  },
  {
    n: '02',
    name: 'Pro',
    price: '4,490',
    featured: true,
    pitch: 'La experiencia completa, como Sorella.',
    features: [
      'Todo lo del Esencial, hasta 45 productos',
      'Dominio propio 1 año (.com o .com.mx a tu nombre)',
      '1 herramienta interactiva a medida: diseñador visual, agendador de citas o cotizador',
      'Vista previa profesional en WhatsApp e Instagram',
      '30 días de soporte y cambios de precios gratis',
    ],
  },
  {
    n: '03',
    name: 'Integral',
    price: '7,990',
    pitch: 'Control total hacia afuera y hacia adentro.',
    features: [
      'Todo lo del paquete Pro',
      'Sistema interno en la nube: ventas del día, inventario y cortes diarios desde celular o PC',
      'Capacitación directa',
      '60 días de acompañamiento prioritario',
    ],
  },
]

function Plan({ plan, index }) {
  const f = plan.featured
  const href = wa(
    `Hola Nexora, me interesa el paquete NEXORA ${plan.name.toUpperCase()} ($${plan.price} MXN, pago único). ¿Me dan más información?`,
  )

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 1, ease: EASE, delay: index * 0.1 }}
      className={`relative rounded-[26px] p-px ${
        f
          ? 'order-first bg-gradient-to-b from-bronze via-bronze/40 to-wine shadow-[0_40px_120px_-40px_rgba(200,169,126,0.45)] lg:order-none lg:-my-6'
          : 'bg-cream/[0.08]'
      }`}
    >
      {f && (
        <span className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-wine px-4 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.24em] text-cream ring-4 ring-ink">
          Más elegido
        </span>
      )}

      <div
        className={`flex h-full flex-col rounded-[25px] p-7 sm:p-9 ${
          f ? 'bg-[linear-gradient(180deg,#1f1915_0%,#161311_55%,#1a1012_100%)] lg:py-14' : 'bg-coal'
        }`}
      >
        <div className="flex items-baseline justify-between">
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.28em] text-bronze">Paquete {plan.n}</p>
          <span className="font-serif text-sm italic text-cream/35">Pago único</span>
        </div>

        <h3 className="mt-5 font-serif text-[2rem] leading-none">
          <span className="text-cream/50">NEXORA</span> <span className={f ? 'italic text-bronze' : 'italic'}>{plan.name}</span>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-cream/60">{plan.pitch}</p>

        <div className="mt-8 flex items-end gap-2 border-b border-cream/[0.08] pb-8">
          <span className="font-serif text-2xl text-bronze/80">$</span>
          <span className="font-serif text-6xl font-medium leading-[0.85] tracking-tight sm:text-7xl">{plan.price}</span>
          <span className="mb-1 text-xs font-semibold tracking-[0.16em] text-cream/45">MXN</span>
        </div>

        <ul className="mt-8 flex flex-1 flex-col gap-4">
          {plan.features.map((feat) => (
            <li key={feat} className="flex gap-3 text-[0.88rem] leading-snug text-cream/80">
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                  f ? 'bg-bronze text-ink' : 'border border-bronze/40 text-bronze'
                }`}
              >
                <Check className="h-3 w-3" />
              </span>
              {feat}
            </li>
          ))}
        </ul>

        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group mt-10 inline-flex items-center justify-center gap-2.5 rounded-full py-4 text-sm font-semibold transition-all duration-500 ${
            f
              ? 'bg-bronze text-ink hover:bg-cream'
              : 'border border-cream/15 text-cream hover:border-bronze hover:bg-bronze hover:text-ink'
          }`}
        >
          <WhatsAppIcon className="h-[18px] w-[18px]" />
          Quiero el {plan.name}
        </a>
      </div>
    </motion.article>
  )
}

export default function Pricing() {
  return (
    <section id="paquetes" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col gap-6 sm:mb-24 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow index="03">Paquetes oficiales</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mt-6 font-serif text-[2.6rem] font-medium leading-[1.02] sm:text-6xl lg:text-7xl">
                Inversión clara. <span className="italic text-bronze">Pago único.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.2}>
            <div className="flex flex-wrap gap-2">
              {['Sin rentas mensuales', 'Precio cerrado', 'Trato directo con los socios'].map((t) => (
                <span key={t} className="rounded-full border border-cream/10 px-4 py-2 text-[0.72rem] text-cream/60">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="grid items-stretch gap-8 lg:grid-cols-3 lg:gap-5">
          {PLANS.map((plan, i) => (
            <Plan key={plan.n} plan={plan} index={i} />
          ))}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-14 max-w-2xl text-center text-[0.82rem] leading-relaxed text-cream/50">
            <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-wine" />
            ¿Necesitas actualizaciones semanales de precios y promociones? Agrega nuestro{' '}
            <span className="text-bronze">Plan Activo</span> opcional por{' '}
            <span className="text-cream/80">$490 MXN/mes</span>.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
