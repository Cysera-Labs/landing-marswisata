import type { PackageFilters } from '../data/content'
import { buildWaLink, company, copy } from '../data/content'
import { Icon } from './Icons'
import { SearchBar } from './SearchBar'

type HeroProps = {
  onSearch: (filters: PackageFilters) => void
}

export function Hero({ onSearch }: HeroProps) {
  return (
    <section id="beranda" className="relative overflow-hidden bg-sky-50/70">
      <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-sky-100/70 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-10 lg:pb-20 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-2 text-sm font-bold text-brand-dark shadow-sm">
              <span className="size-2 rounded-full bg-accent" />
              {copy.heroEyebrow}
            </p>
            <h1 className="font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.55rem]">
              {copy.heroTitle}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              {copy.heroDescription}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#paket"
                className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3.5 font-bold text-white shadow-sm transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-dark motion-reduce:transition-none"
              >
                {copy.viewPackages}
                <Icon name="arrow" className="size-4" />
              </a>
              <a
                href={buildWaLink(copy.whatsapp.generalMessage)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-800 transition hover:border-brand/40 hover:text-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand motion-reduce:transition-none"
              >
                <Icon name="chat" className="size-4 text-brand" />
                {copy.chat}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
              <span className="inline-flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-full bg-white text-brand shadow-sm">
                  <Icon name="check" className="size-4" />
                </span>
                {copy.cityPrefix} {company.city}
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="flex size-7 items-center justify-center rounded-full bg-white text-brand shadow-sm">
                  <Icon name="calendar" className="size-4" />
                </span>
                {copy.yearPrefix} {company.founded}
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="absolute -left-4 top-12 h-40 w-40 rounded-full bg-cyan-100/80 blur-2xl" />
            <div className="absolute -bottom-5 right-3 h-44 w-44 rounded-full bg-orange-100/70 blur-2xl" />
            <div className="relative aspect-[1.15] overflow-hidden rounded-[2rem] border border-white bg-gradient-to-br from-sky-100 via-white to-orange-50 p-6 shadow-[0_24px_70px_-35px_rgba(27,94,140,0.35)] sm:p-8">
              <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-dark shadow-sm sm:left-8 sm:top-8">
                {company.name}
              </div>
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/90 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex size-48 items-center justify-center rounded-full border border-white/80 bg-white/50 sm:size-60">
                  <div className="absolute inset-5 rounded-full border border-dashed border-brand/25" />
                  <div className="flex size-32 items-center justify-center rounded-full bg-gradient-to-br from-brand to-cyan-400 text-white shadow-xl shadow-brand/20 sm:size-40">
                    <Icon name="plane" className="size-16 -rotate-12 sm:size-20" />
                  </div>
                  <span className="absolute right-0 top-7 flex size-12 items-center justify-center rounded-2xl bg-accent text-white shadow-lg sm:size-14">
                    <Icon name="sun" className="size-7" />
                  </span>
                  <span className="absolute bottom-7 left-0 flex size-11 items-center justify-center rounded-2xl bg-white text-brand shadow-lg sm:size-12">
                    <Icon name="compass" className="size-6" />
                  </span>
                </div>
              </div>
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/80 bg-white/90 p-4 shadow-lg backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:p-5">
                <div>
                  <p className="text-xs font-semibold text-slate-500">{copy.planningCardLabel}</p>
                  <p className="mt-1 font-heading text-lg font-bold text-slate-900 sm:text-xl">{copy.planningCardTitle}</p>
                </div>
                <span className="flex size-11 items-center justify-center rounded-full bg-sky-50 text-brand">
                  <Icon name="arrow" className="size-5" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <SearchBar onSearch={onSearch} />
      </div>
    </section>
  )
}
