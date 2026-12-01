import { buildWaLink, copy } from '../data/content'
import { Icon } from './Icons'

export function FloatingWhatsApp() {
  return (
    <>
      <a
        href={buildWaLink(copy.whatsapp.generalMessage)}
        target="_blank"
        rel="noreferrer"
        aria-label={copy.whatsapp.accessibleLabel}
        className="fixed bottom-24 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-emerald-900/20 transition hover:scale-105 hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 motion-reduce:transition-none sm:bottom-7 sm:right-7 sm:size-16"
      >
        <Icon name="whatsapp" className="size-7 sm:size-8" />
      </a>
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 p-3 shadow-[0_-8px_24px_-18px_rgba(15,23,42,0.4)] backdrop-blur sm:hidden">
        <a
          href={buildWaLink(copy.whatsapp.stickyMessage)}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-base font-bold text-white transition hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark motion-reduce:transition-none"
        >
          <Icon name="whatsapp" className="size-5" />
          {copy.whatsapp.stickyLabel}
        </a>
      </div>
    </>
  )
}
