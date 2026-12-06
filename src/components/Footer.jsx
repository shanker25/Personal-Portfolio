import { ArrowUp } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

/**
 * Footer displaying monogram, name, role, dynamic copyright year,
 * and a smooth Back to Top action.
 */
export default function Footer() {
  const { personal } = portfolioData
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-zinc-800/80 bg-zinc-950 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-zinc-900 font-mono text-sm font-semibold text-sky-400">
            {personal.initials}
          </span>
          <div>
            <p className="text-sm font-semibold text-zinc-100">{personal.name}</p>
            <p className="text-xs text-zinc-400">{personal.title}</p>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center justify-between gap-4 sm:w-auto sm:justify-end">
          <p className="text-xs text-zinc-500">
            &copy; {currentYear} {personal.name}. All rights reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
