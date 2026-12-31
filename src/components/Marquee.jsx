import { GIROS } from '../content.js'

export default function Marquee() {
  const row = [...GIROS, ...GIROS]
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-paper py-5 text-ink" aria-label={`Hacemos páginas para: ${GIROS.join(', ')}`}>
      <div aria-hidden className="flex w-max animate-marquee items-center gap-10 pr-10 motion-reduce:animate-none">
        {row.map((g, i) => (
          <span key={i} className="flex items-center gap-10 font-serif text-[2rem] leading-none uppercase sm:text-[2.4rem]">
            <span className={i % 2 ? 'italic' : ''}>{g}</span>
            <span className="size-2.5 bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}
