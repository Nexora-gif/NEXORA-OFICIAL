import { AnimatePresence, m } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { FAQ } from '../content.js'
import { EASE, Eyebrow, Headline, Reveal } from './ui.jsx'

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section id="preguntas" className="bg-paper px-5 py-24 text-ink sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow n="07" tone="light">Preguntas</Eyebrow>
          </Reveal>
          <Headline
            className="mt-8 text-[clamp(3.2rem,8vw,6rem)]"
            lines={[
              ['Lo que', false],
              ['siempre nos', false],
              ['preguntan.', true],
            ]}
          />
        </div>

        <Reveal delay={0.1}>
          <ul className="border-t border-ink/15">
            {FAQ.map(([q, a], i) => {
              const isOpen = open === i
              return (
                <li key={q} className="border-b border-ink/15">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-${i}`}
                      onClick={() => setOpen(isOpen ? -1 : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left text-[1.1rem] font-medium sm:text-[1.2rem]"
                    >
                      {q}
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-full border transition-all duration-500 ${
                          isOpen ? 'rotate-45 border-accent bg-accent text-white' : 'border-ink/25'
                        }`}
                      >
                        <Plus size={16} strokeWidth={2} />
                      </span>
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        id={`faq-${i}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-7 text-[1.02rem] leading-relaxed text-ink/70">{a}</p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
