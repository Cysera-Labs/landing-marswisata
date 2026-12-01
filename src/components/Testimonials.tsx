import { copy, testimonials } from '../data/content'
import { Icon } from './Icons'

export function Testimonials() {
  return (
    <section id="testimoni" className="scroll-mt-24 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-dark">{copy.testimonials.eyebrow}</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {copy.testimonials.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">{copy.testimonials.description}</p>
        </div>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.id} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-7">
              <div className="flex items-center gap-1 text-brand" aria-label={copy.testimonials.ratingLabel}>
                {Array.from({ length: 5 }, (_, index) => (
                  <Icon name="sparkles" key={index} className="size-4 fill-current" />
                ))}
              </div>
              <span className="mt-5 inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-brand-dark">
                {copy.testimonials.example}
              </span>
              <blockquote className="mt-4 text-base leading-7 text-slate-700">“{item.quote}”</blockquote>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-5">
                <span className="flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-brand to-cyan-400 text-sm font-bold text-white">
                  {item.initials}
                </span>
                <div>
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.city}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
