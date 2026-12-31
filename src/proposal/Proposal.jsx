import { m } from 'framer-motion'
import { ArrowUpRight, Check, Download, Hand, X } from 'lucide-react'
import { useState } from 'react'
import { CARE, COMPARE, NOT_INCLUDED, PROJECTS, mxn, wa } from '../content.js'
import { EASE, Eyebrow, Logo, Phone, Reveal, WhatsAppIcon } from '../components/ui.jsx'
import { GIROS_DATA } from './giros.js'
import { localISO, longDate, readProposal } from './params.js'

const p = readProposal(window.location.search)
const giro = GIROS_DATA[p.giro]
const planIndex = ['esencial', 'signature', 'medida'].indexOf(p.plan.id)
const rows = COMPARE.filter((row) => row.label)
const included = rows.filter((row) => row.values[planIndex])
const excluded = rows.filter((row) => !row.values[planIndex])
const carePlan = CARE.find((c) => c.featured)
const name = p.business || 'tu negocio'
const today = localISO()
const expired = p.validUntil && p.validUntil < today

document.title = `Propuesta para ${name} · Nexora`

const accept = wa(
  `Hola Nexora, soy${p.contact ? ` ${p.contact}` : ''} de ${name}. Acepto la propuesta del paquete ${p.plan.name} por ${mxn(p.price)}. ¿Cuál es el siguiente paso?`,
)
const ask = wa(`Hola Nexora, soy${p.contact ? ` ${p.contact}` : ''} de ${name}. Vi la propuesta y tengo unas dudas.`)

function Demo() {
  const [live, setLive] = useState(false)
  const shot = p.demo ? null : PROJECTS[0].shots[0]
  const url = p.demo || PROJECTS[0].url
  return (
    <div className="mx-auto w-[min(76vw,20rem)]">
      <Phone>
        {live ? (
          <iframe src={url} title={`Demo de ${name}`} className="absolute inset-0 size-full border-0 pt-7" />
        ) : (
          <>
            {shot ? (
              <img src={shot} alt="" className="absolute inset-0 size-full object-cover object-top" />
            ) : (
              <iframe src={url} title={`Demo de ${name}`} tabIndex={-1} className="pointer-events-none absolute inset-0 size-full border-0 pt-7" />
            )}
            <button
              type="button"
              onClick={() => setLive(true)}
              className="group absolute inset-0 flex items-end justify-center bg-gradient-to-t from-ink/85 via-transparent to-transparent pb-8"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-sm font-medium text-ink shadow-xl transition-transform group-hover:scale-105">
                <Hand size={16} strokeWidth={1.75} />
                Tócala y pruébala
              </span>
            </button>
          </>
        )}
      </Phone>
    </div>
  )
}

export default function Proposal() {
  return (
    <div className="min-h-svh">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-8 print:py-2">
        <a href="/" className="text-paper">
          <Logo />
        </a>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-paper/20 px-4 text-sm text-paper/80 hover:border-paper print:hidden"
        >
          <Download size={15} strokeWidth={1.75} />
          Guardar PDF
        </button>
      </header>

      <main>
        {/* Portada */}
        <section className="relative overflow-hidden px-5 pt-10 pb-20 sm:px-8 sm:pt-16 sm:pb-28">
          <div aria-hidden className="absolute -top-40 right-[-10%] h-[36rem] w-[36rem] rounded-full bg-accent/15 blur-[140px] print:hidden" />
          <div className="relative mx-auto max-w-6xl">
            <m.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.22em] text-paper/65 uppercase"
            >
              <span aria-hidden className="size-2 bg-accent" />
              Propuesta · {longDate(today)}
            </m.p>
            <h1 className="display mt-7 text-[clamp(3.4rem,11vw,8rem)]">
              <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em]">
                <m.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 1, ease: EASE, delay: 0.2 }}>
                  Propuesta para
                </m.span>
              </span>
              <span className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.06em]">
                <m.span
                  className="block text-accent-soft italic"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.32 }}
                >
                  {name}
                </m.span>
              </span>
            </h1>
            <Reveal delay={0.5}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/75 sm:text-xl">
                {p.contact ? `${p.contact}, preparamos` : 'Preparamos'} esta propuesta pensando en {giro.article}: una página que
                se vea a la altura de lo que vale y que te traiga pedidos directo a tu WhatsApp, sin comisiones.
              </p>
            </Reveal>
            {p.note && (
              <Reveal delay={0.6}>
                <blockquote className="mt-8 max-w-2xl border-l-2 border-accent pl-5 font-serif text-2xl leading-snug text-paper/90 italic">
                  {p.note}
                </blockquote>
              </Reveal>
            )}
            {p.validUntil && (
              <Reveal delay={0.7}>
                <p
                  className={`mt-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
                    expired ? 'bg-paper/10 text-paper/60' : 'bg-accent/15 text-accent-soft'
                  }`}
                >
                  <span aria-hidden className={`size-1.5 rounded-full ${expired ? 'bg-paper/40' : 'animate-pulse bg-accent-soft'}`} />
                  {expired
                    ? `Esta propuesta venció el ${longDate(p.validUntil)}. Escríbenos y la actualizamos.`
                    : `Precio válido hasta el ${longDate(p.validUntil)}`}
                </p>
              </Reveal>
            )}
          </div>
        </section>

        {/* Diagnóstico */}
        <section className="bg-paper px-5 py-20 text-ink sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow n="01" tone="light">Lo que vimos</Eyebrow>
            </Reveal>
            <div className="mt-10 grid gap-5 lg:grid-cols-2">
              <Reveal className="rounded-3xl border border-ink/10 bg-paper-2/60 p-7 sm:p-9">
                <p className="text-[0.75rem] font-medium tracking-[0.22em] text-ink/55 uppercase">Hoy</p>
                <ul className="mt-6 flex flex-col gap-5">
                  {giro.pains.map((pain) => (
                    <li key={pain} className="flex gap-4 text-[1.05rem] leading-snug text-ink/70">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-ink/20 text-ink/45">
                        <X size={13} strokeWidth={2} />
                      </span>
                      {pain}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1} className="rounded-3xl bg-ink p-7 text-paper sm:p-9">
                <p className="text-[0.75rem] font-medium tracking-[0.22em] text-paper/60 uppercase">Con tu página</p>
                <ul className="mt-6 flex flex-col gap-5">
                  {giro.gains.map((gain) => (
                    <li key={gain} className="flex gap-4 text-[1.05rem] leading-snug">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent text-white">
                        <Check size={13} strokeWidth={2.5} />
                      </span>
                      {gain}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Demo */}
        <section className="px-5 py-20 sm:px-8 sm:py-28 print:hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
            <div>
              <Reveal>
                <Eyebrow n="02">{p.demo ? 'Tu página' : 'Así se vería'}</Eyebrow>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="display mt-8 text-[clamp(3rem,8vw,5.5rem)]">
                  {p.demo ? (
                    <>
                      Ya la hicimos. <em>Pruébala.</em>
                    </>
                  ) : (
                    <>
                      Pruébalo <em>en vivo.</em>
                    </>
                  )}
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/70">
                  {p.demo
                    ? `Preparamos una versión de muestra para ${name}. Agrega productos, abre el carrito y mira cómo te llegaría el pedido.`
                    : 'Esta es una página que hicimos para una cafetería. La tuya tendría tus productos, tus precios y tu marca.'}
                </p>
                <a
                  href={p.demo || PROJECTS[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center gap-3"
                >
                  <span className="border-b border-paper/30 pb-1 group-hover:border-paper">Abrir en otra pestaña</span>
                  <span className="grid size-10 place-items-center rounded-full bg-accent text-white transition-transform duration-500 group-hover:rotate-45">
                    <ArrowUpRight size={18} />
                  </span>
                </a>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <Demo />
            </Reveal>
          </div>
        </section>

        {/* Inversión */}
        <section className="bg-paper px-5 py-20 text-ink sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow n="03" tone="light">Inversión</Eyebrow>
            </Reveal>
            <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <Reveal className="relative overflow-hidden rounded-3xl bg-ink p-7 text-paper sm:p-10">
                <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-accent/25 blur-[90px] print:hidden" />
                <p className="relative text-[0.75rem] font-medium tracking-[0.22em] text-paper/60 uppercase">Paquete recomendado</p>
                <h2 className="display relative mt-3 text-[3.4rem]">{p.plan.name}</h2>
                <p className="relative mt-6 flex items-start gap-1">
                  <span className="mt-2 font-serif text-3xl text-accent-soft">$</span>
                  <span className="font-serif text-[clamp(5rem,11vw,6.5rem)] leading-[0.85] tabular-nums">
                    {p.price.toLocaleString('es-MX')}
                  </span>
                </p>
                <p className="relative mt-3 text-sm text-paper/60">MXN · pago único · {p.plan.time.toLowerCase()}</p>

                <p className="relative mt-9 text-[0.72rem] font-semibold tracking-[0.2em] text-accent-soft uppercase">Incluye</p>
                <ul className="relative mt-4 grid gap-3.5 sm:grid-cols-2">
                  {included.map((row) => {
                    const value = row.values[planIndex]
                    return (
                      <li key={row.label} className="flex gap-3 text-[0.93rem] leading-snug text-paper/90">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-white">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span>
                          {row.label}
                          {typeof value === 'string' && <span className="font-semibold text-white"> · {value}</span>}
                        </span>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>

              <div className="flex flex-col gap-6">
                {excluded.length > 0 && (
                  <Reveal delay={0.1} className="rounded-3xl border border-ink/12 bg-white/60 p-7 sm:p-9">
                    <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-ink/60 uppercase">No incluye</p>
                    <ul className="mt-4 flex flex-col gap-3">
                      {[...excluded.map((row) => [row.label, '']), ...NOT_INCLUDED].map(([title, note]) => (
                        <li key={title} className="flex gap-3 text-[0.9rem] leading-snug">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border border-ink/25 text-ink/45">
                            <X size={11} strokeWidth={2.5} />
                          </span>
                          <span>
                            <span className="text-ink/80">{title}</span>
                            {note && <span className="text-ink/50"> — {note}</span>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
                {p.care && (
                  <Reveal delay={0.15} className="rounded-3xl border border-dashed border-ink/25 p-7 sm:p-9">
                    <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-accent uppercase">Opcional · recomendado</p>
                    <p className="mt-3 font-serif text-3xl">
                      {carePlan.name} · {mxn(carePlan.price)}
                      <span className="text-lg text-ink/55"> al mes</span>
                    </p>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/70">
                      Nosotros hacemos los cambios por ti: precios, productos, promociones y la página vestida por temporada. Menos
                      de {mxn(Math.ceil(carePlan.price / 30))} al día.
                    </p>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Siguientes pasos y cierre */}
        <section className="px-5 py-20 sm:px-8 sm:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Eyebrow n="04">Siguientes pasos</Eyebrow>
            </Reveal>
            <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Aceptas', 'Nos confirmas por WhatsApp con el botón de abajo.'],
                ['Nos compartes', 'Tu menú o catálogo, precios, logo y fotos.'],
                ['Construimos', `Tu página queda lista en ${p.plan.time.replace('Lista en ', '').toLowerCase()}. La revisas en tu celular.`],
                ['Lanzamos', 'Ajustamos lo que pidas y la compartes en redes, tu QR y Google.'],
              ].map(([title, text], i) => (
                <Reveal key={title} delay={i * 0.08}>
                  <span className="grid size-10 place-items-center rounded-full border border-paper/20 text-sm tabular-nums">0{i + 1}</span>
                  <h3 className="display mt-5 text-[2.4rem]">{title}</h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-paper/65">{text}</p>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mt-20 rounded-[2rem] bg-accent p-8 text-center text-white sm:p-14 print:hidden">
              <h2 className="display text-[clamp(2.8rem,7vw,5rem)]">
                ¿Empezamos con <em>{name}?</em>
              </h2>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={accept}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-paper px-8 font-medium text-ink transition-colors hover:bg-white"
                >
                  <WhatsAppIcon className="size-5" />
                  Aceptar propuesta
                </a>
                <a
                  href={ask}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border border-white/40 px-8 font-medium text-white transition-colors hover:bg-white/10"
                >
                  Tengo dudas
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-paper/10 px-5 py-10 text-center text-sm text-paper/45 sm:px-8">
        Nexora · Infraestructura digital para negocios · Tuxtla Gutiérrez, Chiapas
      </footer>
    </div>
  )
}
