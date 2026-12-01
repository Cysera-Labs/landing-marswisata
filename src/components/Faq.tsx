import { copy, faqs } from '../data/content'
import { Icon } from './Icons'

export function Faq() {
  return (
    <section className="bg-slate-50/80 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="mb-9 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-dark">{copy.faq.eyebrow}</p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {copy.faq.title}
          </h2>
        </div>
        <div className="space-y-3">
          {faqs.map((item) => (
            <details key={item.id} className="group rounded-2xl border border-slate-200 bg-white px-5 open:border-brand/30 open:shadow-sm sm:px-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-bold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                {item.question}
                <Icon name="chevron" className="size-5 shrink-0 text-brand transition group-open:rotate-180 motion-reduce:transition-none" />
              </summary>
              <p className="max-w-2xl pb-5 text-base leading-7 text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
