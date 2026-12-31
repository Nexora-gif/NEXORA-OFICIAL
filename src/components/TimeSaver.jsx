import { m } from 'framer-motion'
import { useState } from 'react'
import { EASE, Reveal } from './ui.jsx'

// Minutos que toma contestar un mensaje de "¿precio?", "¿tienen…?", "¿a qué hora abren?".
const MINUTES_PER_MESSAGE = 2

/** Calculadora: muestra el valor antes del precio. */
export default function TimeSaver() {
  const [perDay, setPerDay] = useState(25)
  const hours = Math.round((perDay * MINUTES_PER_MESSAGE * 30) / 60)
  const days = (hours / 8).toFixed(1).replace('.0', '')
  const pct = ((perDay - 5) / (120 - 5)) * 100

  return (
    <section aria-labelledby="tiempo" className="relative overflow-hidden px-5 pb-24 sm:px-8 sm:pb-32">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-paper/10 bg-ink-2 p-7 sm:p-12 lg:p-16">
        <div aria-hidden className="absolute -top-32 -right-32 size-96 rounded-full bg-accent/20 blur-[110px]" />
        <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-[0.75rem] font-medium tracking-[0.22em] text-accent-soft uppercase">Haz la cuenta</p>
            <h2 id="tiempo" className="display mt-5 text-[clamp(2.6rem,6vw,4.6rem)]">
              ¿Cuántas veces al día <em>te preguntan el precio?</em>
            </h2>
            <label htmlFor="mensajes" className="mt-10 flex items-baseline justify-between text-paper/70">
              <span>Mensajes preguntando precios, menú u horario</span>
              <span className="font-serif text-4xl text-paper tabular-nums">{perDay}</span>
            </label>
            <input
              id="mensajes"
              type="range"
              min={5}
              max={120}
              step={5}
              value={perDay}
              onChange={(e) => setPerDay(Number(e.target.value))}
              style={{ background: `linear-gradient(to right, var(--color-accent) ${pct}%, rgb(243 240 233 / 0.15) ${pct}%)` }}
              className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full [&::-moz-range-thumb]:size-7 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-paper [&::-webkit-slider-thumb]:size-7 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-paper [&::-webkit-slider-thumb]:shadow-[0_0_0_6px_rgba(210,31,47,0.35)]"
            />
            <p className="mt-4 text-[0.8rem] text-paper/45">Calculado a {MINUTES_PER_MESSAGE} minutos por mensaje, 30 días al mes.</p>
          </div>

          <div className="lg:pl-12" aria-live="polite">
            <p className="text-paper/60">Pierdes cada mes</p>
            <m.p
              key={hours}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-2 font-serif text-[clamp(6rem,16vw,10rem)] leading-[0.8] tabular-nums"
            >
              {hours}
              <span className="ml-3 text-[0.32em] text-paper/60 italic">horas</span>
            </m.p>
            <p className="mt-6 text-lg leading-relaxed text-paper/75">
              Eso es como <span className="text-paper">{days} días completos de trabajo</span> contestando lo mismo. Tu página lo
              responde sola, las 24 horas, y te manda solo el pedido listo.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
