import { ArrowUpRight } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-stone-200/80">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-2 gap-y-1 px-4 py-6 text-center text-xs text-stone-500 sm:px-6">
        <span>Desarrollado por Luis Barrientos Fajardo</span>
        <span aria-hidden="true">-</span>
        <a
          href="https://labfaj.cl"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 font-medium text-stone-700 underline decoration-stone-300 underline-offset-4 transition hover:text-stone-900 hover:decoration-stone-900"
        >
          Ver portafolio
          <ArrowUpRight
            className="size-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  )
}
