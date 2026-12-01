import { buildWaLink, copy, type PackageIcon, type PackageType } from '../data/content'
import { Icon } from './Icons'

export type PackageItem = {
  id: string
  type: PackageType
  name: string
  destination: string
  duration: number
  price: string
  icon: PackageIcon
  color: string
}

type PackageCardProps = {
  item: PackageItem
}

export function PackageCard({ item }: PackageCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl motion-reduce:transition-none">
      <div className={`relative flex aspect-[1.55] items-center justify-center overflow-hidden bg-gradient-to-br ${item.color}`}>
        {/* GANTI DENGAN FOTO ASLI */}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm">
          {copy.packages.example}
        </span>
        <div className="flex size-24 items-center justify-center rounded-full border border-white/70 bg-white/55 text-brand-dark shadow-sm backdrop-blur-sm">
          <Icon name={item.icon} className="size-11" />
        </div>
        <span className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-600">
          {item.type === 'tour' ? copy.search.tour : copy.search.hotel}
        </span>
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-xl font-bold text-slate-900">{item.name}</h3>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
          <span>{copy.packages.locationLabel}: {item.destination}</span>
          <span className="inline-flex items-center gap-1">
            <Icon name="calendar" className="size-4 text-brand" />
            {item.duration} {copy.packages.durationUnit}
          </span>
        </div>
        <p className="mt-5 text-sm font-medium text-slate-500">{copy.packages.startingAt}</p>
        <p className="mt-0.5 font-heading text-2xl font-extrabold text-slate-900">
          Rp {item.price}
          <span className="text-sm font-medium text-slate-500">{copy.packages.perPerson}</span>
        </p>
        <a
          href={buildWaLink(copy.whatsapp.packageMessage.replace('{package}', item.name))}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-dark px-4 py-3 text-sm font-bold text-white transition hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-dark motion-reduce:transition-none"
        >
          <Icon name="whatsapp" className="size-4" />
          {copy.packages.book}
        </a>
      </div>
    </article>
  )
}
