import { AnimatePresence, m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, CalendarCheck, Cake, ShoppingBag } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { WA_VISIT } from '../content.js'
import { ButtonLink, EASE, Phone, WhatsAppIcon } from './ui.jsx'

const TITLE = [
  ['Tu negocio', false],
  ['no necesita', false],
  ['otra página', true],
  ['web.', true],
]

// Avisos que "llegan" al WhatsApp del negocio junto al celular.
const PINGS = [
  { Icon: ShoppingBag, title: 'Nuevo pedido', body: 'Cappuccino ×1 · Hot cakes ×1', meta: 'Total $224' },
  { Icon: CalendarCheck, title: 'Reservación', body: 'Sábado 9:30 · 4 personas', meta: 'Terraza' },
  { Icon: Cake, title: 'Pedido de pastel', body: 'Chocolate · 20 personas', meta: 'Para el viernes' },
]

const fade = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
})

function Pings() {
  const [i, setI] = useState(0)
  const still = useReducedMotion()
  useEffect(() => {
    if (still) return
    const id = setInterval(() => setI((v) => (v + 1) % PINGS.length), 3200)
    return () => clearInterval(id)
  }, [still])
  const { Icon, title, body, meta } = PINGS[i]
  return (
    <div aria-hidden className="absolute top-[14%] -left-6 w-60 sm:-left-16 sm:w-64 lg:-left-24">
      <AnimatePresence mode="wait">
        <m.div
          key={i}
          initial={{ opacity: 0, y: 16, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.97 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex gap-3 rounded-2xl border border-white/10 bg-ink-3/85 p-3.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
        >
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#25d366] text-ink">
            <WhatsAppIcon className="size-5" />
          </span>
          <span className="min-w-0 text-[0.8rem] leading-snug">
            <span className="flex items-center gap-1.5 font-semibold text-paper">
              <Icon size={13} strokeWidth={2} className="text-accent-soft" />
              {title}
              <span className="ml-auto pl-2 text-[0.7rem] font-normal text-paper/45">ahora</span>
            </span>
            <span className="block truncate text-paper/75">{body}</span>
            <span className="block text-paper/50">{meta}</span>
          </span>
        </m.div>
      </AnimatePresence>
    </div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '12%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', still ? '0%' : '-8%'])
  const fadeOut = useTransform(scrollYProgress, [0, 0.75], [1, still ? 1 : 0])

  return (
    <section ref={ref} id="inicio" className="relative isolate overflow-hidden">
      {/* Fondo: brillo azul y retícula tenue */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[42rem] w-[42rem] rounded-full bg-accent/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-accent/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(243,240,233,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(243,240,233,0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="mx-auto grid min-h-svh max-w-7xl items-center gap-14 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pt-24">
        <m.div style={{ y: textY, opacity: fadeOut }}>
          <m.p {...fade(0.2)} className="flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.22em] text-paper/70 uppercase">
            <span aria-hidden className="size-2 bg-accent" />
            Infraestructura digital para negocios
          </m.p>

          <h1 className="display mt-7 text-[clamp(3.6rem,13.5vw,8.4rem)] lg:text-[min(6.6vw,12.5svh)]">
            {TITLE.map(([text, italic], i) => (
              <span key={text} className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.05em]">
                <m.span
                  className={`block ${italic ? 'italic' : ''}`}
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.1 }}
                >
                  {text}
                </m.span>
              </span>
            ))}
          </h1>

          <m.p {...fade(0.95)} className="mt-5 font-serif text-[clamp(2rem,5vw,3rem)] leading-none text-accent-soft italic">
            Necesita una que venda.
          </m.p>

          <m.p {...fade(1.1)} className="mt-7 max-w-lg text-[1.05rem] leading-relaxed text-paper/75 sm:text-lg">
            Páginas para negocios de Tuxtla con menú y precios, pedidos y reservaciones que llegan directo a tu
            WhatsApp. <span className="text-paper">Pago único y cero comisiones.</span>
          </m.p>

          <m.div {...fade(1.25)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={WA_VISIT} external>
              <WhatsAppIcon className="size-5" />
              Agendar visita gratis
            </ButtonLink>
            <ButtonLink href="#trabajo" variant="ghostDark">
              Ver proyectos en vivo
            </ButtonLink>
          </m.div>

          <m.ul
            {...fade(1.45)}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper/10 pt-6 text-[0.8rem] tracking-[0.14em] text-paper/55 uppercase"
          >
            <li>Pago único</li>
            <li aria-hidden className="text-accent-soft">■</li>
            <li>Sin comisiones</li>
            <li aria-hidden className="text-accent-soft">■</li>
            <li>Visita sin costo</li>
          </m.ul>
        </m.div>

        <m.div style={{ y: phoneY }} className="relative mx-auto w-[min(72vw,20rem)] lg:w-[21rem]">
          <m.div
            initial={{ opacity: 0, y: 60, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 2 }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
          >
            <Phone>
              <video
                className="size-full object-cover"
                src="/media/aroma-demo.mp4"
                poster="/media/aroma-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Video: recorrido por una página hecha por Nexora, del menú al pedido por WhatsApp"
              />
            </Phone>
          </m.div>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.6 }}
          >
            <Pings />
          </m.div>
          <m.p
            {...fade(1.8)}
            className="absolute -right-2 bottom-[12%] rounded-full border border-paper/15 bg-ink/70 px-3.5 py-2 text-[0.72rem] tracking-wide text-paper/80 backdrop-blur-md sm:-right-10"
          >
            <span className="mr-2 inline-block size-1.5 animate-pulse rounded-full bg-[#25d366] align-middle" />
            Demo de propuesta · Aroma Espresso
          </m.p>
        </m.div>
      </div>

      <m.a
        href="#problema"
        style={{ opacity: fadeOut }}
        aria-label="Bajar"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-paper/50 transition-colors hover:text-paper lg:block"
      >
        <m.span className="block" animate={still ? undefined : { y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ArrowDown size={20} strokeWidth={1.5} />
        </m.span>
      </m.a>
    </section>
  )
}
