import { useState, type FormEvent } from 'react'
import {
  copy,
  searchOptions,
  type PackageFilters,
  type PackageType,
} from '../data/content'
import { Icon } from './Icons'

type SearchBarProps = {
  onSearch: (filters: PackageFilters) => void
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [type, setType] = useState<PackageType | 'all'>('all')
  const [destination, setDestination] = useState('all')
  const [duration, setDuration] = useState('all')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch({ type, destination, duration })
    document.getElementById('paket')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={copy.search.title}
      className="relative z-10 mt-12 grid gap-3 rounded-3xl border border-slate-100 bg-white p-4 shadow-[0_20px_60px_-40px_rgba(15,54,84,0.45)] sm:grid-cols-2 sm:p-5 lg:mt-16 lg:grid-cols-[1fr_1.15fr_1fr_auto] lg:items-end lg:gap-4 lg:rounded-[1.5rem] lg:p-6"
    >
      <label className="block">
        <span className="mb-2 block text-sm font-bold text-slate-700">{copy.search.category}</span>
        <select
          aria-label={copy.search.categoryLabel}
          value={type}
          onChange={(event) => setType(event.target.value as PackageType | 'all')}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-base text-slate-800 outline-none transition focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20"
        >
          <option value="all">{copy.search.allCategories}</option>
          <option value="tour">{copy.search.tour}</option>
          <option value="hotel">{copy.search.hotel}</option>
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-bold text-slate-700">{copy.search.destination}</span>
        <select
          aria-label={copy.search.destinationLabel}
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-base text-slate-800 outline-none transition focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20"
        >
          <option value="all">{copy.search.allDestinations}</option>
          {searchOptions.destinations.map((place) => (
            <option value={place} key={place}>{place}</option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="mb-2 block text-sm font-bold text-slate-700">{copy.search.duration}</span>
        <select
          aria-label={copy.search.durationLabel}
          value={duration}
          onChange={(event) => setDuration(event.target.value)}
          className="h-12 w-full rounded-xl border border-slate-200 bg-white px-3 text-base text-slate-800 outline-none transition focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/20"
        >
          <option value="all">{copy.search.allDurations}</option>
          {searchOptions.durations.map((option) => (
            <option value={option.value} key={option.value}>{option.label}</option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-6 font-bold text-white transition hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-dark motion-reduce:transition-none sm:col-span-2 lg:col-span-1"
      >
        <Icon name="search" className="size-4" />
        {copy.search.button}
      </button>
    </form>
  )
}
