import { copy, reasons } from '../data/content'
import { Icon } from './Icons'

const reasonIcons = ['calendar', 'layers', 'chat', 'sparkles'] as const

export function WhyUs() {
  return (
    <section id="keunggulan" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-10">
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-dark">{copy.whyUs.eyebrow}</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {copy.whyUs.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{copy.whyUs.description}</p>
          <div className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-sky-50 px-4 py-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-white text-brand shadow-sm">
              <Icon name="calendar" className="size-5" />
            </span>
            <span className="text-sm font-semibold text-slate-700">{copy.whyUs.experienceNote}</span>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <article key={reason.number} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-sky-50 text-brand">
                  <Icon name={reasonIcons[index]} className="size-6" />
                </span>
                <span className="font-heading text-sm font-bold tracking-widest text-slate-300">{reason.number}</span>
              </div>
              <h3 className="mt-5 font-heading text-xl font-bold text-slate-900">{reason.title}</h3>
              <p className="mt-2 text-base leading-6 text-slate-600">{reason.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
