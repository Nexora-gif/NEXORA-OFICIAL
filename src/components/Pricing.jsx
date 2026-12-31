import { m } from 'framer-motion'
import { Check, Clock } from 'lucide-react'
import { PLANS, mxn, wa } from '../content.js'
import { EASE, Eyebrow, Headline, Reveal, WhatsAppIcon } from './ui.jsx'

function Plan({ plan, index }) {
  const f = plan.featured
  const href = wa(
    `Hola Nexora, me interesa el paquete ${plan.name} (desde ${mxn(plan.price)}). ¿Podemos agendar una visita para cotizar mi negocio?`,
  )
  return (
    <m.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE, delay: index * 0.1 }}
      className={`relative flex flex-col rounded-3xl p-7 sm:p-9 ${
        f
          ? 'order-first bg-ink text-paper shadow-[0_40px_100px_-30px_rgba(15,17,22,0.55)] lg:order-none lg:-my-6 lg:py-14'
          : 'border border-ink/12 bg-white/55'
      }`}
    >
      {f && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute -top-28 -right-20 size-72 rounded-full bg-blue/30 blur-[90px]" />
          </div>
          <span className="absolute -top-3.5 left-7 rounded-full bg-blue px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-white uppercase sm:left-9">
            Más elegido
          </span>
        </>
      )}

      <div className="relative flex items-baseline justify-between gap-4">
        <h3 className="display text-[2.6rem]">{plan.name}</h3>
        <span className={`flex items-center gap-1.5 text-[0.78rem] ${f ? 'text-paper/55' : 'text-ink/55'}`}>
          <Clock size={13} strokeWidth={1.75} />
          {plan.time}
        </span>
      </div>
      <p className={`relative mt-3 text-[0.95rem] leading-relaxed ${f ? 'text-paper/70' : 'text-ink/65'}`}>{plan.pitch}</p>

      <div className={`relative mt-8 border-b pb-8 ${f ? 'border-paper/10' : 'border-ink/10'}`}>
        <p className={`text-[0.75rem] tracking-[0.2em] uppercase ${f ? 'text-paper/55' : 'text-ink/55'}`}>Desde</p>
        <p className="mt-1 flex items-start gap-1">
          <span className={`mt-2 font-serif text-3xl ${f ? 'text-blue' : 'text-ink/50'}`}>$</span>
          <span className="font-serif text-[clamp(4.5rem,9vw,5.6rem)] leading-[0.85] tabular-nums">
            {plan.price.toLocaleString('es-MX')}
          </span>
        </p>
        <p className={`mt-3 text-[0.8rem] ${f ? 'text-paper/55' : 'text-ink/55'}`}>MXN · pago único, sin rentas</p>
      </div>

      <ul className="relative mt-8 flex flex-1 flex-col gap-4">
        {plan.features.map((feat) => (
          <li key={feat} className={`flex gap-3 text-[0.95rem] leading-snug ${f ? 'text-paper/85' : 'text-ink/80'}`}>
            <span
              className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                f ? 'bg-blue text-white' : 'border border-ink/25 text-ink'
              }`}
            >
              <Check size={12} strokeWidth={2.5} />
            </span>
            {feat}
          </li>
        ))}
      </ul>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative mt-10 inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full text-[0.95rem] font-medium transition-colors duration-300 ${
          f ? 'bg-blue text-white hover:bg-blue-deep' : 'bg-ink text-paper hover:bg-ink-3'
        }`}
      >
        <WhatsAppIcon className="size-[18px]" />
        Quiero {plan.name}
      </a>
    </m.article>
  )
}

export default function Pricing() {
  return (
    <section id="precios" className="bg-paper px-5 py-24 text-ink sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow n="05" tone="light">Precios</Eyebrow>
            </Reveal>
            <Headline
              className="mt-8 text-[clamp(3.2rem,9vw,7rem)]"
              lines={[
                ['Se paga una vez.', false],
                ['Vende todos los días.', true],
              ]}
            />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-lg leading-relaxed text-ink/70">
              Sin rentas mensuales y sin comisiones por pedido. La página es tuya.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-3 lg:items-center lg:gap-5">
          {PLANS.map((plan, i) => (
            <Plan key={plan.id} plan={plan} index={i} />
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col items-start gap-5 rounded-3xl border border-dashed border-ink/25 p-7 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="max-w-2xl text-[1.02rem] leading-relaxed text-ink/75">
            <span className="font-serif text-2xl text-ink italic">¿Por qué “desde”?</span> Cada negocio es distinto: no es lo mismo
            un menú de 20 productos que uno de 150 con varias sucursales. Vamos a tu negocio, vemos lo que necesitas y te damos el{' '}
            <span className="text-ink">precio exacto por escrito</span>, sin compromiso.
          </p>
          <a href="#cotiza" className="shrink-0 border-b border-ink/40 pb-1 text-[0.95rem] font-medium hover:border-ink">
            Calcula tu paquete →
          </a>
        </Reveal>
      </div>
    </section>
  )
}
