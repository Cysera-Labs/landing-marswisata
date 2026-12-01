import { copy, packages, type PackageFilters, type PackageType } from '../data/content'
import { PackageCard } from './PackageCard'

type PackagesProps = {
  filters: PackageFilters
  activeType: PackageType | 'all'
  onTypeChange: (type: PackageType | 'all') => void
}

const tabs: { value: PackageType | 'all'; label: string }[] = [
  { value: 'all', label: copy.packages.all },
  { value: 'tour', label: copy.packages.tour },
  { value: 'hotel', label: copy.packages.hotel },
]

export function Packages({ filters, activeType, onTypeChange }: PackagesProps) {
  const filteredPackages = packages.filter((item) => {
    const matchesType = activeType === 'all' || item.type === activeType
    const matchesDestination = filters.destination === 'all' || item.destination === filters.destination
    const matchesDuration =
      filters.duration === 'all' ||
      (filters.duration === 'short' && item.duration <= 3) ||
      (filters.duration === 'medium' && item.duration >= 4 && item.duration <= 6) ||
      (filters.duration === 'long' && item.duration >= 7)

    return matchesType && matchesDestination && matchesDuration
  })

  return (
    <section id="paket" className="scroll-mt-24 bg-slate-50/80 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-dark">{copy.packages.eyebrow}</p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {copy.packages.title}
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">{copy.packages.description}</p>
          </div>
          <div role="tablist" aria-label={copy.packages.tabsLabel} className="inline-flex w-fit rounded-full border border-slate-200 bg-white p-1">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={activeType === tab.value}
                onClick={() => onTypeChange(tab.value)}
                className={`rounded-full px-4 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none ${
                  activeType === tab.value
                    ? 'bg-brand-dark text-white shadow-sm'
                    : 'text-slate-600 hover:text-brand-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {filteredPackages.length > 0 ? (
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPackages.map((item) => (
              <PackageCard item={item} key={item.id} />
            ))}
          </div>
        ) : (
          <p role="status" className="mt-9 rounded-2xl border border-slate-200 bg-white px-5 py-8 text-center text-base text-slate-600">
            {copy.packages.empty}
          </p>
        )}
        <p className="mt-5 text-sm leading-6 text-slate-500">{copy.packages.exampleNote}</p>
      </div>
    </section>
  )
}
