import { AnimatePresence, m } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { useState } from 'react'
import { GIROS, IG_HANDLE, IG_URL, NEEDS, PLANS, WA_VISIT, mxn, wa } from '../content.js'
import { EASE, Eyebrow, Headline, Reveal, WhatsAppIcon } from './ui.jsx'

const TYPES = [...GIROS.slice(0, 7), 'Otro']
// Cómo se lee cada giro dentro del mensaje: "tengo una cafetería".
const PHRASE = {
  Cafeterías: 'una cafetería',
  Restaurantes: 'un restaurante',
  Pastelerías: 'una pastelería',
  Gimnasios: 'un gimnasio',
  'Estéticas y barberías': 'una estética o barbería',
  Consultorios: 'un consultorio',
  Boutiques: 'una boutique',
}

function suggest(needs) {
  if (needs.includes('sucursales')) return PLANS[2]
  if (needs.some((n) => ['reservas', 'cotizador', 'catalogo', 'dominio'].includes(n))) return PLANS[1]
  return PLANS[0]
}

const chip = (on) =>
  `min-h-11 rounded-full px-4 text-[0.9rem] transition-colors duration-300 ${
    on ? 'bg-paper text-ink' : 'border border-paper/20 text-paper/80 hover:border-paper/60'
  }`

/** Cotizador rápido: arma el mensaje de WhatsApp con lo que el cliente necesita. */
function Estimator() {
  const [type, setType] = useState('')
  const [needs, setNeeds] = useState(['pedidos'])
  const plan = suggest(needs)
  const toggle = (id) => setNeeds((v) => (v.includes(id) ? v.filter((n) => n !== id) : [...v, id]))
  const labels = NEEDS.filter(([id]) => needs.includes(id)).map(([, l]) => l.toLowerCase())
  const message = `Hola Nexora, tengo ${PHRASE[type] ?? 'un negocio'}${
    labels.length ? ` y me interesa: ${labels.join(', ')}` : ''
  }. Me sugirieron el paquete ${plan.name} (desde ${mxn(plan.price)}). ¿Agendamos una visita?`

  return (
    <div id="cotiza" className="rounded-3xl border border-paper/12 bg-ink-2/80 p-6 backdrop-blur-sm sm:p-9">
      <p className="text-[0.75rem] font-medium tracking-[0.22em] text-accent-soft uppercase">Cotizador rápido · 20 segundos</p>

      <fieldset className="mt-6">
        <legend className="font-serif text-[1.7rem] leading-none">1. ¿Qué negocio tienes?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button key={t} type="button" aria-pressed={type === t} onClick={() => setType(t)} className={chip(type === t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-8">
        <legend className="font-serif text-[1.7rem] leading-none">2. ¿Qué necesitas?</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {NEEDS.map(([id, label]) => {
            const on = needs.includes(id)
            return (
              <button key={id} type="button" aria-pressed={on} onClick={() => toggle(id)} className={`${chip(on)} inline-flex items-center gap-2`}>
                {on && <Check size={14} strokeWidth={2.5} />}
                {label}
              </button>
            )
          })}
        </div>
      </fieldset>

      <div className="mt-9 flex flex-col gap-5 border-t border-paper/10 pt-7 sm:flex-row sm:items-end sm:justify-between">
        <div aria-live="polite">
          <p className="text-[0.8rem] tracking-[0.18em] text-paper/55 uppercase">Te conviene</p>
          <AnimatePresence mode="wait">
            <m.p
              key={plan.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-1 font-serif text-[2.6rem] leading-none"
            >
              {plan.name} <span className="text-paper/55 italic">desde {mxn(plan.price)}</span>
            </m.p>
          </AnimatePresence>
        </div>
        <a
          href={wa(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-13 shrink-0 items-center justify-center gap-2.5 rounded-full bg-accent px-6 text-[0.95rem] font-medium text-white transition-colors hover:bg-accent-deep"
        >
          <WhatsAppIcon className="size-[18px]" />
          Enviar y agendar visita
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </div>
  )
}

export default function Closing() {
  return (
    <section id="contacto" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div aria-hidden className="absolute top-0 left-1/2 h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-accent/15 blur-[160px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="text-center">
          <Reveal className="flex justify-center">
            <Eyebrow n="08">Empecemos</Eyebrow>
          </Reveal>
          <Headline
            className="mx-auto mt-8 max-w-6xl text-[clamp(2.9rem,8.5vw,7rem)]"
            lines={[
              ['El negocio debe verse', false],
              ['mejor por fuera', false],
              ['y funcionar mejor', true],
              ['por dentro.', true],
            ]}
          />
          <Reveal delay={0.3}>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-paper/70">
              Agenda una visita gratis. Vamos a tu negocio, te mostramos cómo se vería tu página y te damos el precio exacto.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <Estimator />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4">
            <a
              href={WA_VISIT}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-1 flex-col justify-between rounded-3xl bg-accent p-7 text-white transition-colors hover:bg-accent-deep sm:p-9"
            >
              <WhatsAppIcon className="size-9" />
              <span className="mt-10 block">
                <span className="display block text-[3.2rem]">Escríbenos</span>
                <span className="mt-2 flex items-center gap-2 text-white/85">
                  WhatsApp · te respondemos rápido
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </span>
              </span>
            </a>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-3xl border border-paper/12 p-7 transition-colors hover:border-paper/40 sm:p-9"
            >
              <span>
                <span className="block text-[0.75rem] tracking-[0.22em] text-paper/55 uppercase">Instagram</span>
                <span className="mt-1 block font-serif text-[2.2rem] leading-none">{IG_HANDLE}</span>
              </span>
              <ArrowRight size={20} className="text-paper/60 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
