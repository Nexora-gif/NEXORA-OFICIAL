import { CITY, IG_HANDLE, IG_URL, PHONE_LABEL, WA_VISIT } from '../content.js'
import { Logo } from './ui.jsx'

export default function Footer() {
  return (
    <footer className="border-t border-paper/10 px-5 pt-16 pb-28 sm:px-8 lg:pb-12">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <Logo className="text-paper" />
            <p className="mt-4 font-serif text-2xl text-paper/70 italic">Infraestructura digital para negocios.</p>
          </div>
          <ul className="grid gap-2 text-[0.95rem] text-paper/70 sm:grid-cols-3 sm:gap-8">
            <li>
              <a href={WA_VISIT} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                WhatsApp {PHONE_LABEL}
              </a>
            </li>
            <li>
              <a href={IG_URL} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                {IG_HANDLE}
              </a>
            </li>
            <li>{CITY}</li>
          </ul>
        </div>
        <p
          aria-hidden
          className="display mt-16 text-center text-[24vw] leading-[0.75] text-paper/[0.06] select-none lg:text-[19vw]"
        >
          Nexora
        </p>
        <p className="mt-8 text-center text-[0.8rem] text-paper/40">
          © {new Date().getFullYear()} Nexora · Hecho en Chiapas
        </p>
      </div>
    </footer>
  )
}
