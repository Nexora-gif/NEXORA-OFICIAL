import { m } from 'framer-motion'
import { Check, X } from 'lucide-react'
import { AFTER, BEFORE } from '../content.js'
import { EASE, Eyebrow, Headline, Reveal } from './ui.jsx'

export default function Problem() {
  return (
    <section id="problema" className="bg-paper px-5 py-24 text-ink sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow n="01" tone="light">El problema</Eyebrow>
        </Reveal>
        <Headline
          className="mt-8 text-[clamp(3.2rem,9vw,7rem)]"
          lines={[
            ['Tu negocio ya', false],
            ['tiene un sistema.', false],
          ]}
        />
        <Reveal delay={0.2}>
          <p className="mt-4 font-serif text-[clamp(1.6rem,3.5vw,2.4rem)] leading-tight text-stone italic">
            Probablemente solo no lo ves.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 lg:mt-20 lg:grid-cols-2 lg:gap-6">
          <Reveal className="rounded-3xl border border-ink/10 bg-paper-2/60 p-7 sm:p-10">
            <p className="text-[0.75rem] font-medium tracking-[0.22em] text-ink/55 uppercase">Hoy</p>
            <ul className="mt-6 flex flex-col">
              {BEFORE.map((item, i) => (
                <li key={item} className="flex items-center gap-4 border-b border-ink/10 py-4 last:border-0">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-ink/20 text-ink/45">
                    <X size={14} strokeWidth={2} />
                  </span>
                  {/* Se tacha al aparecer; line-through funciona aunque el texto ocupe dos líneas. */}
                  <m.span
                    className="text-[1.05rem] text-ink/60 line-through decoration-1"
                    initial={{ textDecorationColor: 'rgba(15,17,22,0)' }}
                    whileInView={{ textDecorationColor: 'rgba(15,17,22,0.5)' }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.4 + i * 0.12 }}
                  >
                    {item}
                  </m.span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className="relative overflow-hidden rounded-3xl bg-ink p-7 text-paper sm:p-10">
            <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-accent/25 blur-[90px]" />
            <p className="relative text-[0.75rem] font-medium tracking-[0.22em] text-paper/60 uppercase">Con Nexora</p>
            <ul className="relative mt-6 flex flex-col">
              {AFTER.map((item, i) => (
                <m.li
                  key={item}
                  className="flex items-center gap-4 border-b border-paper/10 py-4 last:border-0"
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: EASE, delay: 0.5 + i * 0.12 }}
                >
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent text-white">
                    <Check size={14} strokeWidth={2.5} />
                  </span>
                  <span className="text-[1.05rem]">{item}</span>
                </m.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
