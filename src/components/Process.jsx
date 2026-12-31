import { m, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { STEPS } from '../content.js'
import { EASE, Eyebrow, Headline, Reveal } from './ui.jsx'

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="proceso" className="px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow n="04">Proceso</Eyebrow>
        </Reveal>
        <Headline
          className="mt-8 text-[clamp(3.2rem,9vw,7rem)]"
          lines={[
            ['De la visita', false],
            ['a vender en línea.', true],
          ]}
        />

        <ol ref={ref} className="relative mt-16 grid gap-10 lg:mt-24 lg:grid-cols-4 lg:gap-8">
          {/* Línea que se llena al bajar */}
          <span aria-hidden className="absolute top-0 bottom-0 left-[1.2rem] w-px bg-paper/15 lg:top-[1.2rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-full" />
          <m.span
            aria-hidden
            style={{ scaleY: fill }}
            className="absolute top-0 bottom-0 left-[1.2rem] w-px origin-top bg-accent lg:hidden"
          />
          <m.span
            aria-hidden
            style={{ scaleX: fill }}
            className="absolute top-[1.2rem] left-0 hidden h-px w-full origin-left bg-accent lg:block"
          />
          {STEPS.map(([title, text], i) => (
            <m.li
              key={title}
              className="relative pl-16 lg:pt-16 lg:pl-0"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.1 }}
            >
              <span className="absolute top-0 left-0 grid size-10 place-items-center rounded-full border border-paper/20 bg-ink text-sm tabular-nums">
                0{i + 1}
              </span>
              <h3 className="display text-[2.8rem]">{title}</h3>
              <p className="mt-3 max-w-xs text-[0.98rem] leading-relaxed text-paper/65">{text}</p>
            </m.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
