import { buildWaLink, copy, services } from '../data/content'
import { Icon } from './Icons'

export function Services() {
  return (
    <section id="layanan" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-dark">{copy.services.eyebrow}</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {copy.services.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{copy.services.description}</p>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.id}
              className="group rounded-3xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-sky-50 text-brand transition group-hover:bg-brand-dark group-hover:text-white motion-reduce:transition-none">
                <Icon name={service.icon} className="size-6" />
              </span>
              <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">{service.title}</h3>
              <p className="mt-2 min-h-14 text-base leading-6 text-slate-600">{service.description}</p>
              <a
                href={buildWaLink(copy.whatsapp.serviceMessage.replace('{service}', service.title))}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-dark transition hover:text-accent-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
              >
                {copy.services.ask}
                <Icon name="arrow" className="size-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
