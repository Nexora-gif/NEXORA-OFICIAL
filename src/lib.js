export const WA_NUMBER = '5219611159091'
export const WA_DEFAULT =
  'https://wa.me/5219611159091?text=Hola%20Nexora,%20me%20interesa%20cotizar%20un%20proyecto%20para%20mi%20negocio'
export const wa = (msg) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`

export const SORELLA_URL = 'https://pasteleria-sorella.vercel.app'
export const IG_URL = 'https://www.instagram.com/nexora_rm/'
export const IG_HANDLE = '@nexora_rm'
export const PHONE_LABEL = '+52 961 115 9091'

export const unsplash = (id, w, q = 70) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`

export const srcSet = (id, widths) => widths.map((w) => `${unsplash(id, w)} ${w}w`).join(', ')

export const EASE = [0.22, 1, 0.36, 1]
