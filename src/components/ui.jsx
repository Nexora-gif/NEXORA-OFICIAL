import { m } from 'framer-motion'

export const EASE = [0.22, 1, 0.36, 1]

/** El símbolo del logo: la N en el círculo crema, con el cuadro rojo. */
export function LogoMark({ className = 'size-9' }) {
  return (
    <svg viewBox="102 102 820 820" className={className} aria-hidden="true">
      <circle cx="512" cy="512" r="410" fill="#F4F0E8" />
      <path d="M328 320h69v426h-69zM397 320l230 303v69L397 392zM627 266h69v357h-69z" fill="#1A1A1A" />
      <path d="M627 623h69v69h-69z" fill="#D21F2F" />
    </svg>
  )
}

/** Logo completo: símbolo y nombre. */
export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} aria-label="Nexora">
      <LogoMark />
      <span aria-hidden className="font-serif text-[1.55rem] leading-none tracking-[0.2em]">
        NEXORA
      </span>
    </span>
  )
}

/** "■ Nº 02 —— Texto", la etiqueta de sección de los posts. */
export function Eyebrow({ n, children, tone = 'dark', className = '' }) {
  const muted = tone === 'dark' ? 'text-paper/70' : 'text-ink/65'
  const line = tone === 'dark' ? 'bg-paper/25' : 'bg-ink/25'
  return (
    <p className={`flex items-center gap-3 text-[0.75rem] font-medium tracking-[0.22em] uppercase ${muted} ${className}`}>
      <span aria-hidden className="size-2 shrink-0 bg-accent" />
      {n && <span className="tabular-nums">Nº {n}</span>}
      <span aria-hidden className={`h-px w-10 ${line}`} />
      <span>{children}</span>
    </p>
  )
}

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div' }) {
  const Tag = m[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  )
}

/** Titular que sube línea por línea. lines: [["TEXTO", italic?], ...] */
export function Headline({ lines, className = '', as = 'h2', delay = 0 }) {
  const Tag = m[as]
  // El titular completo decide cuándo entrar; cada línea sube con un pequeño desfase.
  return (
    <Tag
      className={`display ${className}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      transition={{ staggerChildren: 0.09, delayChildren: delay }}
    >
      {lines.map(([text, italic], i) => (
        <span key={i} className="-mt-[0.16em] block overflow-hidden pt-[0.16em] pb-[0.06em]">
          <m.span
            className={`block ${italic ? 'italic' : ''}`}
            variants={{ hidden: { y: '105%' }, show: { y: '0%' } }}
            transition={{ duration: 1, ease: EASE }}
          >
            {text}
          </m.span>
        </span>
      ))}
    </Tag>
  )
}

/** Marco de celular. */
export function Phone({ children, className = '' }) {
  return (
    <div
      className={`relative aspect-[390/844] rounded-[2.6rem] bg-[#07080b] p-[0.55rem] shadow-[0_50px_120px_-30px_rgba(0,0,0,0.7),inset_0_0_0_1px_rgba(255,255,255,0.08)] ${className}`}
    >
      <div className="relative size-full overflow-hidden rounded-[2.1rem] bg-ink-2">
        {children}
        <span aria-hidden className="absolute top-2 left-1/2 h-[1.35rem] w-[32%] -translate-x-1/2 rounded-full bg-[#07080b]" />
      </div>
    </div>
  )
}

export const WhatsAppIcon = ({ className = 'size-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
  </svg>
)

const BTN = {
  accent: 'bg-accent text-white hover:bg-accent-deep',
  paper: 'bg-paper text-ink hover:bg-white',
  ink: 'bg-ink text-paper hover:bg-ink-3',
  ghostDark: 'border border-paper/25 text-paper hover:border-paper hover:bg-paper/5',
  ghostLight: 'border border-ink/25 text-ink hover:border-ink hover:bg-ink/5',
}

export function ButtonLink({ href, variant = 'accent', children, className = '', external, ...rest }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 text-[0.95rem] font-medium transition-colors duration-300 ${BTN[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
