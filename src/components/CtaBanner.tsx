import { buildWaLink, copy } from '../data/content'
import { Icon } from './Icons'

export function CtaBanner() {
  return (
    <section className="px-5 py-14 sm:px-8 sm:py-20 lg:px-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-brand-dark px-6 py-10 text-white sm:px-10 sm:py-14 lg:px-14">
        <div className="pointer-events-none absolute -right-16 -top-28 size-72 rounded-full border-[40px] border-white/10" />
        <div className="pointer-events-none absolute -bottom-36 right-1/4 size-72 rounded-full border-[35px] border-white/10" />
        <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-sky-100">{copy.cta.eyebrow}</p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">{copy.cta.title}</h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-sky-50">{copy.cta.description}</p>
          </div>
          <a
            href={buildWaLink(copy.whatsapp.generalMessage)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 font-bold text-white shadow-lg transition hover:bg-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none"
          >
            <Icon name="whatsapp" className="size-5" />
            {copy.cta.button}
          </a>
        </div>
      </div>
    </section>
  )
}
