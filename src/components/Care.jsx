import { m } from 'framer-motion'
import { Check, PenLine, X } from 'lucide-react'
import { useState } from 'react'
import { CARE, CARE_COMPARE, SINGLE_CHANGE, mxn, wa } from '../content.js'
import { EASE, Eyebrow, Headline, Reveal, WhatsAppIcon } from './ui.jsx'

export default function Care() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="mantenimiento" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div aria-hidden className="absolute -bottom-40 -left-40 size-[36rem] rounded-full bg-accent/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow n="06">Mantenimiento mensual</Eyebrow>
        </Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <Headline
            className="text-[clamp(3.2rem,9vw,7rem)]"
            lines={[
              ['Tú atiende', false],
              ['tu negocio.', false],
              ['Nosotros, tu página.', true],
            ]}
          />
          <Reveal delay={0.15}>
            <p className="text-lg leading-relaxed text-paper/70">
              Promociones, productos nuevos, precios que cambian, la página vestida de Navidad. Nos mandas un WhatsApp y lo
              hacemos por ti.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14 flex items-center gap-4">
          <div role="radiogroup" aria-label="Forma de pago" className="relative flex rounded-full border border-paper/15 p-1">
            {[
              [false, 'Mensual'],
              [true, 'Anual'],
            ].map(([value, label]) => (
              <button
                key={label}
                type="button"
                role="radio"
                aria-checked={yearly === value}
                onClick={() => setYearly(value)}
                className={`relative min-h-10 rounded-full px-5 text-sm transition-colors ${yearly === value ? 'text-ink' : 'text-paper/70'}`}
              >
                {yearly === value && (
                  <m.span layoutId="pago" className="absolute inset-0 rounded-full bg-paper" transition={{ duration: 0.4, ease: EASE }} />
                )}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
          <span className="rounded-full bg-accent/15 px-3 py-1.5 text-[0.78rem] font-medium text-accent-soft">2 meses gratis al año</span>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {CARE.map((plan, i) => {
            const f = plan.featured
            const shown = yearly ? plan.price * 10 : plan.price
            const perDay = Math.ceil(plan.price / 30)
            const href = wa(
              `Hola Nexora, me interesa el plan ${plan.name} (${yearly ? `${mxn(plan.price * 10)} al año` : `${mxn(plan.price)} al mes`}).`,
            )
            return (
              <m.article
                key={plan.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.9, ease: EASE, delay: i * 0.1 }}
                className={`relative flex flex-col rounded-3xl p-7 sm:p-10 ${
                  f ? 'bg-paper text-ink' : 'border border-paper/12 bg-ink-2'
                }`}
              >
                {f && (
                  <span className="absolute -top-3.5 left-7 rounded-full bg-accent px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-white uppercase sm:left-10">
                    El más completo
                  </span>
                )}
                <h3 className="display text-[2.8rem]">{plan.name}</h3>
                <p className={`mt-2 text-[0.95rem] ${f ? 'text-ink/65' : 'text-paper/65'}`}>{plan.pitch}</p>

                <div className="mt-8 flex flex-wrap items-end gap-x-3 gap-y-1">
                  <m.span
                    key={shown}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="font-serif text-[clamp(4rem,8vw,5rem)] leading-[0.85] tabular-nums"
                  >
                    {mxn(shown)}
                  </m.span>
                  <span className={`mb-1 text-sm ${f ? 'text-ink/55' : 'text-paper/55'}`}>{yearly ? 'MXN al año' : 'MXN al mes'}</span>
                </div>
                <p className={`mt-3 text-[0.85rem] ${f ? 'text-ink/60' : 'text-paper/55'}`}>
                  {yearly
                    ? `Equivale a ${mxn(Math.round((plan.price * 10) / 12))} al mes`
                    : `Menos de ${mxn(perDay)} al día`}
                </p>

                <ul className={`mt-8 flex flex-1 flex-col gap-4 border-t pt-8 ${f ? 'border-ink/10' : 'border-paper/10'}`}>
                  {CARE_COMPARE.map((row) => {
                    const value = row.values[i]
                    if (!value)
                      return (
                        <li key={row.label} className="flex gap-3 text-[0.95rem] leading-snug text-paper/35">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-paper/20">
                            <X size={11} strokeWidth={2.5} />
                          </span>
                          <span className="line-through decoration-1">
                            {row.label}
                            <span className="sr-only"> (no incluido)</span>
                          </span>
                        </li>
                      )
                    return (
                      <li key={row.label} className={`flex gap-3 text-[0.95rem] leading-snug ${f ? 'text-ink/85' : 'text-paper/85'}`}>
                        <span
                          className={`mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ${
                            f ? 'bg-accent text-white' : 'bg-paper text-ink'
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span className="flex-1">
                          {row.label}
                          {typeof value === 'string' && (
                            <span
                              className={`ml-2 inline-block rounded-full px-2 py-0.5 text-[0.72rem] font-semibold whitespace-nowrap ${
                                f ? 'bg-ink/8 text-ink' : 'bg-paper/10 text-paper'
                              }`}
                            >
                              {value}
                            </span>
                          )}
                        </span>
                      </li>
                    )
                  })}
                </ul>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-10 inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full text-[0.95rem] font-medium transition-colors duration-300 ${
                    f ? 'bg-ink text-paper hover:bg-ink-3' : 'border border-paper/25 hover:border-paper hover:bg-paper/5'
                  }`}
                >
                  <WhatsAppIcon className="size-[18px]" />
                  Quiero {plan.name}
                </a>
              </m.article>
            )
          })}
        </div>

        <Reveal className="mt-6 flex items-start gap-4 rounded-3xl border border-paper/10 p-6 sm:items-center sm:p-7">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink-3 text-accent-soft">
            <PenLine size={20} strokeWidth={1.5} />
          </span>
          <p className="text-[0.98rem] leading-relaxed text-paper/70">
            <span className="text-paper">¿Sin plan?</span> Cada cambio suelto cuesta {mxn(SINGLE_CHANGE)}. Con 6 cambios al mes,{' '}
            <span className="text-paper">Cuidado Pro ya te sale más barato</span>, y además incluye promociones y temporadas.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
