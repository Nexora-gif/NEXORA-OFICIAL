import { AnimatePresence, m } from 'framer-motion'
import { ArrowUpRight, Hand, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { PROJECTS } from '../content.js'
import { EASE, Eyebrow, Headline, Phone, Reveal } from './ui.jsx'

/** Celular que muestra la captura y, al tocarlo, carga la página real para probarla ahí mismo. */
function LivePhone({ project }) {
  const [live, setLive] = useState(false)
  const [loaded, setLoaded] = useState(false)
  return (
    <Phone className="w-full">
      <AnimatePresence mode="wait">
        <m.img
          key={project.id}
          src={project.shots[0]}
          alt={`Portada de la página de ${project.name} en celular`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-top"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: live && loaded ? 0 : 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      </AnimatePresence>
      {live && (
        <iframe
          key={project.id}
          src={project.url}
          title={`Página de ${project.name} en vivo`}
          onLoad={() => setLoaded(true)}
          className="absolute inset-0 size-full border-0 pt-7"
        />
      )}
      {live && !loaded && (
        <span className="absolute inset-0 grid place-items-center bg-ink/40">
          <Loader2 className="animate-spin text-paper" size={28} />
        </span>
      )}
      {!live && (
        <button
          type="button"
          onClick={() => setLive(true)}
          className="group absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/85 via-ink/10 to-transparent pb-8"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-medium text-ink shadow-xl transition-transform duration-300 group-hover:scale-105">
            <Hand size={16} strokeWidth={1.75} />
            Tócala y pruébala aquí
          </span>
        </button>
      )}
    </Phone>
  )
}

export default function Work() {
  const [active, setActive] = useState(PROJECTS[0].id)
  const project = PROJECTS.find((p) => p.id === active)

  return (
    <section id="trabajo" className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32">
      <div aria-hidden className="absolute top-1/3 left-1/2 h-[36rem] w-[56rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]" />
      <div className="relative mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow n="02">Trabajo</Eyebrow>
            </Reveal>
            <Headline
              className="mt-8 text-[clamp(3.2rem,9vw,7rem)]"
              lines={[
                ['No te lo', false],
                ['contamos.', false],
                ['Pruébalo.', true],
              ]}
            />
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-lg leading-relaxed text-paper/70">
              Estas páginas funcionan de verdad: agrega productos al carrito, cambia de categoría, arma una reservación.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-14">
          <div role="tablist" aria-label="Proyectos" className="flex gap-2 overflow-x-auto [scrollbar-width:none]">
            {PROJECTS.map((p) => {
              const on = p.id === active
              return (
                <button
                  key={p.id}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  onClick={() => setActive(p.id)}
                  className={`relative min-h-12 shrink-0 rounded-full px-6 text-[0.95rem] transition-colors ${
                    on ? 'text-ink' : 'border border-paper/20 text-paper/75 hover:border-paper/50 hover:text-paper'
                  }`}
                >
                  {on && (
                    <m.span layoutId="proyecto-activo" className="absolute inset-0 rounded-full bg-paper" transition={{ duration: 0.5, ease: EASE }} />
                  )}
                  <span className="relative">
                    {p.name} <span className={on ? 'text-ink/55' : 'text-paper/45'}>· {p.kind}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          <Reveal className="mx-auto w-[min(78vw,22rem)] lg:w-full">
            <LivePhone key={project.id} project={project} />
          </Reveal>

          <AnimatePresence mode="wait">
            <m.div
              key={project.id}
              role="tabpanel"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <p className="text-[0.75rem] font-medium tracking-[0.22em] text-accent-soft uppercase">{project.kind}</p>
              <h3 className="display mt-4 text-[clamp(3.5rem,8vw,6.5rem)]">{project.name}</h3>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/75">{project.text}</p>

              <ul className="mt-8 grid max-w-xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-paper/10">
                {project.features.map((f, i) => (
                  <m.li
                    key={f}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    className="flex items-center gap-3 bg-ink p-4 text-[0.9rem] text-paper/85 sm:p-5"
                  >
                    <span aria-hidden className="size-1.5 shrink-0 bg-accent" />
                    {f}
                  </m.li>
                ))}
              </ul>

              <div className="mt-6 hidden max-w-xl grid-cols-2 gap-4 sm:grid">
                {project.shots.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    loading="lazy"
                    className={`aspect-[4/3] w-full rounded-2xl object-cover ring-1 ring-paper/10 ${i ? 'object-[center_25%]' : 'object-top'}`}
                  />
                ))}
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-3 text-paper"
              >
                <span className="border-b border-paper/30 pb-1 transition-colors group-hover:border-paper">
                  Abrir {project.host}
                </span>
                <span className="grid size-10 place-items-center rounded-full bg-accent text-white transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight size={18} />
                </span>
              </a>
              <p className="mt-6 text-[0.8rem] text-paper/45">
                Demos de propuesta con fotos de referencia: así se vería la página de tu negocio.
              </p>
            </m.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
