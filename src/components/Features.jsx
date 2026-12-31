import { m } from 'framer-motion'
import { CalendarCheck, MapPin, Search, Share2, ShoppingBag, Smartphone, Sparkles, Zap } from 'lucide-react'
import { FEATURES } from '../content.js'
import { EASE, Eyebrow, Headline, Reveal } from './ui.jsx'

const ICONS = { CalendarCheck, MapPin, Search, Share2, ShoppingBag, Smartphone, Sparkles, Zap }

export default function Features() {
  return (
    <section id="incluye" className="bg-paper px-5 py-24 text-ink sm:px-8 sm:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <Eyebrow n="03" tone="light">Qué incluye</Eyebrow>
        </Reveal>
        <Headline
          className="mt-8 max-w-5xl text-[clamp(3rem,8vw,6.2rem)]"
          lines={[
            ['Se ve mejor por fuera.', false],
            ['Funciona mejor por dentro.', true],
          ]}
        />

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {FEATURES.map(([icon, title, text], i) => {
            const Icon = ICONS[icon]
            return (
              <m.li
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.8, ease: EASE, delay: (i % 4) * 0.08 }}
                className="group bg-paper p-7 transition-colors duration-500 hover:bg-white sm:p-8"
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-ink text-paper transition-colors duration-500 group-hover:bg-accent">
                  <Icon size={22} strokeWidth={1.5} />
                </span>
                <h3 className="mt-6 font-serif text-[1.9rem] leading-none">{title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{text}</p>
              </m.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
