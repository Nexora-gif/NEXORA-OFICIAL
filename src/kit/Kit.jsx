import { AnimatePresence, m } from 'framer-motion'
import { Check, Copy, ExternalLink, Plus, Trash2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { PLANS, mxn } from '../content.js'
import { EASE, Logo, WhatsAppIcon } from '../components/ui.jsx'
import { GIROS_DATA, GIRO_IDS } from '../proposal/giros.js'
import { localISO, longDate, proposalQuery } from '../proposal/params.js'

// Todo se guarda solo en este navegador (localStorage). Nada sale de tu computadora o celular.
const STORE = 'nexora-kit-v1'
const STATUS = [
  ['enviada', 'Enviada'],
  ['interesado', 'Interesado'],
  ['cerrada', 'Cerrada ✓'],
  ['perdida', 'Perdida'],
]

const inDays = (n) => {
  const d = new Date()
  d.setDate(d.getDate() + n)
  return localISO(d)
}

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORE)) ?? {}
  } catch {
    return {}
  }
}

const EMPTY = {
  business: '',
  contact: '',
  phone: '',
  giro: 'cafeteria',
  planId: 'signature',
  price: PLANS[1].price,
  demo: '',
  validUntil: inDays(7),
  care: true,
  note: '',
}

const field =
  'mt-2 block min-h-12 w-full rounded-xl border border-paper/15 bg-ink-2 px-4 text-paper placeholder:text-paper/35 focus:border-accent-soft focus:outline-none'
const label = 'block text-[0.8rem] font-medium tracking-wide text-paper/70'

function useCopy() {
  const [copied, setCopied] = useState('')
  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const t = document.createElement('textarea')
      t.value = text
      document.body.append(t)
      t.select()
      document.execCommand('copy')
      t.remove()
    }
    setCopied(key)
    setTimeout(() => setCopied(''), 1600)
  }
  return [copied, copy]
}

const waLink = (phone, text) => {
  const digits = (phone ?? '').replace(/\D/g, '')
  const to = digits.length === 10 ? `52${digits}` : digits
  return `https://wa.me/${to}?text=${encodeURIComponent(text)}`
}

function messages({ me, form, link }) {
  const hi = form.contact ? `Hola ${form.contact}` : 'Hola'
  const who = me ? `soy ${me} de Nexora` : 'le escribo de Nexora'
  const name = form.business || 'su negocio'
  const plan = PLANS.find((p) => p.id === form.planId)
  return [
    [
      'Primer mensaje',
      `${hi}, ${who}. Hacemos páginas web para negocios de Tuxtla.\n\nPreparamos una propuesta para ${name}${
        form.demo ? ', con una muestra de cómo se vería su página funcionando' : ''
      }:\n${link}\n\nSin compromiso. ¿Le explico en 5 minutos por aquí o prefiere que pase a su negocio?`,
    ],
    [
      'Seguimiento (3 días después)',
      `${hi}, ¿pudo ver la propuesta para ${name}? Si gusta, paso a mostrársela en su celular, sin compromiso.\n${link}`,
    ],
    [
      'Cierre (antes de que venza)',
      `${hi}, le escribo porque el precio de la propuesta para ${name} es válido hasta el ${longDate(
        form.validUntil || inDays(7),
      )}. Si arrancamos esta semana, su página queda ${plan.time.toLowerCase()}. ¿Empezamos?`,
    ],
  ]
}

export default function Kit() {
  const saved = useMemo(load, [])
  const [me, setMe] = useState(saved.me ?? '')
  const [form, setForm] = useState(EMPTY)
  const [leads, setLeads] = useState(saved.leads ?? [])
  const [tab, setTab] = useState(0)
  const [copied, copy] = useCopy()

  useEffect(() => {
    localStorage.setItem(STORE, JSON.stringify({ me, leads }))
  }, [me, leads])

  const set = (key) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [key]: value }))
  }
  const choosePlan = (plan) => setForm((f) => ({ ...f, planId: plan.id, price: plan.price }))

  const link = `${window.location.origin}/propuesta/?${proposalQuery({ ...form, price: Number(form.price) || undefined })}`
  const msgs = messages({ me, form, link })
  const ready = form.business.trim().length > 1

  const save = () => {
    if (!ready) return
    setLeads((l) => [
      {
        id: crypto.randomUUID(),
        business: form.business.trim(),
        contact: form.contact.trim(),
        phone: form.phone,
        giro: form.giro,
        planId: form.planId,
        price: Number(form.price) || 0,
        validUntil: form.validUntil,
        demo: form.demo,
        link,
        status: 'enviada',
        created: localISO(),
      },
      ...l,
    ])
    setForm({ ...EMPTY, validUntil: inDays(7) })
  }

  const update = (id, patch) => setLeads((l) => l.map((x) => (x.id === id ? { ...x, ...patch } : x)))
  const remove = (id) => {
    if (window.confirm('¿Borrar este prospecto?')) setLeads((l) => l.filter((x) => x.id !== id))
  }

  const closed = leads.filter((l) => l.status === 'cerrada')
  const open = leads.filter((l) => l.status === 'enviada' || l.status === 'interesado')
  const sold = closed.reduce((sum, l) => sum + l.price, 0)
  const rate = leads.length ? Math.round((closed.length / leads.length) * 100) : 0

  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-30 border-b border-paper/10 bg-ink">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="/" className="text-paper">
            <Logo />
          </a>
          <span className="rounded-full bg-accent/15 px-3 py-1.5 text-[0.75rem] font-medium text-accent-soft">Kit de ventas · privado</span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
        <h1 className="display text-[clamp(3rem,8vw,5.5rem)]">
          Propuesta lista <em className="text-accent-soft">en 1 minuto.</em>
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-paper/70">
          Llena los datos del negocio, copia el link y mándalo por WhatsApp. El cliente ve una propuesta con su nombre, su demo,
          el precio, lo que incluye y un botón para aceptar.
        </p>

        {/* Resumen del mes */}
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-paper/10 lg:grid-cols-4">
          {[
            ['Propuestas', leads.length],
            ['En proceso', open.length],
            ['Cerradas', `${closed.length} · ${rate}%`],
            ['Vendido', mxn(sold)],
          ].map(([k, v]) => (
            <div key={k} className="bg-ink-2 p-5 sm:p-6">
              <dt className="text-[0.75rem] tracking-[0.18em] text-paper/55 uppercase">{k}</dt>
              <dd className="mt-2 font-serif text-[2.4rem] leading-none tabular-nums">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1fr]">
          {/* Formulario */}
          <form onSubmit={(e) => e.preventDefault()} className="rounded-3xl border border-paper/10 p-6 sm:p-8">
            <h2 className="font-serif text-3xl">1. Datos del negocio</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <label className={`${label} sm:col-span-2`}>
                Tu nombre (para firmar los mensajes)
                <input className={field} value={me} onChange={(e) => setMe(e.target.value)} placeholder="Ej. Mauricio" />
              </label>
              <label className={`${label} sm:col-span-2`}>
                Nombre del negocio *
                <input className={field} value={form.business} onChange={set('business')} placeholder="Ej. Florentina Pizza" required />
              </label>
              <label className={label}>
                Nombre del dueño o encargado
                <input className={field} value={form.contact} onChange={set('contact')} placeholder="Ej. Ana" />
              </label>
              <label className={label}>
                Su WhatsApp (10 dígitos)
                <input className={field} value={form.phone} onChange={set('phone')} inputMode="tel" placeholder="961 000 0000" />
              </label>
              <label className={label}>
                Giro
                <select className={field} value={form.giro} onChange={set('giro')}>
                  {GIRO_IDS.map((id) => (
                    <option key={id} value={id}>
                      {GIROS_DATA[id].label}
                    </option>
                  ))}
                </select>
              </label>
              <label className={label}>
                Válida hasta
                <input type="date" className={field} value={form.validUntil} onChange={set('validUntil')} />
              </label>
            </div>

            <h2 className="mt-10 font-serif text-3xl">2. Paquete y precio</h2>
            <div className="mt-5 grid grid-cols-3 gap-2" role="radiogroup" aria-label="Paquete">
              {PLANS.map((plan) => {
                const on = form.planId === plan.id
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => choosePlan(plan)}
                    className={`rounded-2xl border p-3 text-left transition-colors sm:p-4 ${
                      on ? 'border-accent bg-accent/15' : 'border-paper/15 hover:border-paper/40'
                    }`}
                  >
                    <span className="block font-serif text-xl leading-none sm:text-2xl">{plan.name}</span>
                    <span className="mt-1 block text-[0.75rem] text-paper/55">desde {mxn(plan.price)}</span>
                  </button>
                )
              })}
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <label className={label}>
                Precio final para este negocio (MXN)
                <input type="number" min="0" step="100" className={field} value={form.price} onChange={set('price')} />
              </label>
              <label className="flex items-center gap-3 self-end pb-3 text-[0.9rem] text-paper/80">
                <input type="checkbox" checked={form.care} onChange={set('care')} className="size-5 accent-[#d21f2f]" />
                Sugerir mantenimiento mensual
              </label>
              <label className={`${label} sm:col-span-2`}>
                Link del demo (opcional)
                <input className={field} value={form.demo} onChange={set('demo')} placeholder="https://florentina.vercel.app" />
              </label>
              <label className={`${label} sm:col-span-2`}>
                Nota personal (opcional)
                <textarea
                  rows={3}
                  className={`${field} py-3`}
                  value={form.note}
                  onChange={set('note')}
                  placeholder="Ej. Nos encantó su pizza de higo con prosciutto; merece una página a su altura."
                />
              </label>
            </div>
          </form>

          {/* Resultado */}
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl bg-paper p-6 text-ink sm:p-8">
              <h2 className="font-serif text-3xl">3. Link de la propuesta</h2>
              <p className="mt-4 rounded-xl bg-paper-2 p-4 font-mono text-[0.75rem] leading-relaxed break-all text-ink/70">{link}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => copy('link', link)}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper hover:bg-ink-3"
                >
                  {copied === 'link' ? <Check size={16} /> : <Copy size={16} />}
                  {copied === 'link' ? 'Copiado' : 'Copiar link'}
                </button>
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/25 px-5 text-sm font-medium hover:border-ink"
                >
                  <ExternalLink size={16} />
                  Ver como el cliente
                </a>
                <button
                  type="button"
                  disabled={!ready}
                  onClick={save}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-white hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus size={16} />
                  Guardar en mis prospectos
                </button>
              </div>
              {!ready && <p className="mt-3 text-[0.8rem] text-ink/55">Escribe el nombre del negocio para guardarlo.</p>}
            </div>

            <div className="rounded-3xl border border-paper/10 p-6 sm:p-8">
              <h2 className="font-serif text-3xl">4. Mensajes de WhatsApp</h2>
              <div role="tablist" className="mt-5 flex flex-wrap gap-2">
                {msgs.map(([title], i) => (
                  <button
                    key={title}
                    role="tab"
                    type="button"
                    aria-selected={tab === i}
                    onClick={() => setTab(i)}
                    className={`relative min-h-10 rounded-full px-4 text-[0.85rem] ${
                      tab === i ? 'text-ink' : 'border border-paper/15 text-paper/70 hover:text-paper'
                    }`}
                  >
                    {tab === i && <m.span layoutId="msg" className="absolute inset-0 rounded-full bg-paper" transition={{ duration: 0.35, ease: EASE }} />}
                    <span className="relative">{title}</span>
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <m.div
                  key={tab}
                  role="tabpanel"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Burbuja estilo WhatsApp */}
                  <p className="mt-5 rounded-2xl rounded-tr-sm bg-[#144d37] p-4 text-[0.92rem] leading-relaxed whitespace-pre-wrap text-[#e9fbe9]">
                    {msgs[tab][1]}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => copy(`m${tab}`, msgs[tab][1])}
                      className="inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-4 text-sm hover:border-paper"
                    >
                      {copied === `m${tab}` ? <Check size={15} /> : <Copy size={15} />}
                      {copied === `m${tab}` ? 'Copiado' : 'Copiar mensaje'}
                    </button>
                    <a
                      href={waLink(form.phone, msgs[tab][1])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#25d366] px-4 text-sm font-medium text-ink"
                    >
                      <WhatsAppIcon />
                      {form.phone ? 'Enviar por WhatsApp' : 'Abrir en WhatsApp'}
                    </a>
                  </div>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Prospectos */}
        <section className="mt-16">
          <h2 className="display text-[clamp(2.4rem,6vw,4rem)]">Mis prospectos</h2>
          <p className="mt-2 text-paper/60">Se guardan solo en este navegador. Cambia el estado conforme avance cada uno.</p>
          {leads.length === 0 ? (
            <p className="mt-8 rounded-3xl border border-dashed border-paper/20 p-8 text-center text-paper/55">
              Aún no hay prospectos. Arma tu primera propuesta arriba y dale “Guardar en mis prospectos”.
            </p>
          ) : (
            <ul className="mt-8 grid gap-3">
              {leads.map((lead) => {
                const plan = PLANS.find((p) => p.id === lead.planId)
                const followUp = messages({
                  me,
                  form: { ...lead, business: lead.business, contact: lead.contact },
                  link: lead.link,
                })[1][1]
                return (
                  <li
                    key={lead.id}
                    className={`grid gap-4 rounded-2xl border p-5 sm:grid-cols-[1fr_auto] sm:items-center ${
                      lead.status === 'cerrada' ? 'border-accent/50 bg-accent/10' : 'border-paper/10 bg-ink-2'
                    }`}
                  >
                    <div>
                      <p className="font-serif text-2xl leading-none">
                        {lead.business}
                        <span className="ml-2 font-sans text-sm text-paper/50">
                          {GIROS_DATA[lead.giro]?.label} · {plan?.name} · {mxn(lead.price)}
                        </span>
                      </p>
                      <p className="mt-2 text-[0.8rem] text-paper/50">
                        {lead.contact && `${lead.contact} · `}Enviada el {longDate(lead.created)}
                        {lead.validUntil && ` · vence el ${longDate(lead.validUntil)}`}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        aria-label={`Estado de ${lead.business}`}
                        value={lead.status}
                        onChange={(e) => update(lead.id, { status: e.target.value })}
                        className="min-h-10 rounded-full border border-paper/20 bg-ink px-3 text-sm"
                      >
                        {STATUS.map(([v, l]) => (
                          <option key={v} value={v}>
                            {l}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => copy(lead.id, lead.link)}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-paper/20 px-3 text-sm hover:border-paper"
                      >
                        {copied === lead.id ? <Check size={14} /> : <Copy size={14} />}
                        Link
                      </button>
                      <a
                        href={waLink(lead.phone, followUp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#25d366] px-3 text-sm font-medium text-ink"
                      >
                        <WhatsAppIcon />
                        Seguimiento
                      </a>
                      <button
                        type="button"
                        onClick={() => remove(lead.id)}
                        aria-label={`Borrar ${lead.business}`}
                        className="grid size-10 place-items-center rounded-full text-paper/50 hover:bg-paper/10 hover:text-paper"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}
