import { PLANS } from '../content.js'
import { GIRO_IDS } from './giros.js'

// La propuesta viaja completa en el link: no hace falta base de datos.
// Claves cortas para que el link no quede enorme.

const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(v ?? '')
const isHttps = (v) => /^https:\/\/[^\s]+$/.test(v ?? '')

export function readProposal(search) {
  const q = new URLSearchParams(search)
  const plan = PLANS.find((p) => p.id === q.get('p')) ?? PLANS[1]
  const price = Number(q.get('m'))
  return {
    business: (q.get('n') ?? '').slice(0, 80),
    contact: (q.get('c') ?? '').slice(0, 40),
    giro: GIRO_IDS.includes(q.get('g')) ? q.get('g') : 'otro',
    plan,
    price: Number.isFinite(price) && price > 0 ? Math.round(price) : plan.price,
    demo: isHttps(q.get('d')) ? q.get('d') : '',
    validUntil: isDate(q.get('v')) ? q.get('v') : '',
    care: q.get('k') === '1',
    note: (q.get('t') ?? '').slice(0, 400),
  }
}

export function proposalQuery(p) {
  const q = new URLSearchParams()
  if (p.business) q.set('n', p.business.trim())
  if (p.contact) q.set('c', p.contact.trim())
  q.set('g', p.giro)
  q.set('p', p.planId)
  if (p.price) q.set('m', String(p.price))
  if (p.demo) q.set('d', p.demo.trim())
  if (p.validUntil) q.set('v', p.validUntil)
  if (p.care) q.set('k', '1')
  if (p.note) q.set('t', p.note.trim())
  return q.toString()
}

export const longDate = (iso) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })

/** Fecha local en formato AAAA-MM-DD (toISOString usa UTC y de noche se adelanta un día). */
export const localISO = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
