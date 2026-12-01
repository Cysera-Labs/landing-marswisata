import { useState } from 'react'
import { buildWaLink, company, copy } from '../data/content'
import { Icon } from './Icons'

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
        <a href="#beranda" aria-label={`${company.logo} — ${company.tagline}`} className="leading-none">
          <span className="block -rotate-2 text-xl font-extrabold italic tracking-tight text-logo sm:text-2xl">
            {company.logo}
          </span>
          <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.23em] text-slate-500">
            {company.tagline}
          </span>
        </a>

        <nav aria-label={copy.navigationLabel} className="hidden items-center gap-8 lg:flex">
          {copy.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={buildWaLink(copy.whatsapp.generalMessage)}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-dark motion-reduce:transition-none sm:inline-flex"
        >
          <Icon name="whatsapp" className="size-4" />
          {copy.chat}
        </a>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 text-slate-800 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
          aria-label={menuOpen ? copy.closeMenu : copy.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? 'x' : 'menu'} className="size-5" />
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={copy.navigationLabel}
          className="border-t border-slate-100 bg-white px-5 py-3 sm:px-8 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {copy.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-slate-100 py-3.5 text-base font-semibold text-slate-700 last:border-0 focus-visible:outline-2 focus-visible:outline-brand"
              >
                {item.label}
              </a>
            ))}
            <a
              href={buildWaLink(copy.whatsapp.generalMessage)}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark"
            >
              <Icon name="whatsapp" className="size-5" />
              {copy.chat}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
