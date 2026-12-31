import { AnimatePresence, m } from 'framer-motion'
import { Check, ChevronDown, Clock, Minus, X } from 'lucide-react'
import { useState } from 'react'
import { COMPARE, NOT_INCLUDED, PLANS, mxn, wa } from '../content.js'
import { EASE, Eyebrow, Headline, Reveal, WhatsAppIcon } from './ui.jsx'

const ROWS = COMPARE.filter((row) => row.label)

// Cuántas cosas trae Signature que Esencial no: el argumento para subir de paquete.
const EXTRA = ROWS.filter((row) => !row.values[0] && row.values[1]).length
const STEP_UP = PLANS[1].price - PLANS[0].price

function Plan({ plan, index }) {
  const f = plan.featured
  const rows = ROWS.filter((row) => row.card)
  const yes = rows.filter((row) => row.values[index])
  const no = rows.filter((row) => !row.values[index])
  const href = wa(
    `Hola Nexora, me interesa el paquete ${plan.name} (desde ${mxn(plan.price)}). ¿Podemos agendar una visita para cotizar mi negocio?`,
  )
  const soft = f ? 'text-paper/60' : 'text-ink/60'
  const rule = f ? 'border-paper/10' : 'border-ink/10'

  return (
    <m.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE, delay: index * 0.1 }}
      className={`relative flex flex-col rounded-3xl p-7 sm:p-9 ${
        f
          ? 'order-first bg-ink text-paper shadow-[0_40px_100px_-30px_rgba(15,17,22,0.55)] ring-2 ring-accent lg:order-none lg:-my-8 lg:py-12'
          : 'border border-ink/12 bg-white/60'
      }`}
    >
      {f && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute -top-28 -right-20 size-72 rounded-full bg-accent/30 blur-[90px]" />
          </div>
          <span className="absolute -top-3.5 left-7 rounded-full bg-accent px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-white uppercase sm:left-9">
            ★ Más elegido
          </span>
        </>
      )}

      <div className="relative flex items-baseline justify-between gap-4">
        <h3 className="display text-[2.6rem]">{plan.name}</h3>
        <span className={`flex shrink-0 items-center gap-1.5 text-[0.78rem] ${soft}`}>
          <Clock size={13} strokeWidth={1.75} />
          {plan.time}
        </span>
      </div>
      <p className={`relative mt-3 text-[0.95rem] leading-relaxed ${f ? 'text-paper/75' : 'text-ink/70'}`}>{plan.pitch}</p>
      <p className={`relative mt-3 text-[0.8rem] ${soft}`}>
        <span className="font-medium">Ideal para:</span> {plan.ideal}
      </p>

      <div className={`relative mt-7 border-b pb-7 ${rule}`}>
        <p className={`text-[0.75rem] tracking-[0.2em] uppercase ${soft}`}>Desde</p>
        <p className="mt-1 flex items-start gap-1">
          <span className={`mt-2 font-serif text-3xl ${f ? 'text-accent-soft' : 'text-ink/50'}`}>$</span>
          <span className="font-serif text-[clamp(4.5rem,9vw,5.6rem)] leading-[0.85] tabular-nums">
            {plan.price.toLocaleString('es-MX')}
          </span>
        </p>
        <p className={`mt-3 text-[0.8rem] ${soft}`}>MXN · pago único, sin rentas</p>
        {f && (
          <p className="mt-4 rounded-2xl bg-accent/15 px-4 py-3 text-[0.85rem] leading-snug text-paper/90">
            Solo <span className="font-semibold text-white">{mxn(STEP_UP)} más</span> que Esencial y trae{' '}
            <span className="font-semibold text-white">{EXTRA} cosas</span> que Esencial no incluye.
          </p>
        )}
      </div>

      <p className={`relative mt-7 text-[0.72rem] font-semibold tracking-[0.2em] uppercase ${f ? 'text-accent-soft' : 'text-ink'}`}>
        Incluye
      </p>
      <ul className="relative mt-4 flex flex-col gap-3.5">
        {yes.map((row) => {
          const value = row.values[index]
          return (
            <li key={row.label} className={`flex gap-3 text-[0.93rem] leading-snug ${f ? 'text-paper/90' : 'text-ink/85'}`}>
              <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${f ? 'bg-accent text-white' : 'bg-ink text-paper'}`}>
                <Check size={12} strokeWidth={3} />
              </span>
              <span className="flex-1">
                {row.label}
                {typeof value === 'string' && (
                  <span className={`ml-2 inline-block rounded-full px-2 py-0.5 text-[0.72rem] font-semibold whitespace-nowrap ${f ? 'bg-paper/10 text-paper' : 'bg-ink/8 text-ink'}`}>
                    {value}
                  </span>
                )}
              </span>
            </li>
          )
        })}
      </ul>

      {no.length > 0 && (
        <>
          <p className={`relative mt-7 text-[0.72rem] font-semibold tracking-[0.2em] uppercase ${soft}`}>No incluye</p>
          <ul className="relative mt-4 flex flex-col gap-3.5">
            {no.map((row) => (
              <li key={row.label} className={`flex gap-3 text-[0.93rem] leading-snug ${f ? 'text-paper/40' : 'text-ink/40'}`}>
                <span className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border ${f ? 'border-paper/20' : 'border-ink/20'}`}>
                  <X size={11} strokeWidth={2.5} />
                </span>
                <span className="line-through decoration-1">{row.label}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="flex-1" />
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative mt-10 inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full text-[0.95rem] font-medium transition-colors duration-300 ${
          f ? 'bg-accent text-white hover:bg-accent-deep' : 'bg-ink text-paper hover:bg-ink-3'
        }`}
      >
        <WhatsAppIcon className="size-[18px]" />
        Quiero {plan.name}
      </a>
    </m.article>
  )
}

function Cell({ value, featured }) {
  if (value === true)
    return (
      <span className={`mx-auto grid size-6 place-items-center rounded-full ${featured ? 'bg-accent text-white' : 'bg-ink text-paper'}`}>
        <Check size={13} strokeWidth={3} />
        <span className="sr-only">Incluido</span>
      </span>
    )
  if (!value)
    return (
      <span className={`mx-auto grid size-6 place-items-center ${featured ? 'text-paper/35' : 'text-ink/30'}`}>
        <Minus size={16} strokeWidth={2} />
        <span className="sr-only">No incluido</span>
      </span>
    )
  return <span className="block text-center text-[0.75rem] leading-tight font-semibold sm:text-[0.85rem]">{value}</span>
}

/** Tabla para comparar los tres paquetes renglón por renglón. */
function Comparison() {
  const [open, setOpen] = useState(false)
  return (
    <div className="mt-20">
      <div className="flex justify-center">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="comparacion"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex min-h-13 items-center gap-2.5 rounded-full border border-ink/25 px-7 text-[0.95rem] font-medium transition-colors hover:border-ink hover:bg-ink/5"
        >
          {open ? 'Ocultar comparación' : 'Comparar los 3 paquetes punto por punto'}
          <ChevronDown size={18} strokeWidth={1.75} className={`transition-transform duration-500 ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            id="comparacion"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="overflow-hidden"
          >
            <table className="mt-10 w-full table-fixed border-collapse text-left">
              <caption className="sr-only">Comparación de paquetes</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-[34%] pb-4 sm:w-[46%]">
                    <span className="sr-only">Qué incluye</span>
                  </th>
                  {PLANS.map((plan) => (
                    <th
                      key={plan.id}
                      scope="col"
                      className={`rounded-t-2xl px-1 pt-4 pb-4 text-center align-bottom ${plan.featured ? 'bg-ink text-paper' : ''}`}
                    >
                      <span className="display block text-[1rem] leading-none sm:text-[2rem]">{plan.name}</span>
                      <span className={`mt-1 block text-[0.7rem] sm:text-[0.8rem] ${plan.featured ? 'text-paper/60' : 'text-ink/55'}`}>
                        desde {mxn(plan.price)}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row, i) =>
                  row.group ? (
                    <tr key={row.group}>
                      <th scope="colgroup" className="pt-8 pb-3 text-[0.72rem] font-semibold tracking-[0.2em] text-accent uppercase">
                        {row.group}
                      </th>
                      {/* Celdas vacías para que la columna destacada no se corte */}
                      {PLANS.map((plan) => (
                        <td key={plan.id} aria-hidden className={plan.featured ? 'bg-ink' : ''} />
                      ))}
                    </tr>
                  ) : (
                    <tr key={row.label} className="border-t border-ink/10">
                      <th scope="row" className="py-4 pr-3 text-[0.85rem] leading-snug font-normal text-ink/80 sm:text-[0.95rem]">
                        {row.label}
                      </th>
                      {row.values.map((value, j) => {
                        const featured = PLANS[j].featured
                        const last = i === COMPARE.length - 1
                        return (
                          <td
                            key={j}
                            className={`px-1 py-4 ${featured ? `bg-ink text-paper ${last ? 'rounded-b-2xl' : ''}` : ''}`}
                          >
                            <Cell value={value} featured={featured} />
                          </td>
                        )
                      })}
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </m.div>
        )}
      </AnimatePresence>
    </div>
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
              Sin rentas mensuales y sin comisiones por pedido. La página es tuya. Así de claro: lo que incluye y lo que no.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:mt-24 lg:grid-cols-3 lg:items-stretch lg:gap-5">
          {PLANS.map((plan, i) => (
            <Plan key={plan.id} plan={plan} index={i} />
          ))}
        </div>

        <Comparison />

        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-3xl border border-ink/12 bg-white/60 p-7 sm:p-9">
            <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-ink/60 uppercase">Ningún paquete incluye</p>
            <ul className="mt-5 flex flex-col gap-4">
              {NOT_INCLUDED.map(([title, note]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-ink/25 text-ink/50">
                    <X size={11} strokeWidth={2.5} />
                  </span>
                  <span className="text-[0.95rem] leading-snug">
                    <span className="font-medium">{title}.</span> <span className="text-ink/60">{note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-between gap-6 rounded-3xl border border-dashed border-ink/25 p-7 sm:p-9">
            <p className="text-[1.02rem] leading-relaxed text-ink/75">
              <span className="block font-serif text-3xl text-ink italic">¿Por qué “desde”?</span>
              <span className="mt-3 block">
                Cada negocio es distinto: no es lo mismo un menú de 20 productos que uno de 150 con varias sucursales. Vamos a tu
                negocio, vemos lo que necesitas y te damos el <span className="font-medium text-ink">precio exacto por escrito</span>,
                sin compromiso.
              </span>
            </p>
            <a href="#cotiza" className="self-start border-b border-ink/40 pb-1 text-[0.95rem] font-medium hover:border-ink">
              Calcula tu paquete en 20 segundos →
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
